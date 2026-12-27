const test = require('node:test');
const assert = require('node:assert/strict');
const { GameEngine, buildLegs, shuffle, heartsDisplay, speedPoints, buildRunRecord, isNewBestRun } = require('../js/game-engine.js');

function makeRawQuestions() {
  return [
    { leg: 'A', difficulty: 'Easy', name: 'q1', answer: 'right', options: ['right', 'wrong1', 'wrong2', 'wrong3'] },
    { leg: 'A', difficulty: 'Easy', name: 'q2', answer: 'right', options: ['right', 'wrong1', 'wrong2', 'wrong3'] },
    { leg: 'A', difficulty: 'Medium', name: 'q3', answer: 'right', options: ['right', 'wrong1', 'wrong2', 'wrong3'] },
    { leg: 'A', difficulty: 'Hard', name: 'q4', answer: 'right', options: ['right', 'wrong1', 'wrong2', 'wrong3'] },
    { leg: 'B', difficulty: 'Easy', name: 'q5', answer: 'right', options: ['right', 'wrong1', 'wrong2', 'wrong3'] },
    { leg: 'B', difficulty: 'Medium', name: 'q6', answer: 'right', options: ['right', 'wrong1', 'wrong2', 'wrong3'] },
    { leg: 'B', difficulty: 'Hard', name: 'q7', answer: 'right', options: ['right', 'wrong1', 'wrong2', 'wrong3'] }
  ];
}

const META = {
  A: { shortName: 'Leg A', enemy: { name: 'Foe A', icon: 'a' }, mapPoint: { x: 0, y: 0 }, flavor: 'Flavor text for A' },
  B: { shortName: 'Leg B', enemy: { name: 'Foe B', icon: 'b' }, mapPoint: { x: 1, y: 1 }, flavor: 'Flavor text for B' }
};

function freshEngine() {
  const legs = buildLegs(makeRawQuestions(), META);
  return new GameEngine(legs, 'TestChar');
}

test('shuffle preserves the multiset of elements', () => {
  const input = [1, 2, 3, 4, 5];
  const out = shuffle(input);
  assert.deepEqual([...out].sort(), [...input].sort());
  assert.notEqual(out, input); // must not mutate/return the same reference
});

test('buildLegs groups questions in first-seen leg order and throws on missing meta', () => {
  const legs = buildLegs(makeRawQuestions(), META);
  assert.equal(legs.length, 2);
  assert.equal(legs[0].name, 'A');
  assert.equal(legs[0].questions.length, 4);
  assert.equal(legs[1].name, 'B');
  assert.equal(legs[1].questions.length, 3);

  assert.throws(() => buildLegs(makeRawQuestions(), {}), /No leg metadata/);
});

test('buildLegs carries optional scene art and defaults to null', () => {
  const scene = { backdrop: 'b', player: 'p', enemy: 'e' };
  const legs = buildLegs(makeRawQuestions(), { ...META, A: { ...META.A, scene } });
  assert.deepEqual(legs[0].scene, scene);
  assert.equal(legs[1].scene, null);
});

test('heartsDisplay renders full/half/empty correctly', () => {
  assert.deepEqual(heartsDisplay(6, 6), ['full', 'full', 'full']);
  assert.deepEqual(heartsDisplay(5, 6), ['full', 'full', 'half']);
  assert.deepEqual(heartsDisplay(3, 6), ['full', 'half', 'empty']);
  assert.deepEqual(heartsDisplay(1, 6), ['half', 'empty', 'empty']);
  assert.deepEqual(heartsDisplay(0, 6), ['empty', 'empty', 'empty']);
});

test('startGame moves CHAR_SELECT -> TRANSITION and loads leg 0', () => {
  const engine = freshEngine();
  const evt = engine.startGame();
  assert.equal(engine.state, 'TRANSITION');
  assert.equal(evt.type, 'LEG_START');
  assert.equal(evt.leg.name, 'A');
  assert.equal(evt.enemy.hearts, 3);
  assert.equal(engine.player.halfHearts, 6);
});

test('LEG_START event carries the leg\'s flavor text (regression: previously dropped, rendering as "undefined")', () => {
  const engine = freshEngine();
  const evt = engine.startGame();
  assert.equal(evt.leg.flavor, 'Flavor text for A');

  const legBEvt = (() => {
    engine.beginQuestionPhase();
    for (let i = 0; i < 3; i++) {
      const r = engine.answerQuestion('right');
      if (r.type === 'CONTINUE') engine.continueAfterFeedback();
    }
    return engine.continueAfterLegCleared();
  })();
  assert.equal(legBEvt.leg.flavor, 'Flavor text for B');
});

