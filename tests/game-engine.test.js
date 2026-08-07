const test = require('node:test');
const assert = require('node:assert/strict');
const { GameEngine, buildLegs, shuffle, heartsDisplay } = require('../js/game-engine.js');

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
  A: { shortName: 'Leg A', enemy: { name: 'Foe A', icon: 'a' }, mapPoint: { x: 0, y: 0 } },
  B: { shortName: 'Leg B', enemy: { name: 'Foe B', icon: 'b' }, mapPoint: { x: 1, y: 1 } }
};

function freshEngine() {
  const legs = buildLegs(makeRawQuestions(), META);
  return new GameEngine(legs);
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

test('heartsDisplay renders full/half/empty correctly', () => {
  assert.deepEqual(heartsDisplay(6, 6), ['full', 'full', 'full']);
  assert.deepEqual(heartsDisplay(5, 6), ['full', 'full', 'half']);
  assert.deepEqual(heartsDisplay(3, 6), ['full', 'half', 'empty']);
  assert.deepEqual(heartsDisplay(1, 6), ['half', 'empty', 'empty']);
  assert.deepEqual(heartsDisplay(0, 6), ['empty', 'empty', 'empty']);
});

test('startGame moves CHAR_SELECT -> TRANSITION and loads leg 0', () => {
  const engine = freshEngine();
  const evt = engine.startGame('Frodo');
  assert.equal(engine.state, 'TRANSITION');
  assert.equal(evt.type, 'LEG_START');
  assert.equal(evt.leg.name, 'A');
  assert.equal(evt.enemy.hearts, 3);
  assert.equal(engine.player.halfHearts, 6);
});

test('startGame rejects an unknown character (fail fast)', () => {
  const engine = freshEngine();
  assert.throws(() => engine.startGame('Gollum'), /Unknown character/);
});

test('calling answerQuestion outside QUESTION state throws', () => {
  const engine = freshEngine();
  assert.throws(() => engine.answerQuestion('right'), /expected state QUESTION/);
});

test('correct answer damages the enemy by exactly one heart and does not touch the player', () => {
  const engine = freshEngine();
  engine.startGame('Sam');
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
  engine.startGame('Sam');
  engine.beginQuestionPhase();
  const result = engine.answerQuestion('wrong1');
  assert.equal(result.correct, false);
  assert.equal(engine.player.halfHearts, 5);
  assert.equal(engine.enemy.hearts, 3);
  assert.equal(engine.stats.wrong, 1);
});

test('enemy defeat (3 correct answers) triggers LEG_CLEARED and increments legsCleared', () => {
  const engine = freshEngine();
  engine.startGame('Sam');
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
  engine.startGame('Sam');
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
  engine.startGame('Sam');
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
  engine.startGame('Sam');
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
  engine.startGame('Frodo');
  engine.beginQuestionPhase();
  const result = engine.answerQuestion(null);
  assert.equal(result.correct, false);
  assert.equal(engine.player.halfHearts, 5);
  assert.equal(engine.enemy.hearts, 3);
});

test('question pool reshuffles if exhausted before the enemy is defeated', () => {
  // Leg with only 1 question but enemy needs 3 hits — must not throw or stall.
  const legs = buildLegs(
    [{ leg: 'X', difficulty: 'Easy', name: 'only', answer: 'right', options: ['right', 'w'] }],
    { X: { shortName: 'X', enemy: { name: 'Foe', icon: 'x' }, mapPoint: { x: 0, y: 0 } } }
  );
  const engine = new GameEngine(legs);
  engine.startGame('Frodo');
  engine.beginQuestionPhase();
  for (let i = 0; i < 3; i++) {
    const r = engine.answerQuestion('right');
    if (r.type === 'CONTINUE') engine.continueAfterFeedback();
  }
  assert.equal(engine.state, 'LEG_CLEARED');
});
