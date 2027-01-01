'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { buildLegs, filterBySource } = require('../js/game-engine.js');

global.window = {};
require('../js/data.js');
const { JOURNEYS } = window.LOTR_DATA;

const journeys = Object.values(JOURNEYS);
const questions = journeys.flatMap(journey => journey.questions);
const SOURCES = ['book', 'movie', 'both'];
const MOST_PER_LEG = 8; // 3 hearts to take from the foe, 6 half-hearts to lose, less the last

test('filterBySource keeps the chosen source plus "both"', () => {
  const sample = SOURCES.map(source => ({ source }));
  const kept = setting => filterBySource(sample, setting).map(q => q.source);
  assert.deepEqual(kept('book'), ['book', 'both']);
  assert.deepEqual(kept('movie'), ['movie', 'both']);
  assert.deepEqual(kept('both'), SOURCES);
});

test('filterBySource keeps everything for an unknown or missing setting', () => {
  const sample = SOURCES.map(source => ({ source }));
  for (const setting of [undefined, null, '', 'films']){
    assert.equal(filterBySource(sample, setting).length, 3);
  }
});

test('every question has a valid source and no difficulty', () => {
  for (const q of questions){
    assert.ok(SOURCES.includes(q.source), `"${q.name}" has source ${q.source}`);
    assert.ok(!('difficulty' in q), `"${q.name}" still has a difficulty`);
  }
});

test('every question has four different options with the answer first', () => {
  for (const q of questions){
    assert.equal(q.options.length, 4, q.name);
    assert.equal(new Set(q.options).size, 4, q.name);
    assert.equal(q.options[0], q.answer, q.name);
  }
});

test('no leg asks the same question twice', () => {
  for (const journey of journeys){
    const seen = new Set();
    for (const q of journey.questions){
      const key = `${q.leg}\n${q.name}`;
      assert.ok(!seen.has(key), `${journey.label}: "${q.name}" appears twice in ${q.leg}`);
      seen.add(key);
    }
  }
});

test('every mode has all the legs, in order, with enough questions', () => {
  for (const journey of journeys){
    const all = buildLegs(journey.questions, journey.legMeta).map(leg => leg.name);
    for (const setting of SOURCES){
      const legs = buildLegs(filterBySource(journey.questions, setting), journey.legMeta);
      assert.deepEqual(legs.map(leg => leg.name), all, `${journey.label}, ${setting}`);
      for (const leg of legs){
        assert.ok(leg.questions.length >= MOST_PER_LEG, `${journey.label} ${leg.name}, ${setting}: ${leg.questions.length}`);
      }
    }
  }
});
