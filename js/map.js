// ============================================================================
// map.js — The original hand-inked route map: waypoint layout, decorative
// terrain (coastline, mountain ranges, forests, the Anduin, a compass rose),
// and the SVG builder used by the transition screen. Depends on data.js
// (LEG_META) being loaded first.
//
// Route shape: this traces Frodo & Sam's own road from the Shire to Mount
// Doom (not the composite route of the whole Fellowship) — Rivendell, south
// along the Misty Mountains to Moria, Lothlórien, and down to Amon Hen where
// the Fellowship breaks. From there the waypoints deliberately bow west into
// Rohan before bending back east through the Dead Marshes/Ithilien toward
// Mordor: an intentional in-game detour (leg 6), not a claim that Frodo and
// Sam visited Edoras in the books. Because route segments are just drawn
// leg-to-leg in order (see routeSegs below), placing the Rohan waypoint off
// the direct Amon Hen -> Dead Marshes line is all that's needed to render it
// as a visible loop — no special-cased "detour" drawing logic required.
// ============================================================================
'use strict';

(function(){
'use strict';
const { LEG_META } = window.LOTR_DATA;

const LEG_ORDER = Object.keys(LEG_META); // insertion order matches RAW_QUESTIONS order
const WAYPOINTS = LEG_ORDER.map((name, i) => ({
  idx: i, name, short: LEG_META[name].shortName, x: LEG_META[name].mapPoint.x, y: LEG_META[name].mapPoint.y
}));

function zigzagPath(points){
  return points.map((p,i)=> (i===0?'M':'L') + p[0] + ' ' + p[1]).join(' ');
}
function mountains(cx, cy, w, count){
  let s = '';
  const step = w / count;
  const startX = cx - w/2;
  let pts = [[startX, cy+14]];
  for(let i=0;i<count;i++){
    pts.push([startX + step*(i+0.5), cy - (14 + (i%2)*10)]);
    pts.push([startX + step*(i+1), cy+14]);
  }
  s += `<path d="${zigzagPath(pts)}" fill="none" stroke="rgba(234,223,194,.55)" stroke-width="2.5" stroke-linejoin="round"/>`;
  return s;
}
function treeCluster(cx, cy, n, color){
  let s = '';
  const fill = color || 'rgba(86,122,77,.6)';
  for(let i=0;i<n;i++){
    const ang = (i / n) * Math.PI * 2;
    const rx = cx + Math.cos(ang) * (10 + (i%3)*4);
    const ry = cy + Math.sin(ang) * (7 + (i%2)*4);
    s += `<circle cx="${rx.toFixed(1)}" cy="${ry.toFixed(1)}" r="4" fill="${fill}" stroke="none"/>`;
  }
  return s;
}
function compassRose(cx, cy, r){
  return `
    <g stroke="rgba(234,223,194,.55)" stroke-width="1.4" fill="none">
      <circle cx="${cx}" cy="${cy}" r="${r}"/>
      <line x1="${cx}" y1="${cy-r}" x2="${cx}" y2="${cy+r}"/>
      <line x1="${cx-r}" y1="${cy}" x2="${cx+r}" y2="${cy}"/>
      <path d="M${cx} ${cy-r} L${cx-5} ${cy-r+13} L${cx} ${cy-r+8} L${cx+5} ${cy-r+13} Z" fill="rgba(234,223,194,.55)" stroke="none"/>
    </g>
    <text x="${cx}" y="${cy-r-7}" text-anchor="middle" class="map-compass-label">N</text>`;
}
function regionLabel(x, y, text, rot){
  return `<text x="${x}" y="${y}" text-anchor="middle" class="map-region-label" transform="rotate(${rot||0} ${x} ${y})">${text}</text>`;
}

function buildMapSVG({ upToIndex, previousMapPoint, markerX, markerY, showMarker }){
  const w = 960, h = 560;

  // The Sea of Belegaer, west of Eriador — a soft coastline near the Shire
  // rather than empty parchment, so the west edge of the map reads as a
  // shoreline instead of just running off the page.
  const coastCurve = `35 0 C 55 60 20 130 45 210 C 65 290 15 360 40 440 C 60 500 25 540 35 ${h}`;
  const seaFill = `M0 0 L ${coastCurve} L0 ${h} Z`;

  // The Anduin, the Great River — flows south from the feet of the Misty
  // Mountains past Lothlórien and Amon Hen, on toward Gondor and the sea.
  const river = `M415 170 C 398 230, 440 280, 460 340 C 480 390, 502 420, 496 470 C 492 500, 502 530, 508 ${h}`;

  let routeSegs = '';
  for(let i=0;i<WAYPOINTS.length-1;i++){
    const a = WAYPOINTS[i], b = WAYPOINTS[i+1];
    const done = i < upToIndex;
    routeSegs += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${done ? 'rgba(207,159,76,.85)' : 'rgba(234,223,194,.28)'}" stroke-width="2.5" stroke-dasharray="${done ? 'none' : '3 7'}"/>`;
  }
  let waypointDots = '';
  WAYPOINTS.forEach((p) => {
    const visited = p.idx <= upToIndex;
    const isCurrent = p.idx === upToIndex;
    waypointDots += `
      <circle cx="${p.x}" cy="${p.y}" r="${isCurrent ? 9 : 6}" fill="${isCurrent ? '#cf9f4c' : (visited ? '#8c3226' : '#3a332a')}" stroke="#17130f" stroke-width="2"/>
      <text x="${p.x}" y="${p.y - (isCurrent?18:14)}" text-anchor="middle" class="map-label ${visited ? '' : 'dim'}" font-size="${isCurrent?16:13}">${p.short.split(' & ')[0]}</text>`;
  });

  let marker = '';
  if(showMarker){
    marker = `
      <g transform="translate(${markerX.toFixed(1)} ${markerY.toFixed(1)})">
        <circle r="10" fill="rgba(207,159,76,.25)"/>
        <circle cx="-4" cy="0" r="3.2" fill="#eadfc2" stroke="#17130f" stroke-width="1.4"/>
        <circle cx="2" cy="-2" r="3.2" fill="#eadfc2" stroke="#17130f" stroke-width="1.4"/>
        <circle cx="1" cy="4" r="3.2" fill="#eadfc2" stroke="#17130f" stroke-width="1.4"/>
      </g>`;
  }

  return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Route map of the journey across Middle-earth">
    <path d="${seaFill}" fill="rgba(64,96,138,.22)" stroke="none"/>
    <path d="M${coastCurve}" fill="none" stroke="rgba(64,96,138,.5)" stroke-width="2.5"/>

    ${regionLabel(190, 55, 'ERIADOR')}
    ${regionLabel(560, 210, 'RHOVANION', 0)}
    ${regionLabel(300, 505, 'ROHAN')}
    ${regionLabel(600, 545, 'GONDOR')}
    ${regionLabel(840, 415, 'MORDOR')}

    <path d="${river}" fill="none" stroke="rgba(90,120,170,.4)" stroke-width="4"/>

    <!-- The Misty Mountains: Rivendell south past Moria to Rohan's border -->
    ${mountains(378, 172, 85, 3)}
    ${mountains(400, 250, 110, 4)}
    ${mountains(378, 340, 95, 3)}
    <!-- The White Mountains: Rohan's southern border, above Gondor -->
    ${mountains(430, 500, 240, 6)}
    ${mountains(700, 500, 170, 4)}
    <!-- The Ephel Dúath, walling Mordor's western border -->
    ${mountains(700, 440, 100, 3)}
    <!-- The Ash Mountains, Mordor's northern rampart -->
    ${mountains(770, 385, 150, 4)}

    ${treeCluster(65, 165, 7)}
    <!-- Fangorn, at Rohan's eastern eaves -->
    ${treeCluster(345, 400, 8)}
    <!-- Lothlórien's golden mallorn wood -->
    ${treeCluster(500, 330, 9, 'rgba(196,158,74,.55)')}
    <!-- Ithilien's woods, Mordor's doorstep -->
    ${treeCluster(650, 385, 6)}

    ${routeSegs}
    ${waypointDots}
    ${compassRose(895, 50, 20)}
    ${marker}
  </svg>`;
}
window.LOTR_MAP = { WAYPOINTS, buildMapSVG };
})();
