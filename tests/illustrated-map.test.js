'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { JSDOM } = (() => { try { return require('jsdom'); } catch { return {}; } })();

global.window = {};
require('../js/data.js');
require('../js/illustrated-map.js');
const { buildRoad, closeUpOn, TRAVELERS, mountIllustratedMap, MAP_WIDTH, MAP_HEIGHT } = window.LOTR_ILLUSTRATED_MAP;
const { JOURNEYS } = window.LOTR_DATA;

test('buildRoad passes through every bend, with distance always increasing', () => {
  const bends = [[0, 0], [40, 10], [60, 50], [20, 80]];
  const road = buildRoad(bends);
  for (const [x, y] of bends){
    assert.ok(road.some(p => Math.hypot(p.x - x, p.y - y) < 1e-6), `road misses ${x},${y}`);
  }
  for (let i = 1; i < road.length; i++) assert.ok(road[i].distance > road[i - 1].distance);
});

test('every leg on an illustrated map has a road that stays on the map', () => {
  for (const journey of Object.values(JOURNEYS)){
    const legs = Object.values(journey.legMeta);
    legs.slice(1).forEach((leg, i) => {
      assert.ok(leg.mapRoad.length > 0, `${leg.shortName} has no mapRoad`);
      const from = legs[i].mapPoint;
      const road = buildRoad([[from.x, from.y], ...leg.mapRoad, [leg.mapPoint.x, leg.mapPoint.y]]);
      for (const p of road){
        assert.ok(p.x >= 0 && p.x <= MAP_WIDTH && p.y >= 0 && p.y <= MAP_HEIGHT, `${leg.shortName} leaves the map`);
      }
    });
  }
});

test('the small-screen close-up fits each whole leg without leaving the map', () => {
  for (const journey of Object.values(JOURNEYS)){
    const legs = Object.values(journey.legMeta);
    legs.forEach((leg, i) => {
      const from = i ? [legs[i - 1].mapPoint] : [];
      const road = buildRoad([...from.map(p => [p.x, p.y]), ...(leg.mapRoad || []), [leg.mapPoint.x, leg.mapPoint.y]]);
      const view = closeUpOn(road);
      assert.ok(view.x >= 0 && view.y >= 0 && view.x + view.width <= MAP_WIDTH && view.y + view.height <= MAP_HEIGHT);
      for (const p of road){
        assert.ok(p.x > view.x && p.x < view.x + view.width && p.y > view.y && p.y < view.y + view.height, `${leg.shortName} is cut off`);
      }
    });
  }
});

test('every leg has a walker the map knows how to draw', () => {
  for (const journey of Object.values(JOURNEYS)){
    for (const leg of Object.values(journey.legMeta)) assert.ok(TRAVELERS[leg.scene.player], leg.shortName);
  }
});

test('painting progress extends the walked trail and delivers the travelers', { skip: !JSDOM && 'jsdom not installed' }, () => {
  const container = new JSDOM('<div></div>').window.document.querySelector('div');
  const legs = Object.values(JOURNEYS.FrodoSam.legMeta);
  const map = mountIllustratedMap(container, { legs, legIndex: 1 });
  const walked = () => container.querySelector('[data-trail="walked"]').getAttribute('d').length;
  const ahead = () => container.querySelector('[data-trail="ahead"]').getAttribute('d').length;

  map.paint(0);
  const walkedAtStart = walked();
  assert.ok(ahead() > 0);
  map.paint(0.5);
  const walkedHalfway = walked();
  map.paint(1);
  assert.ok(walkedAtStart < walkedHalfway && walkedHalfway < walked());
  assert.equal(ahead(), 0);
  const { x, y } = legs[1].mapPoint;
  assert.match(container.querySelector('.map-traveler').getAttribute('transform'), new RegExp(`^translate\\(${x}\\.0 ${y}\\.0\\)`));
});
