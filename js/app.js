// ============================================================================
// app.js — Render/controller layer + boot sequence + PWA install wiring.
// Imperative DOM rendering keyed off engine.state. This layer never mutates
// engine internals directly — it only calls the public engine methods and
// redraws from their return values. A small render-side cache (below) holds
// the last event data, since the state machine only *emits* view data on
// transitions; it doesn't keep a render-ready copy lying around for you.
// ============================================================================
'use strict';

(function(){
'use strict';
const { JOURNEYS } = window.LOTR_DATA;
const { buildIconDefsSVG, heartSVG } = window.LOTR_ICONS;
const { buildMapSVG } = window.LOTR_MAP;
const { mountIllustratedMap } = window.LOTR_ILLUSTRATED_MAP;
const { preloadBattleScene, showBattleScene, clearBattleScene, playExchange } = window.LOTR_BATTLE_SCENE;
const { loadBestRun, saveBestRunIfBetter } = window.LotrBestRun;

// One GameEngine per character group, built once at boot — each group walks
// its own road (own legs/enemies/questions/map), not a shared journey. Built
// upfront (cheap, static data) rather than lazily so "Start Anew" on a
// different card never has to worry about first-time construction cost.
const engines = {};
Object.keys(JOURNEYS).forEach(key => {
  const journey = JOURNEYS[key];
  engines[key] = new LotrQuizEngine.GameEngine(LotrQuizEngine.buildLegs(journey.questions, journey.legMeta), key);
});
// The journey currently being played; null until a character card is chosen.
// (Only one journey is ever "live" at a time — picking a different character
// abandons whichever one was in progress, same as the old single-engine reset.)
let engine = null;
const heartsDisplay = LotrQuizEngine.heartsDisplay;

/** Waypoints for the active engine's own route, in the shape map.js expects. */
function waypointsForEngine(eng){
  return eng.legs.map((leg, i) => ({ idx: i, name: leg.name, short: leg.shortName, x: leg.mapPoint.x, y: leg.mapPoint.y }));
}

const app = document.getElementById('app');
// Shared with the engine's speed-scoring math so the visible countdown and
// the score awarded for a fast answer can never drift out of sync.
const QUESTION_SECONDS = LotrQuizEngine.QUESTION_SECONDS;

// In-progress states the "exit to menu, then continue" flow can resume into.
const RESUMABLE_STATES = new Set(['TRANSITION', 'QUESTION', 'FEEDBACK', 'LEG_CLEARED']);

let currentLegInfo = null;   // last LEG_START event
let previousMapPoint = null; // waypoint the marker travels FROM
let currentQuestionView = null;
let lastAnswerResult = null;
let markerAnim = null;       // { rafId } so we can cancel a running tween
let questionTimer = null;    // { rafId } for the per-question countdown
let questionStartTs = null;  // performance.now() when the current question's timer began, for speed scoring
let deferredInstallPrompt = null; // captured 'beforeinstallprompt' event

// performance.now() everywhere possible (matches the rAF timestamp domain
// used elsewhere in this file); Date.now() is only a fallback for hosts
// where the Performance API is unavailable. Named nowMs (not `now`) so it
// doesn't shadow the `now` rAF-timestamp parameter used by tick() below.
const nowMs = () => (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();

function el(html){
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

function heartsRow(halfOrWhole, max, hue){
  // enemy hearts are already whole numbers (0-3); player hearts are half-heart units
  const states = hue === 'ember' ? heartsDisplay(halfOrWhole, max) : heartsDisplay(halfOrWhole * 2, max * 2);
  const left = states.reduce((n, s) => n + (s === 'full' ? 1 : s === 'half' ? 0.5 : 0), 0);
  return `<span class="hearts" role="img" aria-label="${left} of ${states.length} hearts">${states.map(s=>heartSVG(s,hue)).join('')}</span>`;
}

function difficultyBadge(d){
  const cls = d.toLowerCase();
  return `<span class="badge ${cls}">${d}</span>`;
}

function seal(iconId, extraClass){
  return `<span class="seal ${extraClass||''}"><svg viewBox="0 0 13 13" aria-hidden="true"><use href="#${iconId}"></use></svg></span>`;
}

/* ---------- Confirm modal ----------
   Parchment-styled stand-in for window.confirm() so destructive choices
   (abandoning an in-progress journey) match the rest of the app's look
   instead of breaking out to the browser's native dialog chrome. Promise-
   based so call sites read like `if (!await showConfirmModal(...)) return;`,
   the same short-circuit shape the native confirm() had. */
function showConfirmModal({ title, message, confirmLabel, cancelLabel, confirmClass }){
  return new Promise(resolve => {
    const overlay = el(`
      <div class="modal-overlay">
        <div class="modal-card" role="alertdialog" aria-modal="true" aria-labelledby="modal-title">
          <h3 id="modal-title">${title}</h3>
          <p class="modal-message">${message}</p>
          <div class="modal-actions">
            <button class="btn btn-ghost" id="modal-cancel-btn">${cancelLabel || 'Cancel'}</button>
            <button class="btn ${confirmClass || 'btn-ember'}" id="modal-confirm-btn">${confirmLabel || 'Confirm'}</button>
          </div>
        </div>
      </div>
    `);
    document.body.appendChild(overlay);

    function cleanup(result){
      document.removeEventListener('keydown', onKeydown);
      overlay.remove();
      resolve(result);
    }
    function onKeydown(e){
      if (e.key === 'Escape') cleanup(false);
    }
    // Clicking the dimmed backdrop (not the card itself) counts as cancel.
    overlay.addEventListener('click', (e) => { if (e.target === overlay) cleanup(false); });
    overlay.querySelector('#modal-cancel-btn').addEventListener('click', () => cleanup(false));
    overlay.querySelector('#modal-confirm-btn').addEventListener('click', () => cleanup(true));
    document.addEventListener('keydown', onKeydown);
    // Default focus lands on Cancel, not the destructive action — a stray
    // Enter keypress shouldn't abandon a run.
    overlay.querySelector('#modal-cancel-btn').focus();
  });
}

/* ---------- Best-run stat (per character group, persisted across sessions) ----------
   A record of that character group's highest-scoring run to date: final
   score, best streak reached, which leg the run ended on, and the right/
   wrong tally. Read fresh from storage wherever it's shown (rather than
   cached in a variable) since a card renders long after the run that set
   the record. */
function describeLegReached(best){
  return best.outcome === 'VICTORY' ? 'Victory' : `Leg ${best.legReached} of ${best.legsTotal}`;
}

/** Compact best-run block on a character card. Spans only: it sits in a button. */
function bestRunCardHTML(characterKey){
  const best = loadBestRun(window.localStorage, characterKey);
  if (!best){
    return `
      <span class="best-run">
        <span class="best-run-label text-soft">Not yet walked</span>
        <span class="best-run-detail">The road awaits.</span>
      </span>
    `;
  }
  return `
    <span class="best-run">
      <span class="best-run-label">Best run</span>
      <span class="best-run-score">${best.score.toLocaleString()} pts</span>
      <span class="best-run-detail">${describeLegReached(best)}</span>
    </span>
  `;
}

/** One boxed number on the end screens. */
function statTileHTML(value, label){
  return `<div class="stat panel panel-dim"><span class="n">${value}</span><span class="l">${label}</span></div>`;
}

/** Fuller best-run stat row shown on the game-over/victory screens. */
function bestRunEndScreenHTML(best, justSet){
  if (!best) return '';
  return `
    <div class="best-run-end panel panel-bronze">
      <p class="label">${justSet ? 'New best run for this road!' : 'Best run for this road'}</p>
      <div class="stat-row">
        ${statTileHTML(best.score.toLocaleString(), 'score')}
        ${statTileHTML(describeLegReached(best), 'reached')}
        ${statTileHTML(`×${best.bestStreak}`, 'streak')}
        ${statTileHTML(`${best.correct}/${best.wrong}`, 'right / wrong')}
      </div>
    </div>
  `;
}

/** Persists the just-ended run's record if it beats the stored best for this character. */
function recordRunEnd(stats, legIndexAtEnd, outcome){
  const record = LotrQuizEngine.buildRunRecord(stats, legIndexAtEnd, engine.legs.length, outcome);
  return saveBestRunIfBetter(window.localStorage, engine.characterKey, record, LotrQuizEngine.isNewBestRun);
}

function cancelTimersAndAnims(){
  cancelQuestionTimer();
  if (markerAnim) { cancelAnimationFrame(markerAnim.rafId); markerAnim = null; }
}

/** The "journey in progress" bar above the character cards. */
function continueCardHTML(){
  const { halfHearts, maxHalfHearts } = engine.player;
  const leg = currentLegInfo && currentLegInfo.leg;
  return `
    <div class="continue-card panel panel-forest on-dark">
      ${seal(JOURNEYS[engine.character].icon)}
      <div class="continue-info">
        <p class="label">Journey in progress · leg ${leg ? leg.id : '?'} of ${engine.legs.length}</p>
        <h2>${JOURNEYS[engine.character].label} · ${leg ? leg.shortName : ''}</h2>
      </div>
      ${heartsRow(halfHearts, maxHalfHearts, 'ember')}
      <button type="button" class="btn" id="continue-journey-btn">Continue ▶</button>
    </div>
  `;
}

/* ---------- Screen: main menu (character select, with a Continue option
   when a journey is already underway) ---------- */
function renderMainMenu(){
  cancelTimersAndAnims();
  clearBattleScene();
  const inProgress = engine !== null && RESUMABLE_STATES.has(engine.state);

  app.innerHTML = '';
  app.appendChild(el(`
    <div class="menu-screen shire-backdrop on-dark">
      <header class="title-block">
        <p class="label">A trivia crawl across Middle-earth</p>
        <h1 class="pixel-title">The Red Book Road</h1>
        <p class="subtitle">Four roads through the War of the Ring. Answer true, or pay in hearts.</p>
      </header>
      <div id="install-slot"></div>
      ${inProgress ? continueCardHTML() : ''}
      <div class="char-grid">
        ${Object.entries(JOURNEYS).map(([key, c]) => `
          <button type="button" class="char-card panel" data-char="${key}">
            ${seal(c.icon, 'emblem')}
            <span class="char-name">${c.label}</span>
            <span class="char-blurb">${c.blurb}</span>
            ${bestRunCardHTML(key)}
            <span class="btn btn-forest">${inProgress ? 'Start Anew' : 'Choose'}</span>
          </button>
        `).join('')}
      </div>
      <footer class="menu-footer panel panel-night">
        <p class="footer-note">3 hearts to protect · half a heart lost per wrong or slow answer · every leg holds a foe</p>
        <p class="credit-note">Trivia lore from <a href="https://tolkiengateway.net/" target="_blank" rel="noopener noreferrer">Tolkien Gateway</a></p>
      </footer>
    </div>
  `));

  renderInstallSlot();

  if (inProgress){
    app.querySelector('#continue-journey-btn').addEventListener('click', resumeGame);
  }
  app.querySelectorAll('[data-char]').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (inProgress){
        const confirmed = await showConfirmModal({
          title: 'Abandon your journey?',
          message: 'Your current journey will be lost if you start over. This cannot be undone.',
          confirmLabel: 'Abandon Journey',
          cancelLabel: 'Keep Going'
        });
        if (!confirmed) return;
      }
      beginNewGame(btn.dataset.char);
    });
  });
}

