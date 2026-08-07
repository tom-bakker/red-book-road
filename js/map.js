// ============================================================================
// map.js — The original hand-inked route map: waypoint layout, decorative
// mountains/forests/river, and the SVG builder used by the transition
// screen. Depends on data.js (LEG_META) being loaded first.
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
function treeCluster(cx, cy, n){
  let s = '';
  for(let i=0;i<n;i++){
    const ang = (i / n) * Math.PI * 2;
    const rx = cx + Math.cos(ang) * (10 + (i%3)*4);
    const ry = cy + Math.sin(ang) * (7 + (i%2)*4);
    s += `<circle cx="${rx.toFixed(1)}" cy="${ry.toFixed(1)}" r="4" fill="rgba(86,122,77,.6)" stroke="none"/>`;
  }
  return s;
}

function buildMapSVG({ upToIndex, previousMapPoint, markerX, markerY, showMarker }){
  const w = 960, h = 560;
  const river = `M400 40 C 380 140, 460 220, 430 300 C 410 380, 470 460, 520 540`;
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
    <path d="${river}" fill="none" stroke="rgba(90,120,170,.35)" stroke-width="4"/>
    ${mountains(430,235,150,4)}
    ${mountains(560,430,260,6)}
    ${mountains(830,300,120,4)}
    ${treeCluster(90,190,7)}
    ${treeCluster(560,300,9)}
    ${treeCluster(660,370,6)}
    ${routeSegs}
    ${waypointDots}
    ${marker}
  </svg>`;
}
window.LOTR_MAP = { WAYPOINTS, buildMapSVG };
})();
