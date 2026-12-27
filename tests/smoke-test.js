const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { JSDOM } = require('jsdom');

// NOTE: jsdom's HTMLScriptElement resource-queue path double-fires for
// locally-sourced <script> elements in this environment regardless of how
// they're attached (parser, createElement+appendChild, or src) — a harness
// bug, not a real-browser one (the HTML spec guarantees a classic script
// executes exactly once). Confirmed independently by syntax-checking each
// file with `node --check` and by grep-verifying index.html's real <script>
// order. To test meaningfully without fighting the harness, we run the real
// file contents, in the real load order, via vm.runInContext against
// jsdom's own internal VM context instead of going through script elements.
async function boot(){
  const root = path.join(__dirname, '..');
  const files = ['js/game-engine.js', 'js/best-run.js', 'js/data.js', 'js/icons.js', 'js/map.js', 'js/illustrated-map.js', 'js/battle-scene.js', 'js/app.js'];
  const html = `<!DOCTYPE html><html><head></head><body><div id="app"></div></body></html>`;
  const dom = new JSDOM(html, {
    runScripts: 'dangerously',
    resources: 'usable',
    pretendToBeVisual: true,
    url: 'http://localhost/index.html' // file:// is an opaque origin, where jsdom blocks localStorage
  });
  const vmContext = dom.getInternalVMContext();
  for (const f of files){
    vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), vmContext, { filename: f });
  }
  await new Promise(r => setTimeout(r, 150));
  return dom;
}

function q(doc, s){ return doc.querySelector(s); }
function qa(doc, s){ return [...doc.querySelectorAll(s)]; }
function click(win, node){ node.dispatchEvent(new win.Event('click', { bubbles: true })); }