function beginNewGame(characterKey){
  // Abandon whichever journey was mid-run, if it's a different one than the
  // one just chosen (picking the same card again after a game over/victory
  // falls through to the reset below instead).
  if (engine && engine !== engines[characterKey] && engine.state !== 'CHAR_SELECT'){
    engine.reset();
  }
  engine = engines[characterKey];
  if (engine.state !== 'CHAR_SELECT'){
    engine.reset();
  }
  currentLegInfo = null;
  previousMapPoint = null;
  currentQuestionView = null;
  lastAnswerResult = null;
  const evt = engine.startGame();
  goToLegStart(evt);
}

/* ---------- Exit to menu / resume ---------- */
function exitToMenu(){
  cancelTimersAndAnims();
  renderMainMenu();
}

function resumeGame(){
  if (engine.state === 'QUESTION'){
    currentQuestionView = engine.getCurrentQuestionView();
    renderQuestion();
  } else if (engine.state === 'TRANSITION'){
    renderTransition();
  } else {
    // Defensive fallback: FEEDBACK/LEG_CLEARED aren't reachable here since the
    // exit control only appears on the QUESTION and TRANSITION screens, but
    // fail soft to the menu rather than getting stuck if that ever changes.
    renderMainMenu();
  }
}

/* ---------- Screen: transition / map ---------- */
function goToLegStart(evt){
  previousMapPoint = currentLegInfo ? currentLegInfo.leg.mapPoint : null;
  currentLegInfo = evt;
  renderTransition();
}

