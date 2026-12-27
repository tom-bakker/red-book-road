// ============================================================================
// illustrated-map.js — The painted Middle-earth map, with the road the player
// has walked drawn over it as a pixel-art trail that extends as they travel.
//
// Which journeys use it is content, not code: see `illustratedMap` on a
// journey in data.js. On those journeys each leg's `mapPoint` and `mapRoad`
// (the bends between the previous leg's stop and this one) are in the
// painting's own pixel coordinates, so roads can follow the painted ones.
// Journeys without it keep the hand-inked map in map.js.
// ============================================================================
'use strict';

(function(){
'use strict';
const MAP_WIDTH = 1344, MAP_HEIGHT = 756;

const PIXEL = 2;           // the trail snaps to this grid to match the painting's pixels
const TRAIL_WIDTH = 4;
const TRAIL_EDGE = 2;      // dark outline on each side, like the painted labels
const AHEAD_SPACING = 12;  // gap between the dots marking road not yet walked
const SAMPLES_PER_BEND = 24;

// Small screens show only the current leg, so the painted labels stay readable.
const SMALL_SCREEN = '(max-width:560px)'; // same breakpoint as styles.css
const CLOSE_UP = { width: 400, height: 300 };

const TRAVELER_HEIGHT = 72;
const CLOSE_UP_TRAVELER_SCALE = 0.7;
const LABEL_ROOM = 106; // painted names can run this far right of a stop
const SPRITE_FRAME = { width: 595, height: 368, count: 7 };
const STEP_LENGTH = 9;     // map pixels per footstep
const STEP_HEIGHT = 3;
const FACING_REACH = 8;    // how far around the traveler to look for the road's direction

const MS_PER_MAP_PIXEL = 8;
const MIN_TRAVEL_MS = 1600, MAX_TRAVEL_MS = 4000;

const snap = value => Math.round(value / PIXEL) * PIXEL;

function catmullRom(a, b, c, d, t){
  return 0.5 * (2*b + (c - a)*t + (2*a - 5*b + 4*c - d)*t*t + (3*b - a - 3*c + d)*t*t*t);
}

/**
 * Smooths a list of [x, y] bends into a curve through every one of them.
 * @returns {Array<{x:number, y:number, distance:number}>} samples, each with
 *   its distance along the road from the start
 */
function buildRoad(points){
  const road = [{ x: points[0][0], y: points[0][1], distance: 0 }];
  for (let i = 0; i < points.length - 1; i++){
    const b = points[i], c = points[i + 1];
    const a = points[i - 1] || b, d = points[i + 2] || c;
    for (let s = 1; s <= SAMPLES_PER_BEND; s++){
      const t = s / SAMPLES_PER_BEND;
      const x = catmullRom(a[0], b[0], c[0], d[0], t);
      const y = catmullRom(a[1], b[1], c[1], d[1], t);
      const last = road[road.length - 1];
      road.push({ x, y, distance: last.distance + Math.hypot(x - last.x, y - last.y) });
    }
  }
  return road;
}

const roadLength = road => road[road.length - 1].distance;

function pointAt(road, distance){
  return road.find(p => p.distance >= distance) || road[road.length - 1];
}

/** SVG path data: one grid-aligned square of `size` centred on each point. */
function squares(points, size){
  let path = '', previous = '';
  for (const p of points){
    const square = `M${snap(p.x) - size/2} ${snap(p.y) - size/2}h${size}v${size}h${-size}z`;
    if (square !== previous) path += square;
    previous = square;
  }
  return path;
}

function dotsAhead(road, distance){
  const dots = [];
  for (let d = distance + AHEAD_SPACING; d < roadLength(road); d += AHEAD_SPACING) dots.push(pointAt(road, d));
  return dots;
}

/** The road into each leg, starting at the previous leg's stop (none for the first). */
function roadsForLegs(legs){
  return legs.map((leg, i) => {
    if (i === 0) return null;
    const from = legs[i - 1].mapPoint, to = leg.mapPoint;
    return buildRoad([[from.x, from.y], ...leg.mapRoad, [to.x, to.y]]);
  });
}

/**
 * The part of the map to show on a small screen: centred on the leg's road,
 * with headroom for the travelers and room for the last stop's name, never past the painting's edges.
 */
function closeUpOn(points){
  const stop = points[points.length - 1];
  const xs = [...points.map(p => p.x), stop.x + LABEL_ROOM], ys = points.map(p => p.y);
  const centreX = (Math.min(...xs) + Math.max(...xs)) / 2;
  const centreY = (Math.min(...ys) - TRAVELER_HEIGHT * CLOSE_UP_TRAVELER_SCALE + Math.max(...ys)) / 2;
  const { width, height } = CLOSE_UP;
  const clamp = (value, max) => Math.round(Math.min(max, Math.max(0, value)));
  return { x: clamp(centreX - width/2, MAP_WIDTH - width), y: clamp(centreY - height/2, MAP_HEIGHT - height), width, height };
}

/** Calls onChange(isSmall) now, and again on resize or rotation while `svg` is on the page. */
function watchSmallScreen(svg, onChange){
  const query = window.matchMedia && window.matchMedia(SMALL_SCREEN);
  onChange(Boolean(query && query.matches));
  if (!query) return;
  query.addEventListener('change', function update(){
    if (svg.isConnected) onChange(query.matches);
    else query.removeEventListener('change', update);
  });
}

function trailMarkup(name){
  return `<path class="trail-edge" data-edge="${name}"/><path class="trail" data-trail="${name}"/>`;
}

function travelerMarkup(sprite){
  const { width, height, count } = SPRITE_FRAME;
  const w = TRAVELER_HEIGHT * width / height;
  return `
    <g class="map-traveler"><g data-size>
      <svg x="${-w/2}" y="${-TRAVELER_HEIGHT}" width="${w}" height="${TRAVELER_HEIGHT}" viewBox="0 0 ${width} ${height}">
        <image href="assets/sprites/${sprite}.webp" width="${width * count}" height="${height}"/>
      </svg>
    </g></g>`;
}

/**
 * Draws the map into `container` for the leg being entered.
 * @returns {{travelMs:number, paint:function(number):void}} paint(progress)
 *   moves the travelers along the leg's road, 0 = setting out, 1 = arrived
 */
function mountIllustratedMap(container, { illustratedMap, legs, legIndex }){
  const roads = roadsForLegs(legs);
  const road = roads[legIndex];
  const stop = legs[legIndex].mapPoint;

  container.innerHTML = `
    <svg viewBox="0 0 ${MAP_WIDTH} ${MAP_HEIGHT}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Map of Middle-earth showing the road to ${legs[legIndex].shortName.replace('&', '&amp;')}">
      <image href="assets/maps/${illustratedMap.image}.webp" width="${MAP_WIDTH}" height="${MAP_HEIGHT}"/>
      <g shape-rendering="crispEdges">${trailMarkup('ahead')}${trailMarkup('walked')}</g>
      ${travelerMarkup(illustratedMap.traveler)}
    </svg>`;

  const traveler = container.querySelector('.map-traveler');
  function drawTrail(name, points){
    container.querySelector(`[data-edge="${name}"]`).setAttribute('d', squares(points, TRAIL_WIDTH + 2*TRAIL_EDGE));
    container.querySelector(`[data-trail="${name}"]`).setAttribute('d', squares(points, TRAIL_WIDTH));
  }
  function placeTraveler(x, y, facing){
    traveler.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${facing} 1)`);
  }

  const closeUp = closeUpOn(road || [stop]);
  const svg = container.querySelector('svg');
  watchSmallScreen(svg, isSmall => {
    const view = isSmall ? closeUp : { x: 0, y: 0, width: MAP_WIDTH, height: MAP_HEIGHT };
    svg.setAttribute('viewBox', [view.x, view.y, view.width, view.height].join(' '));
    traveler.querySelector('[data-size]').setAttribute('transform', `scale(${isSmall ? CLOSE_UP_TRAVELER_SCALE : 1})`);
  });

  const earlierRoads = roads.slice(1, legIndex).flat();
  drawTrail('walked', earlierRoads);
  placeTraveler(stop.x, stop.y, 1);
  if (!road) return { travelMs: 0, paint(){} };

  function paint(progress){
    const distance = roadLength(road) * progress;
    drawTrail('walked', earlierRoads.concat(road.filter(p => p.distance <= distance)));
    drawTrail('ahead', dotsAhead(road, distance));

    const here = pointAt(road, distance);
    const headingWest = pointAt(road, distance + FACING_REACH).x < pointAt(road, distance - FACING_REACH).x;
    const hop = progress < 1 ? Math.abs(Math.sin(distance / STEP_LENGTH * Math.PI)) * STEP_HEIGHT : 0;
    placeTraveler(here.x, here.y - hop, headingWest ? -1 : 1);
  }
  const travelMs = Math.min(MAX_TRAVEL_MS, Math.max(MIN_TRAVEL_MS, roadLength(road) * MS_PER_MAP_PIXEL));
  return { travelMs, paint };
}

window.LOTR_ILLUSTRATED_MAP = { mountIllustratedMap, buildRoad, closeUpOn, MAP_WIDTH, MAP_HEIGHT };
})();