test('constructor rejects a missing characterKey (fail fast)', () => {
  const legs = buildLegs(makeRawQuestions(), META);
  assert.throws(() => new GameEngine(legs), /characterKey/);
});

test('constructor stamps engine.character from the given characterKey', () => {
  const engine = freshEngine();
  assert.equal(engine.character, 'TestChar');
  assert.equal(engine.characterKey, 'TestChar');
});

test('calling answerQuestion outside QUESTION state throws', () => {
  const engine = freshEngine();
  assert.throws(() => engine.answerQuestion('right'), /expected state QUESTION/);
});

test('correct answer damages the enemy by exactly one heart and does not touch the player', () => {
  const engine = freshEngine();
  engine.startGame();
  engine.beginQuestionPhase();
  const before = engine.enemy.hearts;
  const result = engine.answerQuestion('right');
  assert.equal(result.correct, true);
  assert.equal(engine.enemy.hearts, before - 1);
  assert.equal(engine.player.halfHearts, 6);
  assert.equal(engine.stats.correct, 1);
});

test('wrong answer damages the player by exactly half a heart and does not touch the enemy', () => {
  const engine = freshEngine();
  engine.startGame();
  engine.beginQuestionPhase();
  const result = engine.answerQuestion('wrong1');
  assert.equal(result.correct, false);
  assert.equal(engine.player.halfHearts, 5);
  assert.equal(engine.enemy.hearts, 3);
  assert.equal(engine.stats.wrong, 1);
});

test('enemy defeat (3 correct answers) triggers LEG_CLEARED and increments legsCleared', () => {
  const engine = freshEngine();
  engine.startGame();
  engine.beginQuestionPhase();
  engine.answerQuestion('right'); // 3 -> 2
  engine.continueAfterFeedback();
  engine.answerQuestion('right'); // 2 -> 1
  engine.continueAfterFeedback();
  const result = engine.answerQuestion('right'); // 1 -> 0
  assert.equal(result.type, 'LEG_CLEARED');
  assert.equal(engine.state, 'LEG_CLEARED');
  assert.equal(engine.stats.legsCleared, 1);
});

test('player defeat (6 wrong answers) triggers GAME_OVER regardless of enemy health', () => {
  const engine = freshEngine();
  engine.startGame();
  engine.beginQuestionPhase();
  let result;
  for (let i = 0; i < 6; i++) {
    if (engine.state === 'QUESTION') {
      result = engine.answerQuestion('wrong1');
      if (result.type === 'CONTINUE') engine.continueAfterFeedback();
    }
  }
  assert.equal(result.type, 'GAME_OVER');
  assert.equal(engine.state, 'GAME_OVER');
  assert.equal(engine.player.halfHearts, 0);
  assert.equal(engine.enemy.hearts, 3); // never damaged
});

test('damage never goes negative', () => {
  const engine = freshEngine();
  engine.startGame();
  engine.beginQuestionPhase();
  // Drive enemy to 0 then verify a further correct answer this leg is moot
  // (leg ends immediately on defeat, so we assert via the result directly).
  engine.answerQuestion('right');
  engine.continueAfterFeedback();
  engine.answerQuestion('right');
  engine.continueAfterFeedback();
  const result = engine.answerQuestion('right');
  assert.equal(result.enemy.hearts, 0);
  assert.ok(result.enemy.hearts >= 0);
});

test('clearing the final leg triggers VICTORY', () => {
  const engine = freshEngine(); // legs A, B
  engine.startGame();
  // Leg A
  engine.beginQuestionPhase();
  for (let i = 0; i < 3; i++) {
    const r = engine.answerQuestion('right');
    if (r.type === 'CONTINUE') engine.continueAfterFeedback();
  }
  assert.equal(engine.state, 'LEG_CLEARED');
  const legBEvt = engine.continueAfterLegCleared();
  assert.equal(legBEvt.type, 'LEG_START');
  assert.equal(legBEvt.leg.name, 'B');

  // Leg B
  engine.beginQuestionPhase();
  for (let i = 0; i < 3; i++) {
    const r = engine.answerQuestion('right');
    if (r.type === 'CONTINUE') engine.continueAfterFeedback();
  }
  assert.equal(engine.state, 'LEG_CLEARED');
  const victoryEvt = engine.continueAfterLegCleared();
  assert.equal(victoryEvt.type, 'VICTORY');
  assert.equal(engine.state, 'VICTORY');
  assert.equal(victoryEvt.stats.legsCleared, 2);
});