/**
 * Draws the active journey's map into mapWrap: painted if it has one,
 * otherwise the hand-inked one.
 * @returns {{travelMs:number, paint:function(number):void}} paint(progress)
 *   shows the travelers that far (0-1) along the road into the current leg
 */
function mountMap(mapWrap, leg){
  const legIndex = leg.id - 1;
  const { illustratedMap } = JOURNEYS[engine.character];
  if (illustratedMap) return mountIllustratedMap(mapWrap, { illustratedMap, legs: engine.legs, legIndex });

  const waypoints = waypointsForEngine(engine);
  const to = leg.mapPoint;
  const from = previousMapPoint || to;
  return {
    travelMs: 1400,
    paint(progress){
      const markerX = from.x + (to.x - from.x) * progress;
      const markerY = from.y + (to.y - from.y) * progress;
      mapWrap.innerHTML = buildMapSVG({ waypoints, upToIndex: legIndex, previousMapPoint, markerX, markerY, showMarker: true });
    }
  };
}

function renderTransition(){
  cancelTimersAndAnims();
  clearBattleScene();
  preloadBattleScene(currentScene());
  const { leg, enemy } = currentLegInfo;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  app.innerHTML = '';
  app.appendChild(el(`
    <div class="journey on-dark">
      <header class="journey-head">
        <button type="button" class="btn btn-ghost btn-tiny" id="exit-btn" aria-label="Exit to menu">◀ Menu</button>
        <div class="leg-heading">
          <p class="num">Leg ${leg.id} of ${leg.total}</p>
          <h2 class="pixel-title">${leg.shortName}</h2>
        </div>
        <div class="pips" role="img" aria-label="Leg ${leg.id} of ${leg.total}">${legPipsHTML(leg.id, leg.total)}</div>
      </header>
      <div class="map-wrap panel panel-night" id="map-wrap"></div>
      <div class="foe-panel panel">
        ${seal(enemy.icon, 'enemy')}
        <div class="foe-copy">
          <p class="label">A foe blocks the way</p>
          <p class="foe-name">${enemy.name}</p>
          <p class="transition-copy">${leg.flavor}</p>
        </div>
        <button type="button" class="btn btn-ember" id="continue-btn" disabled>Onward ▶</button>
      </div>
    </div>
  `));

  app.querySelector('#exit-btn').addEventListener('click', exitToMenu);

  const mapWrap = app.querySelector('#map-wrap');
  const continueBtn = app.querySelector('#continue-btn');

  const { travelMs, paint } = mountMap(mapWrap, leg);

  if (reduceMotion || !previousMapPoint){
    paint(1);
  } else {
    paint(0);
    let startTime = null;
    function tick(now){
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const dt = Math.min(elapsed / travelMs, 1); // clamped progress, not frame-count based
      const eased = dt < 0.5 ? 2*dt*dt : 1 - Math.pow(-2*dt+2, 2)/2; // easeInOutQuad
      paint(eased);
      if (dt < 1){
        markerAnim = { rafId: requestAnimationFrame(tick) };
      } else {
        markerAnim = null;
      }
    }
    markerAnim = { rafId: requestAnimationFrame(tick) };
  }

  setTimeout(() => { continueBtn.disabled = false; }, 450);
  continueBtn.addEventListener('click', () => {
    if (markerAnim) { cancelAnimationFrame(markerAnim.rafId); markerAnim = null; }
    currentQuestionView = engine.beginQuestionPhase();
    renderQuestion();
  });
}