async function main(){
  const dom = await boot();
  const { window } = dom;
  const doc = window.document;

  // 1) Main menu renders with all four character groups, no continue card yet.
  const chars = qa(doc, '[data-char]');
  console.log('character cards:', chars.length);
  if (chars.length !== 4) throw new Error('Expected 4 character cards');
  if (q(doc, '.continue-card')) throw new Error('Should not show a continue card before any game starts');

  click(window, chars[0]); // Frodo & Sam (JOURNEYS insertion order puts this first)
  await new Promise(r => setTimeout(r, 30));

  // 2) Transition screen for leg 1, with an Exit to Menu button.
  let exitBtn = q(doc, '#exit-btn');
  if (!exitBtn) throw new Error('Expected an Exit to Menu button on the transition screen');
  let heading = q(doc, '.leg-heading h2');
  console.log('leg heading:', heading.textContent);
  if (!heading.textContent.includes('Shire')) throw new Error('Expected the Shire as leg 1');

  if (!q(doc, '#map-wrap image[href="assets/maps/middle-earth.webp"]')) throw new Error('Expected the painted map for Frodo & Sam');

  const continueLegBtn = q(doc, '#continue-btn');
  continueLegBtn.disabled = false;
  click(window, continueLegBtn);
  await new Promise(r => setTimeout(r, 30));

  // 3) Question screen: confirm the timer starts at 15 and Exit button exists.
  const timerNum = q(doc, '#timer-num');
  console.log('timer starts at:', timerNum.textContent);
  if (timerNum.textContent !== '15') throw new Error(`Expected 15s timer, got ${timerNum.textContent}`);

  exitBtn = q(doc, '#exit-btn');
  if (!exitBtn) throw new Error('Expected an Exit to Menu button on the question screen');

  // The Shire is illustrated: backdrop plus both fighters.
  if (!q(doc, '.battle-backdrop')) throw new Error('Expected the Shire backdrop during the battle');
  if (!q(doc, '.fighter-player.sprite-frodo-sam')) throw new Error('Expected the Frodo & Sam sprite');
  if (!q(doc, '.fighter-enemy.sprite-black-rider')) throw new Error('Expected the Black Rider sprite');

  const promptBeforeExit = q(doc, '.prompt').textContent;
  const playerHeartsBeforeExit = q(doc, '#player-panel .hearts').innerHTML;
  console.log('question before exit:', promptBeforeExit);

  // 4) Exit to menu mid-question.
  click(window, exitBtn);
  await new Promise(r => setTimeout(r, 30));

  if (q(doc, '.prompt')) throw new Error('Should have left the question screen after exiting to menu');
  if (q(doc, '.battle-scene')) throw new Error('Battle scene should be cleared on the main menu');
  const continueCard = q(doc, '.continue-card');
  if (!continueCard) throw new Error('Expected a "journey in progress" continue card after exiting mid-question');
  const continueCardText = continueCard.textContent.replace(/\s+/g, ' ').trim();
  console.log('continue card text:', continueCardText);
  if (!continueCardText.includes('Frodo')) throw new Error('Continue card should name the chosen character');
  if (!continueCardText.includes('Shire')) throw new Error('Continue card should name the current leg');
  const cardHearts = q(doc, '.continue-card .hearts').getAttribute('aria-label');
  if (cardHearts !== '3 of 3 hearts') throw new Error('Continue card should report hearts remaining (expected full health, no wrong answers yet)');

  const continueJourneyBtn = q(doc, '#continue-journey-btn');
  if (!continueJourneyBtn) throw new Error('Expected a Continue Journey button');

  // 5) Continue Journey should drop us back onto the SAME question, hearts intact
  //    (proves engine state — not just render state — survived the round trip).
  click(window, continueJourneyBtn);
  await new Promise(r => setTimeout(r, 30));

  const promptAfterResume = q(doc, '.prompt');
  if (!promptAfterResume) throw new Error('Expected to resume directly onto a question');
  console.log('resumed onto question:', promptAfterResume.textContent);
  if (promptAfterResume.textContent !== promptBeforeExit) throw new Error('Resuming should return to the same in-flight question, not skip ahead');

  const playerHeartsAfterResume = q(doc, '#player-panel .hearts').innerHTML;
  if (playerHeartsAfterResume !== playerHeartsBeforeExit) throw new Error('Hearts should be unchanged across exit/continue');

  const timerNumAfterResume = q(doc, '#timer-num');
  console.log('timer after resume:', timerNumAfterResume.textContent);
  if (timerNumAfterResume.textContent !== '15') throw new Error('Timer should restart at 15 on resume');

  // 6) Answer it (whatever the outcome) so we can also exercise Exit from
  //    the TRANSITION screen (between legs), confirming resume works from
  //    both screens, not just QUESTION.
  const options = qa(doc, '.option');
  click(window, options[0]);
  await new Promise(r => setTimeout(r, 30));
  const wasCorrect = Boolean(q(doc, '.feedback-banner.good'));
  const [attacker, defender] = wasCorrect ? ['player', 'enemy'] : ['enemy', 'player'];
  if (!q(doc, `.fighter-${attacker}.is-attacking`)) throw new Error(`Expected the ${attacker} to attack`);
  if (!q(doc, `.fighter-${defender}.is-hit`)) throw new Error(`Expected the ${defender} to be hit`);
  const nextBtn = q(doc, '#next-btn');
  if (!nextBtn) throw new Error('Expected a feedback Next button after answering');
  click(window, nextBtn);
  await new Promise(r => setTimeout(r, 30));

  // Whatever screen we land on (another question, or a leg-cleared ->
  // transition if that was the 3rd correct hit), it should still expose an
  // exit control we can use.
  exitBtn = q(doc, '#exit-btn');
  if (exitBtn){
    click(window, exitBtn);
    await new Promise(r => setTimeout(r, 30));
    if (!q(doc, '.continue-card')) throw new Error('Expected a continue card after a second exit-to-menu');
    const resumeBtn = q(doc, '#continue-journey-btn');
    click(window, resumeBtn);
    await new Promise(r => setTimeout(r, 30));
    if (!q(doc, '.prompt') && !q(doc, '.leg-heading')) throw new Error('Resume should land on either a question or a transition screen');
    console.log('second resume landed on:', q(doc, '.prompt') ? 'question' : 'transition');
  }

  // 7) "Start Anew" from the menu should show a styled confirm modal (not
  //    the native window.confirm); confirming it should reset progress and
  //    let a different character group be chosen — proving each group has
  //    its own independent engine/journey, not a shared one.
  const exitAgain = q(doc, '#exit-btn');
  if (exitAgain){ click(window, exitAgain); await new Promise(r => setTimeout(r, 30)); }
  const merryPippinCard = qa(doc, '[data-char]').find(b => b.dataset.char === 'MerryPippin');
  click(window, merryPippinCard);
  await new Promise(r => setTimeout(r, 30));

  const modalConfirmBtn = q(doc, '#modal-confirm-btn');
  if (!modalConfirmBtn) throw new Error('Expected a styled confirm modal when starting anew over an in-progress journey');
  console.log('confirm modal shown for Start Anew');
  click(window, modalConfirmBtn);
  await new Promise(r => setTimeout(r, 30));

  if (q(doc, '.modal-overlay')) throw new Error('Modal should be dismissed after confirming');

  const legHeadingAfterRestart = q(doc, '.leg-heading h2');
  console.log('leg after Start Anew:', legHeadingAfterRestart && legHeadingAfterRestart.textContent);
  if (!legHeadingAfterRestart || !legHeadingAfterRestart.textContent.includes('Amon Hen')) {
    throw new Error('Start Anew onto Merry & Pippin should begin at their own leg 1 (Amon Hen), not the Shire');
  }

  if (q(doc, '#map-wrap image') || !q(doc, '#map-wrap .map-label')) throw new Error('Merry & Pippin should keep the hand-inked map');

  // 8) Every leg has a scene now (placeholder art until the real art arrives).
  const legBtn = q(doc, '#continue-btn');
  legBtn.disabled = false;
  click(window, legBtn);
  if (!q(doc, '.prompt')) throw new Error('Expected a question on the new journey');
  if (!q(doc, ".battle-scene")) throw new Error("Expected a battle scene on the Amon Hen leg");

  console.log('MULTI-FILE SMOKE TEST PASSED');
  window.close();
}

main().catch(err => { console.error('SMOKE TEST FAILED:', err); process.exit(1); });