test('a null selection (used for question timeout) counts as a wrong answer', () => {
  // The render layer calls answerQuestion(null) when the 20s timer expires.
  // Locking this in explicitly since no option's text can ever equal null,
  // so it always falls through to the "incorrect" branch.
  const engine = freshEngine();
  engine.startGame();
  engine.beginQuestionPhase();
  const result = engine.answerQuestion(null);
  assert.equal(result.correct, false);
  assert.equal(engine.player.halfHearts, 5);
  assert.equal(engine.enemy.hearts, 3);
});

test('getCurrentQuestionView reports legNum/legTotal (regression: previously omitted, rendering as "undefined")', () => {
  const engine = freshEngine(); // legs A, B
  engine.startGame();
  const view = engine.beginQuestionPhase();
  assert.equal(view.legNum, 1);
  assert.equal(view.legTotal, 2);
  assert.equal(view.legShortName, 'Leg A');
});

test('speedPoints scales from full marks within the fast window down to zero at the full clock', () => {
  assert.equal(speedPoints(0), 100);
  assert.equal(speedPoints(2000), 100);   // right at the fast-answer boundary
  assert.equal(speedPoints(8500), 50);    // halfway through the decay window
  assert.equal(speedPoints(15000), 0);    // full clock used
  assert.equal(speedPoints(20000), 0);    // clamps past the clock rather than going negative
  assert.equal(speedPoints(null), 0);     // no timing info (e.g. a timeout) treated as the full clock
  assert.equal(speedPoints(undefined), 0);
});

test('correct answers earn speed + streak bonus points that accumulate into stats.score', () => {
  const engine = freshEngine();
  engine.startGame();
  engine.beginQuestionPhase();

  const r1 = engine.answerQuestion('right', 500); // fast, first correct answer of the streak
  assert.equal(r1.speedPoints, 100);
  assert.equal(r1.streakBonus, 0); // no bonus on the first hit of a streak
  assert.equal(r1.pointsEarned, 100);
  assert.equal(r1.score, 100);
  assert.equal(engine.stats.score, 100);
  assert.equal(engine.stats.streak, 1);

  engine.continueAfterFeedback();
  const r2 = engine.answerQuestion('right', 500); // second consecutive correct answer
  assert.equal(r2.speedPoints, 100);
  assert.equal(r2.streakBonus, 10);
  assert.equal(r2.pointsEarned, 110);
  assert.equal(engine.stats.score, 210);
  assert.equal(engine.stats.streak, 2);
});

test('slower correct answers earn fewer points, and a wrong answer resets the streak with no points', () => {
  const engine = freshEngine();
  engine.startGame();
  engine.beginQuestionPhase();

  const slow = engine.answerQuestion('right', 15000); // used the entire clock
  assert.equal(slow.speedPoints, 0);
  assert.equal(slow.pointsEarned, 0);
  assert.equal(engine.stats.streak, 1);
  assert.equal(engine.stats.bestStreak, 1);

  engine.continueAfterFeedback();
  const wrong = engine.answerQuestion('wrong1', 500);
  assert.equal(wrong.correct, false);
  assert.equal(wrong.pointsEarned, 0);
  assert.equal(engine.stats.streak, 0);
  assert.equal(engine.stats.score, 0); // the one earlier correct answer scored 0 speed points
  assert.equal(engine.stats.bestStreak, 1); // best streak is remembered even after it breaks
});

test('clearing a leg awards a flat leg-clear bonus on top of the final hit\'s own points', () => {
  const engine = freshEngine();
  engine.startGame();
  engine.beginQuestionPhase();
  engine.answerQuestion('right', 0); // 3 -> 2, streak 1: 100 pts
  engine.continueAfterFeedback();
  engine.answerQuestion('right', 0); // 2 -> 1, streak 2: 110 pts
  engine.continueAfterFeedback();
  const result = engine.answerQuestion('right', 0); // 1 -> 0, streak 3: 120 pts, leg cleared

  assert.equal(result.type, 'LEG_CLEARED');
  assert.equal(result.legBonus, 150);
  assert.equal(engine.stats.score, 100 + 110 + 120 + 150);
  assert.equal(result.score, engine.stats.score);
  assert.equal(result.stats.score, engine.stats.score);
});