/** One block per leg: walked, current, still ahead. */
function legPipsHTML(current, total){
  return Array.from({ length: total }, (_, i) => {
    const state = i + 1 < current ? ' is-done' : i + 1 === current ? ' is-current' : '';
    return `<span class="pip${state}"></span>`;
  }).join('');
}

/** Illustrated battle art for the active leg, or null if it has none yet. */
function currentScene(){
  return engine.legs[engine.legIndex].scene;
}

/* ---------- Screen: question + inline feedback ---------- */
function renderQuestion(){
  const v = currentQuestionView;
  showBattleScene(currentScene());
  app.innerHTML = '';
  app.appendChild(el(`
    <div class="stage question">
      <div class="leg-strip">
        <span class="leg-where">Leg ${v.legNum} of ${v.legTotal}<span class="leg-name"> · ${v.legShortName}</span></span>
        ${difficultyBadge(v.difficulty)}
        <button type="button" class="btn btn-ghost btn-tiny" id="exit-btn" aria-label="Exit to menu">Menu</button>
      </div>
      <div class="score-strip">
        <span id="score-readout">Score ${v.score}</span>
        <span id="streak-readout" class="streak"${v.streak > 1 ? '' : ' hidden'}>Streak ×${v.streak}</span>
      </div>
      <div class="combat-row">
        <div class="combatant player panel" id="player-panel">
          ${seal(JOURNEYS[engine.character].icon)}
          <div>
            <div class="name">${JOURNEYS[engine.character].label}</div>
            ${heartsRow(v.player.halfHearts, v.player.maxHalfHearts, 'ember')}
          </div>
        </div>
        <div class="combatant enemy panel" id="enemy-panel">
          ${seal(v.enemy.icon, 'enemy')}
          <div>
            <div class="name">${v.enemy.name}</div>
            ${heartsRow(v.enemy.hearts, v.enemy.maxHearts, 'gold')}
          </div>
        </div>
      </div>
      <div class="timer-row" id="timer-row">
        <div class="timer-track"><div class="timer-fill" id="timer-fill"></div></div>
        <span class="timer-num" id="timer-num">${QUESTION_SECONDS}</span>
      </div>
      <p class="prompt">${v.prompt}</p>
      <div class="options" id="options"></div>
      <div id="feedback-slot"></div>
    </div>
  `));

  app.querySelector('#exit-btn').addEventListener('click', exitToMenu);

  const optionsWrap = app.querySelector('#options');
  v.options.forEach((opt, i) => {
    // The A-D tag is drawn from data-key, so textContent stays the bare answer.
    const b = el(`<button class="btn option" type="button" data-key="${'ABCD'[i] || i + 1}">${opt}</button>`);
    b.addEventListener('click', () => handleAnswer(opt, optionsWrap, v, false));
    optionsWrap.appendChild(b);
  });

  startQuestionTimer(optionsWrap, v);
}

