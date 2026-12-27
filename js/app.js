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
const { buildIconDefsSVG } = window.LOTR_ICONS;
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

function heartSVG(state, hue){
  const cls = state === 'empty' ? 'heart empty' : 'heart';
  const fill = state === 'full' ? `var(--${hue}, #8c3226)` : (state === 'half' ? `url(#half-${hue})` : 'none');
  return `<svg class="${cls}" viewBox="0 0 100 90" aria-hidden="true"><use href="#heart-path" style="fill:${fill}"></use></svg>`;
}
function heartsRow(halfOrWhole, max, hue){
  // enemy hearts are already whole numbers (0-3); player hearts are half-heart units
  const states = hue === 'ember' ? heartsDisplay(halfOrWhole, max) : heartsDisplay(halfOrWhole * 2, max * 2);
  return `<span class="hearts">${states.map(s=>heartSVG(s,hue)).join('')}</span>`;
}

function difficultyBadge(d){
  const cls = d.toLowerCase();
  return `<span class="badge ${cls}">${d}</span>`;
}

function seal(iconId, extraClass){
  return `<span class="seal ${extraClass||''}"><svg viewBox="0 0 100 100"><use href="#${iconId}"></use></svg></span>`;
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
  return best.outcome === 'VICTORY'
    ? `Victory — all ${best.legsTotal} legs`
    : `Leg ${best.legReached} of ${best.legsTotal}`;
}

/** Compact best-run line shown under a character card on the main menu. */
function bestRunCardHTML(characterKey){
  const best = loadBestRun(window.localStorage, characterKey);
  if (!best) return '';
  return `
    <div class="best-run">
      <p class="best-run-label">Best run</p>
      <p class="best-run-score">${best.score.toLocaleString()} pts</p>
      <p class="best-run-detail">${describeLegReached(best)} · streak ×${best.bestStreak} · ${best.correct} right / ${best.wrong} wrong</p>
    </div>
  `;
}