test('GAME_OVER and VICTORY results report the final score via stats', () => {
  const engine = freshEngine();
  engine.startGame();
  engine.beginQuestionPhase();
  let result;
  for (let i = 0; i < 6; i++) {
    if (engine.state === 'QUESTION') {
      result = engine.answerQuestion('wrong1', 500);
      if (result.type === 'CONTINUE') engine.continueAfterFeedback();
    }
  }
  assert.equal(result.type, 'GAME_OVER');
  assert.equal(result.stats.score, 0); // never answered correctly
});

test('buildRunRecord: a VICTORY always reports every leg as reached, regardless of legIndex', () => {
  const stats = { score: 1200, correct: 20, wrong: 3, bestStreak: 8 };
  const record = buildRunRecord(stats, 8, 9, 'VICTORY');
  assert.deepEqual(record, {
    outcome: 'VICTORY', score: 1200, correct: 20, wrong: 3, bestStreak: 8,
    legReached: 9, legsTotal: 9
  });
});

test('buildRunRecord: a GAME_OVER reports the 1-based leg in progress when the player fell', () => {
  const stats = { score: 340, correct: 6, wrong: 6, bestStreak: 3 };
  const record = buildRunRecord(stats, 3, 9, 'GAME_OVER'); // legIndex 3 (0-based) -> leg 4
  assert.equal(record.legReached, 4);
  assert.equal(record.legsTotal, 9);
  assert.equal(record.outcome, 'GAME_OVER');
});

test('buildRunRecord: falling on the very first leg still reports leg 1, not leg 0', () => {
  const stats = { score: 0, correct: 0, wrong: 6, bestStreak: 0 };
  const record = buildRunRecord(stats, 0, 9, 'GAME_OVER');
  assert.equal(record.legReached, 1);
});

test('buildRunRecord rejects an unrecognized outcome (fail fast)', () => {
  assert.throws(() => buildRunRecord({ score: 0, correct: 0, wrong: 0, bestStreak: 0 }, 0, 9, 'DRAW'), /unknown outcome/);
});

test('isNewBestRun: any run beats no prior best', () => {
  const candidate = { score: 50, correct: 1, wrong: 0, bestStreak: 1, legReached: 1, legsTotal: 9 };
  assert.equal(isNewBestRun(candidate, null), true);
  assert.equal(isNewBestRun(candidate, undefined), true);
});

test('isNewBestRun: compares purely by score, higher wins', () => {
  const low = { score: 100, correct: 1, wrong: 0, bestStreak: 1, legReached: 1, legsTotal: 9 };
  const high = { score: 500, correct: 5, wrong: 0, bestStreak: 5, legReached: 3, legsTotal: 9 };
  assert.equal(isNewBestRun(high, low), true);
  assert.equal(isNewBestRun(low, high), false);
});

test('isNewBestRun: a tied score does not overwrite the existing best', () => {
  const a = { score: 300, correct: 3, wrong: 0, bestStreak: 3, legReached: 2, legsTotal: 9 };
  const b = { score: 300, correct: 2, wrong: 1, bestStreak: 2, legReached: 2, legsTotal: 9 };
  assert.equal(isNewBestRun(b, a), false);
});

test('isNewBestRun: no candidate is never a new best', () => {
  assert.equal(isNewBestRun(null, { score: 10 }), false);
});

test('question pool reshuffles if exhausted before the enemy is defeated', () => {
  // Leg with only 1 question but enemy needs 3 hits — must not throw or stall.
  const legs = buildLegs(
    [{ leg: 'X', difficulty: 'Easy', name: 'only', answer: 'right', options: ['right', 'w'] }],
    { X: { shortName: 'X', enemy: { name: 'Foe', icon: 'x' }, mapPoint: { x: 0, y: 0 } } }
  );
  const engine = new GameEngine(legs, 'TestChar');
  engine.startGame();
  engine.beginQuestionPhase();
  for (let i = 0; i < 3; i++) {
    const r = engine.answerQuestion('right');
    if (r.type === 'CONTINUE') engine.continueAfterFeedback();
  }
  assert.equal(engine.state, 'LEG_CLEARED');
});