/* ---------- Per-question countdown ----------
   requestAnimationFrame loop driven by a clamped delta time (never trusts
   raw frame count), same pattern as the map-marker tween. Only touches the
   two small timer nodes each frame — no innerHTML rebuild, no per-frame
   allocation beyond the two primitive numbers below — so it's cheap even
   though it runs every frame for up to 15s. */
function cancelQuestionTimer(){
  if (questionTimer){ cancelAnimationFrame(questionTimer.rafId); questionTimer = null; }
}

function startQuestionTimer(optionsWrap, view){
  cancelQuestionTimer();
  const fill = app.querySelector('#timer-fill');
  const num = app.querySelector('#timer-num');
  const row = app.querySelector('#timer-row');
  if (!fill || !num || !row) return; // defensive: screen changed under us

  let remainingMs = QUESTION_SECONDS * 1000;
  let lastTs = null;
  questionStartTs = nowMs(); // t0 for speed-scoring this question

  function paintTimer(){
    const pct = Math.max(0, remainingMs / (QUESTION_SECONDS * 1000)) * 100;
    fill.style.width = pct + '%';
    num.textContent = Math.ceil(remainingMs / 1000);
    row.classList.toggle('warn', remainingMs <= 7000 && remainingMs > 4000);
    row.classList.toggle('danger', remainingMs <= 4000);
  }
  paintTimer();

  function frame(ts){
    if (lastTs === null) lastTs = ts;
    const dt = Math.min(ts - lastTs, 100); // clamp so a stalled/backgrounded tab can't jump-cut the timer
    lastTs = ts;
    remainingMs -= dt;
    if (remainingMs <= 0){
      remainingMs = 0;
      paintTimer();
      questionTimer = null;
      handleAnswer(null, optionsWrap, view, true); // timeout: treated as a wrong answer
      return;
    }
    paintTimer();
    questionTimer = { rafId: requestAnimationFrame(frame) };
  }
  questionTimer = { rafId: requestAnimationFrame(frame) };
}

