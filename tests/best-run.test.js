const test = require('node:test');
const assert = require('node:assert/strict');
const { loadBestRun, saveBestRunIfBetter, keyFor } = require('../js/best-run.js');
const { isNewBestRun, buildRunRecord } = require('../js/game-engine.js');

/** Minimal Web Storage-shaped fake — no jsdom/browser required for this module. */
function fakeStorage(initial) {
  const data = new Map(Object.entries(initial || {}));
  return {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => { data.set(k, String(v)); },
    _data: data
  };
}

function record(overrides) {
  return Object.assign({
    outcome: 'GAME_OVER', score: 100, correct: 5, wrong: 2, bestStreak: 4, legReached: 3, legsTotal: 9
  }, overrides);
}

test('loadBestRun returns null when nothing has been stored yet', () => {
  const storage = fakeStorage();
  assert.equal(loadBestRun(storage, 'FrodoSam'), null);
});

test('saveBestRunIfBetter stores the first run for a character unconditionally', () => {
  const storage = fakeStorage();
  const candidate = record({ score: 250 });
  const result = saveBestRunIfBetter(storage, 'FrodoSam', candidate, isNewBestRun);
  assert.equal(result.saved, true);
  assert.deepEqual(result.best, candidate);
  assert.deepEqual(loadBestRun(storage, 'FrodoSam'), candidate);
});

test('saveBestRunIfBetter overwrites only when the new run scores higher', () => {
  const storage = fakeStorage();
  saveBestRunIfBetter(storage, 'Gandalf', record({ score: 300 }), isNewBestRun);

  const worse = saveBestRunIfBetter(storage, 'Gandalf', record({ score: 150 }), isNewBestRun);
  assert.equal(worse.saved, false);
  assert.equal(worse.best.score, 300); // unchanged

  const better = saveBestRunIfBetter(storage, 'Gandalf', record({ score: 500 }), isNewBestRun);
  assert.equal(better.saved, true);
  assert.equal(better.best.score, 500);
  assert.equal(loadBestRun(storage, 'Gandalf').score, 500);
});

test('each character group is stored independently under its own key', () => {
  const storage = fakeStorage();
  saveBestRunIfBetter(storage, 'FrodoSam', record({ score: 100 }), isNewBestRun);
  saveBestRunIfBetter(storage, 'MerryPippin', record({ score: 900 }), isNewBestRun);
  assert.equal(loadBestRun(storage, 'FrodoSam').score, 100);
  assert.equal(loadBestRun(storage, 'MerryPippin').score, 900);
  assert.notEqual(keyFor('FrodoSam'), keyFor('MerryPippin'));
});

test('loadBestRun treats corrupt JSON as no record, rather than throwing', () => {
  const storage = fakeStorage({ [keyFor('FrodoSam')]: 'not-json{{{' });
  assert.equal(loadBestRun(storage, 'FrodoSam'), null);
});

test('loadBestRun treats a malformed record (missing fields) as no record', () => {
  const storage = fakeStorage({ [keyFor('FrodoSam')]: JSON.stringify({ score: 'not-a-number' }) });
  assert.equal(loadBestRun(storage, 'FrodoSam'), null);
});

test('a storage that throws on getItem/setItem degrades to "not saved" instead of throwing', () => {
  const angryStorage = {
    getItem() { throw new Error('storage disabled'); },
    setItem() { throw new Error('storage disabled'); }
  };
  assert.equal(loadBestRun(angryStorage, 'FrodoSam'), null);
  const result = saveBestRunIfBetter(angryStorage, 'FrodoSam', record(), isNewBestRun);
  assert.equal(result.saved, false);
});

test('integration: a buildRunRecord() output round-trips through save/load unchanged', () => {
  const storage = fakeStorage();
  const stats = { score: 940, correct: 18, wrong: 4, bestStreak: 7 };
  const runRecord = buildRunRecord(stats, 8, 9, 'VICTORY');
  saveBestRunIfBetter(storage, 'ThreeHunters', runRecord, isNewBestRun);
  assert.deepEqual(loadBestRun(storage, 'ThreeHunters'), runRecord);
});
