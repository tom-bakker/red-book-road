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

const legs = Object.values(JOURNEYS).flatMap(journey => Object.values(journey.legMeta));
const scenes = legs.map(leg => leg.scene).filter(Boolean);
const sprites = [...new Set(scenes.flatMap(s => [s.player, s.enemy]))];
const assets = [
  ...new Set(scenes.map(s => `assets/backdrops/${s.backdrop}.jpg`)),
  ...sprites.map(name => `assets/sprites/${name}.webp`)
];

test('every leg of every journey has a battle scene', () => {
  for (const leg of legs){
    assert.ok(leg.scene && leg.scene.backdrop && leg.scene.player && leg.scene.enemy, `${leg.shortName} has no scene`);
  }
});

test('every backdrop and sprite a scene names exists and is precached', () => {
  const worker = read('service-worker.js');
  for (const asset of assets){
    assert.ok(exists(asset), `${asset} is missing`);
    assert.ok(worker.includes(`'./${asset}'`), `${asset} is not precached`);
  }
});

test('every sprite has a sizing rule in a stylesheet the page loads', () => {
  const css = read('css/styles.css') + read('css/sprites.css');
  for (const name of sprites){
    assert.match(css, new RegExp(`\\.sprite-${name}\\s*[,{]`), `no .sprite-${name} rule`);
  }
  assert.ok(read('index.html').includes('href="css/sprites.css"'));
});

test('the sprite list documents every asset a scene uses', () => {
  const list = read('docs/sprite-list.md');
  for (const asset of assets) assert.ok(list.includes(asset), `${asset} is not in docs/sprite-list.md`);
});