function handleAnswer(selected, optionsWrap, view, isTimeout){
  cancelQuestionTimer();
  optionsWrap.querySelectorAll('.option').forEach(b => { b.disabled = true; });
  // Speed score is based on how long the player actually took, not the timer
  // display's rounded seconds. A timeout always takes the full clock (0 speed points).
  const elapsedMs = isTimeout
    ? QUESTION_SECONDS * 1000
    : (questionStartTs !== null ? nowMs() - questionStartTs : QUESTION_SECONDS * 1000);
  const result = engine.answerQuestion(selected, elapsedMs);
  lastAnswerResult = result;

  optionsWrap.querySelectorAll('.option').forEach(b => {
    if (b.textContent === result.correctAnswer) b.classList.add('correct');
    else if (b.textContent === selected && !result.correct) b.classList.add('wrong');
  });

  playExchange(result.correct ? 'player' : 'enemy');

  const playerPanel = app.querySelector('#player-panel');
  const enemyPanel = app.querySelector('#enemy-panel');
  const hitPanel = result.correct ? enemyPanel : playerPanel;
  hitPanel.classList.add('hit');
  hitPanel.addEventListener('animationend', () => hitPanel.classList.remove('hit'), { once: true });

  // Refresh the hearts in place so the damage is visible immediately.
  playerPanel.querySelector('.hearts').outerHTML = heartsRow(result.player.halfHearts, view.player.maxHalfHearts, 'ember');
  enemyPanel.querySelector('.hearts').outerHTML = heartsRow(result.enemy.hearts, view.enemy.maxHearts, 'gold');

  // Refresh the running score/streak readout the same way.
  const scoreReadout = app.querySelector('#score-readout');
  if (scoreReadout) scoreReadout.textContent = `Score ${result.score}`;
  const streakReadout = app.querySelector('#streak-readout');
  if (streakReadout){
    streakReadout.hidden = result.streak <= 1;
    streakReadout.textContent = `Streak ×${result.streak}`;
  }

  const slot = app.querySelector('#feedback-slot');
  const headline = result.correct
    ? `Correct! ${view.enemy.name}: one heart of damage dealt.`
    : `${isTimeout ? "Time's up." : 'Not quite.'} That costs half a heart.`;
  const detail = result.correct
    ? `+${result.pointsEarned} pts` +
      (result.streakBonus > 0 ? ` (includes +${result.streakBonus} streak bonus)` : '') +
      (result.legBonus ? ` · leg cleared, +${result.legBonus} bonus!` : '')
    : `The answer was: ${result.correctAnswer}.`;
  slot.appendChild(el(`
    <div class="feedback-banner panel on-dark ${result.correct ? 'good panel-forest' : 'bad panel-ember'}" role="status">
      <div class="feedback-copy">
        <p class="feedback-head">${headline}</p>
        <p>${detail}</p>
      </div>
      <button type="button" class="btn" id="next-btn">${nextButtonLabel(result.type)}</button>
    </div>
  `));

  app.querySelector('#next-btn').addEventListener('click', () => advanceAfterAnswer(result.type));
}

