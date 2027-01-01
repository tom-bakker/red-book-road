'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

global.window = {};
require('../js/data.js');
const { JOURNEYS } = window.LOTR_DATA;

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const exists = file => fs.existsSync(path.join(__dirname, '..', file));

const journeys = Object.values(JOURNEYS);

test('every journey has a complete victory and defeat ending', () => {
  for (const { label, endings } of journeys){
    for (const outcome of ['victory', 'defeat']){
      for (const field of ['picture', 'heading', 'text']){
        assert.ok(endings?.[outcome]?.[field], `${label} has no ${outcome} ${field}`);
      }
    }
  }
});

test('every ending picture exists, is precached and is in the sprite list', () => {
  const worker = read('service-worker.js');
  const list = read('docs/sprite-list.md');
  const pictures = new Set(journeys.flatMap(j => Object.values(j.endings).map(e => e.picture)));
  for (const picture of pictures){
    const asset = `assets/endings/${picture}.jpg`;
    assert.ok(exists(asset), `${asset} is missing`);
    assert.ok(worker.includes(`'./${asset}'`), `${asset} is not precached`);
    assert.ok(list.includes(asset), `${asset} is not in docs/sprite-list.md`);
  }
});