/** Fuller best-run stat row shown on the game-over/victory screens. */
function bestRunEndScreenHTML(best, justSet){
  if (!best) return '';
  return `
    <div class="best-run best-run-end">
      <p class="best-run-label">${justSet ? 'New best run for this road!' : 'Best run for this road'}</p>
      <div class="stat-row">
        <div class="stat"><span class="n">${best.score.toLocaleString()}</span><span class="l">score</span></div>
        <div class="stat"><span class="n">${describeLegReached(best)}</span><span class="l">reached</span></div>
        <div class="stat"><span class="n">×${best.bestStreak}</span><span class="l">best streak</span></div>
        <div class="stat"><span class="n">${best.correct}/${best.wrong}</span><span class="l">right/wrong</span></div>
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

/* ---------- Screen: main menu (character select, with a Continue option
   when a journey is already underway) ---------- */
function renderMainMenu(){
  cancelTimersAndAnims();
  clearBattleScene();
  const inProgress = engine !== null && RESUMABLE_STATES.has(engine.state);

  app.innerHTML = '';
  app.appendChild(el(`
    <div class="stage">
      <div class="title-block">
        <p class="eyebrow">A trivia crawl across Middle-earth</p>
        <h1>The Red Book Road</h1>
        <p class="subtitle">Four roads through the War of the Ring. Answer true, or pay in hearts.</p>
      </div>
      <div id="install-slot"></div>
      <div class="rule"></div>
      ${inProgress ? `
        <div class="continue-card">
          <p class="eyebrow">Journey in progress</p>
          <h3>${JOURNEYS[engine.character].label} — ${currentLegInfo ? currentLegInfo.leg.shortName : ''}</h3>
          <p>${heartsDisplay(engine.player.halfHearts, engine.player.maxHalfHearts).filter(s=>s!=='empty').length} of 3 hearts remain · leg ${currentLegInfo ? currentLegInfo.leg.id : '?'} of ${engine.legs.length}</p>
          <button class="btn btn-forest" id="continue-journey-btn">Continue Journey →</button>
        </div>
        <p class="menu-divider-copy">Or leave it behind and begin again:</p>
      ` : `<p style="text-align:center;color:var(--ink-soft);margin:0 0 4px;">Choose who carries the tale:</p>`}
      <div class="char-grid">
        ${Object.entries(JOURNEYS).map(([key, c]) => `
          <button class="char-card" data-char="${key}" tabindex="0">
            <span class="emblem"><svg viewBox="0 0 200 200" style="width:25%;height:25%"><use href="#${c.icon}"></use></svg></span>
            <p>
              <h3>${c.label}</h3>
              <p>${c.blurb}</p>
            </p>
            ${bestRunCardHTML(key)}
            <span class="btn btn-forest" style="display:inline-block;">${inProgress ? 'Start Anew' : 'Choose'}</span>
          </button>
        `).join('')}
      </div>
      <p class="footer-note">3 hearts to protect · half a heart lost per wrong answer or a slow answer · every leg of every road holds a foe</p>
      <p class="credit-note">Trivia content draws on lore from <a href="https://tolkiengateway.net/" target="_blank" rel="noopener noreferrer">Tolkien Gateway</a>.</p>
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
    <div class="stage">
      <div class="screen-toolbar">
        <button class="btn btn-ghost btn-tiny" id="exit-btn">Exit to Menu</button>
      </div>
      <div class="leg-heading">
        <p class="num">Leg ${leg.id} of ${leg.total}</p>
        <h2>${leg.shortName}</h2>
      </div>
      <div class="map-wrap" id="map-wrap"></div>
      <p class="transition-copy">${leg.flavor}</p>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:10px;">
          ${seal(enemy.icon, 'enemy')}
          <div>
            <div class="name">A foe blocks the way:</div>
            <div style="font-family:var(--font-display);font-weight:600;">${enemy.name}</div>
          </div>
        </div>
        <button class="btn btn-ember" id="continue-btn" disabled>Continue the Journey →</button>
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
    <div class="stage">
      <div class="leg-strip">
        <span>Leg ${v.legNum} of ${v.legTotal} — ${v.legShortName}</span>
        <span style="display:flex;align-items:center;gap:10px;">
          ${difficultyBadge(v.difficulty)}
          <button class="btn btn-ghost btn-tiny" id="exit-btn">Exit to Menu</button>
        </span>
      </div>
      <div class="score-strip">
        <span id="score-readout">Score: ${v.score}</span>
        <span id="streak-readout" class="streak"${v.streak > 1 ? '' : ' hidden'}>Streak ×${v.streak}</span>
      </div>
      <div class="combat-row">
        <div class="combatant player" id="player-panel">
          ${seal(JOURNEYS[engine.character].icon)}
          <div>
            <div class="name">${JOURNEYS[engine.character].label}</div>
            ${heartsRow(v.player.halfHearts, v.player.maxHalfHearts, 'ember')}
          </div>
        </div>
        <div class="combatant enemy" id="enemy-panel">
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
  v.options.forEach(opt => {
    const b = el(`<button class="btn option" type="button">${opt}</button>`);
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
  if (scoreReadout) scoreReadout.textContent = `Score: ${result.score}`;
  const streakReadout = app.querySelector('#streak-readout');
  if (streakReadout){
    streakReadout.hidden = result.streak <= 1;
    streakReadout.textContent = `Streak ×${result.streak}`;
  }

  const slot = app.querySelector('#feedback-slot');
  const dmgLine = result.correct
    ? `${view.enemy.name} reels — a heart of damage dealt! +${result.pointsEarned} pts` +
      (result.streakBonus > 0 ? ` (includes +${result.streakBonus} streak bonus)` : '') +
      (result.legBonus ? ` — leg cleared, +${result.legBonus} bonus!` : '')
    : isTimeout
      ? `Time's up — that costs half a heart. The answer was: ${result.correctAnswer}.`
      : `A wrong turn costs you half a heart. The answer was: ${result.correctAnswer}.`;
  slot.appendChild(el(`
    <div class="feedback-banner ${result.correct ? 'good' : 'bad'}">
      <span>${result.correct ? '✓ Correct.' : (isTimeout ? '⏱ Too slow.' : '✗ Not quite.')} ${dmgLine}</span>
      <button class="btn ${result.correct ? 'btn-forest' : 'btn-ember'}" id="next-btn">
        ${nextButtonLabel(result.type)}
      </button>
    </div>
  `));

  app.querySelector('#next-btn').addEventListener('click', () => advanceAfterAnswer(result.type));
}

function nextButtonLabel(type){
  if (type === 'GAME_OVER') return 'See what became of the Ring';
  if (type === 'LEG_CLEARED') return 'Onward →';
  return 'Next Question →';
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

/* ---------- Screen: game over ---------- */
function renderGameOver(stats, saveResult){
  cancelTimersAndAnims();
  clearBattleScene();
  app.innerHTML = '';
  app.appendChild(el(`
    <div class="stage end-screen">
      <div class="big-seal">${seal('emblem-nazgul','enemy')}</div>
      <h1>The Road Ends Here</h1>
      <p class="subtitle">${JOURNEYS[engine.character].label} falls, and the tale goes untold — for now.</p>
      <p class="final-score">Final Score: <strong>${stats.score}</strong></p>
      <div class="stat-row">
        <div class="stat"><span class="n">${engine.stats.legsCleared}</span><span class="l">of ${engine.legs.length} legs cleared</span></div>
        <div class="stat"><span class="n">${stats.correct}</span><span class="l">correct answers</span></div>
        <div class="stat"><span class="n">${stats.wrong}</span><span class="l">wrong answers</span></div>
        <div class="stat"><span class="n">${stats.bestStreak}</span><span class="l">best streak</span></div>
      </div>
      ${bestRunEndScreenHTML(saveResult.best, saveResult.saved)}
      <button class="btn btn-ember" id="retry-btn">Take Up the Ring Again</button>
    </div>
  `));
  app.querySelector('#retry-btn').addEventListener('click', restart);
}

/* ---------- Screen: victory ---------- */
function renderVictory(stats, saveResult){
  cancelTimersAndAnims();
  clearBattleScene();
  app.innerHTML = '';
  app.appendChild(el(`
    <div class="stage end-screen">
      <div class="big-seal">${seal(JOURNEYS[engine.character].icon)}</div>
      <h1>The Ring is Unmade</h1>
      <p class="subtitle">${JOURNEYS[engine.character].label} sees the tale through to its end.</p>
      <p class="final-score">Final Score: <strong>${stats.score}</strong></p>
      <div class="stat-row">
        <div class="stat"><span class="n">${stats.legsCleared}</span><span class="l">legs completed</span></div>
        <div class="stat"><span class="n">${stats.correct}</span><span class="l">correct answers</span></div>
        <div class="stat"><span class="n">${stats.bestStreak}</span><span class="l">best streak</span></div>
        <div class="stat"><span class="n">${heartsDisplay(engine.player.halfHearts, engine.player.maxHalfHearts).filter(s=>s!=='empty').length}</span><span class="l">hearts remaining</span></div>
      </div>
      ${bestRunEndScreenHTML(saveResult.best, saveResult.saved)}
      <button class="btn btn-forest" id="again-btn">Walk the Road Again</button>
    </div>
  `));
  app.querySelector('#again-btn').addEventListener('click', restart);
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
      <span>Install The Red Book Road as an app for quick, offline access.</span>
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