function nextButtonLabel(type){
  if (type === 'GAME_OVER') return 'See what became of the Ring';
  if (type === 'LEG_CLEARED') return 'Onward ▶';
  return 'Next ▶';
}

function advanceAfterAnswer(type){
  if (type === 'GAME_OVER'){
    const saveResult = recordRunEnd(lastAnswerResult.stats, engine.legIndex, 'GAME_OVER');
    renderGameOver(lastAnswerResult.stats, saveResult);
    return;
  }
  if (type === 'LEG_CLEARED'){
    const evt = engine.continueAfterLegCleared();
    if (evt.type === 'VICTORY'){
      const saveResult = recordRunEnd(evt.stats, engine.legIndex, 'VICTORY');
      renderVictory(evt.stats, saveResult);
    }
    else { goToLegStart(evt); }
    return;
  }
  currentQuestionView = engine.continueAfterFeedback();
  renderQuestion();
}

/* ---------- End screens ---------- */
/** The first frame of a sprite strip, or the emblem medal for a leg with no scene. */
function endArtHTML(spriteName, alt, iconId, sealClass){
  if (!spriteName) return `<div class="big-seal">${seal(iconId, sealClass)}</div>`;
  return `<div class="end-sprite sprite-${spriteName}" role="img" aria-label="${alt}" style="background-image:url('assets/sprites/${spriteName}.webp')"></div>`;
}

/** Takes the cell shape from the file, as battle-scene.js does, so new art of any size isn't stretched. */
function fitEndSprite(sprite, spriteName){
  const strip = new Image();
  strip.onload = () => { sprite.style.aspectRatio = `${strip.naturalWidth / 7} / ${strip.naturalHeight}`; };
  strip.src = `assets/sprites/${spriteName}.webp`;
}

/** "Gandalf falls", but "Frodo & Sam fall". */
function verbFor(label, singular, plural){
  return label.includes('&') ? plural : singular;
}

function renderEndScreen({ modifier, spriteName, art, heading, subtitle, score, tiles, saveResult, button }){
  cancelTimersAndAnims();
  clearBattleScene();
  app.innerHTML = '';
  app.appendChild(el(`
    <div class="end-wrap shire-backdrop">
      <div class="stage end-screen ${modifier}">
        ${art}
        <h1 class="pixel-title">${heading}</h1>
        <p class="subtitle">${subtitle}</p>
        <p class="final-score">Final score <strong>${score.toLocaleString()}</strong></p>
        <div class="stat-row">${tiles.map(([value, label]) => statTileHTML(value, label)).join('')}</div>
        ${bestRunEndScreenHTML(saveResult.best, saveResult.saved)}
        <button type="button" class="btn ${button.className}" id="${button.id}">${button.text}</button>
      </div>
    </div>
  `));
  app.querySelector('#' + button.id).addEventListener('click', restart);
  const sprite = app.querySelector('.end-sprite');
  if (sprite) fitEndSprite(sprite, spriteName);
}

/* ---------- Screen: game over ---------- */
function renderGameOver(stats, saveResult){
  const { label } = JOURNEYS[engine.character];
  // The foe that ended the run takes the stage.
  const { enemy, scene } = engine.legs[engine.legIndex];
  renderEndScreen({
    modifier: 'game-over',
    spriteName: scene && scene.enemy,
    art: endArtHTML(scene && scene.enemy, enemy.name, enemy.icon, 'enemy'),
    heading: 'The Road Ends Here',
    subtitle: `${label} ${verbFor(label, 'falls', 'fall')}, and the tale goes untold, for now.`,
    score: stats.score,
    tiles: [
      [engine.stats.legsCleared, `of ${engine.legs.length} legs`],
      [stats.correct, 'correct'],
      [stats.wrong, 'wrong'],
      [stats.bestStreak, 'best streak']
    ],
    saveResult,
    button: { id: 'retry-btn', className: 'btn-ember', text: 'Take Up the Ring Again' }
  });
}

/* ---------- Screen: victory ---------- */
function renderVictory(stats, saveResult){
  const journey = JOURNEYS[engine.character];
  // The last leg: by now engine.legIndex is past the end of the road.
  const { scene } = engine.legs[engine.legs.length - 1];
  const heartsLeft = heartsDisplay(engine.player.halfHearts, engine.player.maxHalfHearts).filter(s => s !== 'empty').length;
  renderEndScreen({
    modifier: 'victory',
    spriteName: scene && scene.player,
    art: endArtHTML(scene && scene.player, journey.label, journey.icon),
    heading: 'The Ring is Unmade',
    subtitle: `${journey.label} ${verbFor(journey.label, 'sees', 'see')} the tale through to its end.`,
    score: stats.score,
    tiles: [
      [stats.legsCleared, 'legs'],
      [stats.correct, 'correct'],
      [stats.bestStreak, 'best streak'],
      [heartsLeft, 'hearts left']
    ],
    saveResult,
    button: { id: 'again-btn', className: 'btn-forest', text: 'Walk the Road Again' }
  });
}

function restart(){
  engine.reset();
  currentLegInfo = null;
  previousMapPoint = null;
  currentQuestionView = null;
  lastAnswerResult = null;
  renderMainMenu();
}

/* ============================================================
   PWA install prompt
   Chrome/Edge fire 'beforeinstallprompt' when the manifest + a
   registered service worker + HTTPS (or localhost) conditions are
   met. We stash the event and surface our own "Install" button
   instead of relying on the browser's native UI, which is easy to
   miss. This banner only appears when the browser actually offers
   the option — nothing is shown on iOS Safari or when already
   installed, since those never fire the event.
   ============================================================ */
function renderInstallSlot(){
  const slot = document.getElementById('install-slot');
  if (!slot) return;
  slot.innerHTML = '';
  if (!deferredInstallPrompt) return;
  slot.appendChild(el(`
    <div class="install-banner">
      ${seal('portrait-frodosam')}
      <span class="install-copy">Install The Red Book Road as an app for quick, offline access.</span>
      <button class="btn btn-forest btn-tiny" id="install-btn">Install</button>
    </div>
  `));
  slot.querySelector('#install-btn').addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    renderInstallSlot();
  });
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  renderInstallSlot(); // no-op if the main menu isn't the current screen
});
window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  renderInstallSlot();
});

if ('serviceWorker' in navigator){
  window.addEventListener('load', () => {
    // Fails silently (and harmlessly) under file:// or plain http hosting
    // without TLS — service workers require a secure context. See README.
    navigator.serviceWorker.register('./service-worker.js').catch(err => {
      console.log('Service worker registration skipped:', err.message);
    });
  });
}

/* ---------- Boot ---------- */
document.body.insertAdjacentHTML('afterbegin', buildIconDefsSVG());
renderMainMenu();
})();
