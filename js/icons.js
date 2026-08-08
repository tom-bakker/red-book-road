// ============================================================================
// icons.js — All inline SVG icon/emblem construction: the wax-seal enemy
// medallions, the two character portraits, and the shared heart-shape /
// half-fill gradients. Pure string-building, no DOM writes here; app.js
// decides when to inject the result into the page.
// ============================================================================
'use strict';

(function(){
'use strict';
function line(x1,y1,x2,y2,extra){ return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${extra||''}/>`; }

function ringOfDots(cx, cy, r, n, dotR){
  // n small filled dots evenly spaced on a circle of radius r — used for
  // "the Nine" emblem, a ring of wraiths encircling the One Ring.
  let s = '';
  for(let i=0;i<n;i++){
    const ang = (i/n)*Math.PI*2 - Math.PI/2;
    const x = cx + r*Math.cos(ang), y = cy + r*Math.sin(ang);
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${dotR}" fill="currentColor" stroke="none"/>`;
  }
  return s;
}
function radialTicks(cx, cy, rInner, rOuter, n){
  // n short radiating lines between two radii — used as a flame corona.
  let s = '';
  for(let i=0;i<n;i++){
    const ang = (i/n)*Math.PI*2;
    const x1 = (cx + rInner*Math.cos(ang)).toFixed(1), y1 = (cy + rInner*Math.sin(ang)).toFixed(1);
    const x2 = (cx + rOuter*Math.cos(ang)).toFixed(1), y2 = (cy + rOuter*Math.sin(ang)).toFixed(1);
    s += line(x1, y1, x2, y2, 'stroke-width="3"');
  }
  return s;
}
function handFingers(){
  const base = {x:50,y:92};
  const tips = [[26,46],[38,22],[50,15],[62,22],[74,46]];
  let s='';
  for(const [tx,ty] of tips){ s += line(base.x, base.y, tx, ty); }
  return s;
}
function axePair(cx,cy,size,rot){
  // one crossed-axe motif centered at cx,cy
  return `<g transform="translate(${cx} ${cy}) rotate(${rot})">
    ${line(-size,-size,size,size)}
    ${line(size,-size,-size,size)}
    <path d="M${-size-6} ${-size-6} L${-size+9} ${-size-6} L${-size-6} ${-size+9} Z" fill="currentColor" stroke="none"/>
    <path d="M${size+6} ${-size-6} L${size-9} ${-size-6} L${size+6} ${-size+9} Z" fill="currentColor" stroke="none"/>
    <path d="M${-size-6} ${size+6} L${-size+9} ${size+6} L${-size-6} ${size-9} Z" fill="currentColor" stroke="none"/>
    <path d="M${size+6} ${size+6} L${size-9} ${size+6} L${size+6} ${size-9} Z" fill="currentColor" stroke="none"/>
  </g>`;
}

function buildIconDefsSVG(){
  const strokeAttrs = 'fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"';
  return `
  <svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <path id="heart-path" d="M50 88 C10 60 -6 34 14 16 C28 3 46 8 50 24 C54 8 72 3 86 16 C106 34 90 60 50 88 Z"/>
    <linearGradient id="half-ember" x1="0" x2="1" y1="0" y2="0">
      <stop offset="50%" stop-color="#8c3226"/><stop offset="50%" stop-color="transparent"/>
    </linearGradient>
    <linearGradient id="half-gold" x1="0" x2="1" y1="0" y2="0">
      <stop offset="50%" stop-color="#a97a2f"/><stop offset="50%" stop-color="transparent"/>
    </linearGradient>

    <symbol id="emblem-witchking" viewBox="0 0 100 100">
      <g ${strokeAttrs}>
        <path d="M22 34 L34 12 L44 28 L50 8 L56 28 L66 12 L78 34"/>
        ${line(22,34,78,34)}
        ${line(50,40,50,90,'stroke-width="9"')}
      </g>
    </symbol>

    <symbol id="emblem-nazgul" viewBox="0 0 100 100">
      <g ${strokeAttrs}>
        <path d="M50 8 C22 8 16 55 26 92 L74 92 C84 55 78 8 50 8 Z"/>
        ${line(30,38,70,38)}
      </g>
    </symbol>

    <symbol id="emblem-ninewraiths" viewBox="0 0 100 100">
      <g ${strokeAttrs}>
        <circle cx="50" cy="50" r="16"/>
      </g>
      ${ringOfDots(50,50,36,9,3.4)}
    </symbol>

    <symbol id="emblem-balrog" viewBox="0 0 100 100">
      <g ${strokeAttrs}>
        <path d="M50 92 C28 70 28 48 45 18 C41 46 58 46 53 18 C70 48 72 70 50 92 Z"/>
        <path d="M35 26 Q28 10 17 7"/>
        <path d="M65 26 Q72 10 83 7"/>
      </g>
    </symbol>

    <symbol id="emblem-uruk" viewBox="0 0 100 100">
      <g ${strokeAttrs} stroke-width="7">
        ${axePair(50,50,26,0)}
      </g>
    </symbol>

    <symbol id="emblem-hand" viewBox="0 0 100 100">
      <g ${strokeAttrs}>
        ${handFingers()}
        <path d="M26 46 Q50 66 74 46"/>
      </g>
    </symbol>

    <symbol id="emblem-gollum" viewBox="0 0 100 100">
      <g ${strokeAttrs}>
        <ellipse cx="33" cy="36" rx="11" ry="7.5"/>
        <ellipse cx="67" cy="36" rx="11" ry="7.5"/>
        <circle cx="50" cy="70" r="14"/>
        <path d="M39 64 Q33 76 41 87"/>
        <path d="M61 64 Q67 76 59 87"/>
      </g>
      <circle cx="33" cy="36" r="3" fill="currentColor"/>
      <circle cx="67" cy="36" r="3" fill="currentColor"/>
    </symbol>

    <symbol id="emblem-eye" viewBox="0 0 100 100">
      ${radialTicks(50,50,40,48,10)}
      <g ${strokeAttrs}>
        <path d="M6 50 Q50 12 94 50 Q50 88 6 50 Z"/>
        ${line(50,32,50,68,'stroke-width="10"')}
      </g>
    </symbol>

    <symbol id="emblem-wormtongue" viewBox="0 0 100 100">
      <g ${strokeAttrs}>
        <path d="M22 30 Q40 20 50 34 Q60 48 40 54 Q20 60 32 74 Q42 85 60 78"/>
      </g>
      <path d="M58 76 L70 72 L64 84 Z" fill="currentColor"/>
      <circle cx="24" cy="28" r="3.2" fill="currentColor"/>
    </symbol>

    <symbol id="emblem-deadking" viewBox="0 0 100 100">
      <g ${strokeAttrs}>
        <path d="M30 55 Q30 35 50 35 Q70 35 70 55 Q70 68 62 72 L62 82 L38 82 L38 72 Q30 68 30 55 Z"/>
        <path d="M40 82 L40 90 M60 82 L60 90"/>
      </g>
      <circle cx="41" cy="52" r="4" fill="currentColor"/>
      <circle cx="59" cy="52" r="4" fill="currentColor"/>
      <path d="M20 34 L30 20 L38 34 L50 18 L62 34 L70 20 L80 34" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>
    </symbol>

    <symbol id="emblem-corsairs" viewBox="0 0 100 100">
      <g ${strokeAttrs}>
        <path d="M16 68 Q50 82 84 68 L76 80 Q50 90 24 80 Z"/>
        <line x1="50" y1="68" x2="50" y2="18"/>
        <path d="M50 22 L78 40 L50 46 Z"/>
      </g>
      <circle cx="50" cy="32" r="5" fill="currentColor"/>
      <path d="M44 34 L56 34 M46 38 L54 38" stroke="currentColor" stroke-width="2.4"/>
    </symbol>

    <symbol id="emblem-mouthofsauron" viewBox="0 0 100 100">
      <g ${strokeAttrs}>
        <path d="M28 20 Q50 8 72 20 L76 55 Q50 72 24 55 Z"/>
      </g>
      <path d="M30 58 Q50 78 70 58 Q50 66 30 58 Z" fill="currentColor"/>
      <path d="M34 58 L38 66 M42 61 L44 69 M50 62 L50 70 M58 61 L56 69 M66 58 L62 66" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
    </symbol>

    <symbol id="portrait-frodo" viewBox="0 0 100 100">
      <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
        <path d="M36 60 Q50 55 64 60 L71 93 L29 93 Z" stroke-width="5"/>
        <ellipse cx="50" cy="40" rx="18" ry="21" stroke-width="4"/>
        <path d="M40 41 Q43 38.5 46 41" stroke-width="2.6"/>
        <path d="M54 41 Q57 38.5 60 41" stroke-width="2.6"/>
        <path d="M49 44 L48 49" stroke-width="2.2"/>
        <path d="M45 55 Q50 58.5 55 55" stroke-width="2.4"/>
      </g>
      <path d="M31 40 Q25.5 38 27 45 Q30.5 47.5 33.5 44 Z" fill="currentColor"/>
      <path d="M69 40 Q74.5 38 73 45 Q69.5 47.5 66.5 44 Z" fill="currentColor"/>
      <path d="M31 30 Q35 17 50 17 Q65 17 69 30 Q59 23.5 50 24.5 Q41 23.5 31 30 Z" fill="currentColor"/>
      <path d="M50 62 Q54.5 65.5 50 70 Q45.5 65.5 50 62 Z" fill="currentColor"/>
    </symbol>

    <symbol id="portrait-sam" viewBox="0 0 100 100">
      <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
        <path d="M34 60 Q50 55 66 60 L73 93 L27 93 Z" stroke-width="5"/>
        <path d="M33 64 L64 89" stroke-width="2.6" opacity=".55"/>
        <ellipse cx="50" cy="41" rx="19.5" ry="20" stroke-width="4"/>
        <path d="M43 54 Q50 60 57 54" stroke-width="2.6"/>
        <path d="M45 68 L43 79" stroke-width="3"/>
        <path d="M55 68 L57 79" stroke-width="3"/>
      </g>
      <circle cx="43" cy="41" r="2.5" fill="currentColor"/>
      <circle cx="57" cy="41" r="2.5" fill="currentColor"/>
      <path d="M29 41 Q23 39 24.5 46 Q28 48.5 31.5 45 Z" fill="currentColor"/>
      <path d="M71 41 Q77 39 75.5 46 Q72 48.5 68.5 45 Z" fill="currentColor"/>
      <path d="M27 33 Q30 20 37 25 Q41 16 50 23 Q59 16 63 25 Q70 20 73 33 Q61 26 50 27.5 Q39 26 27 33 Z" fill="currentColor"/>
      <path d="M39 60 L61 60 L50 71 Z" fill="currentColor"/>
    </symbol>

    <symbol id="portrait-merry" viewBox="0 0 100 100">
      <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
        <path d="M35 60 Q50 55 65 60 L72 93 L28 93 Z" stroke-width="5"/>
        <ellipse cx="50" cy="40" rx="18" ry="21" stroke-width="4"/>
        <path d="M41 41 Q44 38.5 47 41" stroke-width="2.4"/>
        <path d="M53 41 Q56 38.5 59 41" stroke-width="2.4"/>
        <path d="M46 55 Q50 58 54 55" stroke-width="2.2"/>
        <path d="M40 68 Q50 80 46 90" stroke-width="3.4"/>
      </g>
      <path d="M32 40 Q26 38 27.5 45 Q31 47.5 34 44 Z" fill="currentColor"/>
      <path d="M68 40 Q74 38 72.5 45 Q69 47.5 66 44 Z" fill="currentColor"/>
      <path d="M32 30 Q38 18 50 18 Q62 18 68 30 Q58 24 50 25 Q42 24 32 30 Z" fill="currentColor"/>
    </symbol>

    <symbol id="portrait-pippin" viewBox="0 0 100 100">
      <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
        <path d="M36 60 Q50 55 64 60 L70 93 L30 93 Z" stroke-width="5"/>
        <ellipse cx="50" cy="39" rx="17.5" ry="20.5" stroke-width="4"/>
        <path d="M41 40 Q44 37.5 47 40" stroke-width="2.4"/>
        <path d="M53 40 Q56 37.5 59 40" stroke-width="2.4"/>
        <path d="M46 54 Q50 57 54 54" stroke-width="2.2"/>
      </g>
      <path d="M32.5 39 Q26.5 37 28 44 Q31.5 46.5 34.5 43 Z" fill="currentColor"/>
      <path d="M67.5 39 Q73.5 37 72 44 Q68.5 46.5 65.5 43 Z" fill="currentColor"/>
      <path d="M33 29 Q38 17 50 17 Q62 17 67 29 Q57 23 50 24 Q43 23 33 29 Z" fill="currentColor"/>
      <circle cx="50" cy="72" r="7" fill="none" stroke="currentColor" stroke-width="3"/>
      <path d="M50 65 L50 79 M43 72 L57 72" stroke="currentColor" stroke-width="2.2"/>
    </symbol>

    <symbol id="portrait-aragorn" viewBox="0 0 100 100">
      <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
        <path d="M33 62 Q50 56 67 62 L75 93 L25 93 Z" stroke-width="5"/>
        <ellipse cx="50" cy="41" rx="18.5" ry="22" stroke-width="4"/>
        <path d="M40 42 Q43 39.5 46 42" stroke-width="2.4"/>
        <path d="M54 42 Q57 39.5 60 42" stroke-width="2.4"/>
        <path d="M45 57 Q50 60 55 57" stroke-width="2.4"/>
        <path d="M36 52 Q40 56 38 60 M64 52 Q60 56 62 60" stroke-width="1.8" opacity=".6"/>
      </g>
      <path d="M31 41 Q25 39 26.5 46 Q30 48.5 33 45 Z" fill="currentColor"/>
      <path d="M69 41 Q75 39 73.5 46 Q70 48.5 67 45 Z" fill="currentColor"/>
      <path d="M30 32 Q34 19 50 19 Q66 19 70 32 Q59 25 50 26 Q41 25 30 32 Z" fill="currentColor"/>
      <path d="M50 68 L44 76 L50 74 L56 76 Z" fill="currentColor"/>
    </symbol>

    <symbol id="portrait-legolas" viewBox="0 0 100 100">
      <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
        <path d="M35 60 Q50 55 65 60 L72 93 L28 93 Z" stroke-width="5"/>
        <ellipse cx="50" cy="40" rx="17" ry="21" stroke-width="4"/>
        <path d="M41 41 Q44 38.5 47 41" stroke-width="2.4"/>
        <path d="M53 41 Q56 38.5 59 41" stroke-width="2.4"/>
        <path d="M46 55 Q50 57.5 54 55" stroke-width="2.2"/>
      </g>
      <path d="M33 38 L23 30 L30 43 Z" fill="currentColor"/>
      <path d="M67 38 L77 30 L70 43 Z" fill="currentColor"/>
      <path d="M33 26 Q38 16 50 16 Q62 16 67 26 L67 33 Q58 22 50 22 Q42 22 33 33 Z" fill="currentColor"/>
    </symbol>

    <symbol id="portrait-gimli" viewBox="0 0 100 100">
      <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
        <path d="M32 66 Q50 60 68 66 L76 93 L24 93 Z" stroke-width="5"/>
        <ellipse cx="50" cy="42" rx="18" ry="19" stroke-width="4"/>
        <path d="M40 40 Q43 37.5 46 40" stroke-width="2.4"/>
        <path d="M54 40 Q57 37.5 60 40" stroke-width="2.4"/>
      </g>
      <path d="M28 46 Q26 70 38 88 Q50 96 62 88 Q74 70 72 46 Q64 62 50 60 Q36 62 28 46 Z" fill="currentColor"/>
      <path d="M30 34 Q34 20 50 19 Q66 20 70 34 L70 40 Q60 26 50 26 Q40 26 30 40 Z" fill="currentColor" opacity=".9"/>
      <path d="M40 20 L44 12 M50 18 L50 10 M60 20 L56 12" stroke="currentColor" stroke-width="3" opacity=".85"/>
    </symbol>

    <symbol id="portrait-gandalf" viewBox="0 0 100 100">
      <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
        <path d="M30 66 Q50 60 70 66 L78 93 L22 93 Z" stroke-width="5"/>
        <ellipse cx="50" cy="44" rx="16" ry="17" stroke-width="4"/>
        <path d="M40 41 Q43 38.5 46 41" stroke-width="2.4"/>
        <path d="M54 41 Q57 38.5 60 41" stroke-width="2.4"/>
        <path d="M35 35 Q40 31 45 34 M55 34 Q60 31 65 35" stroke-width="2.6"/>
      </g>
      <path d="M26 50 Q24 74 36 92 Q50 100 64 92 Q76 74 74 50 Q64 68 50 66 Q36 68 26 50 Z" fill="currentColor"/>
      <path d="M50 10 L26 46 Q50 36 74 46 Z" fill="currentColor"/>
      <path d="M50 10 Q46 22 50 30" stroke="currentColor" stroke-width="2" fill="none" opacity=".5"/>
    </symbol>

    <symbol id="portrait-frodosam" viewBox="0 0 100 100">
      <use href="#portrait-sam" transform="translate(36 18) scale(0.58)"/>
      <use href="#portrait-frodo" transform="translate(2 22) scale(0.6)"/>
    </symbol>

    <symbol id="portrait-merrypippin" viewBox="0 0 100 100">
      <use href="#portrait-pippin" transform="translate(36 18) scale(0.58)"/>
      <use href="#portrait-merry" transform="translate(2 22) scale(0.6)"/>
    </symbol>

    <symbol id="portrait-threehunters" viewBox="0 0 100 100">
      <use href="#portrait-legolas" transform="translate(0 26) scale(0.48)"/>
      <use href="#portrait-gimli" transform="translate(52 26) scale(0.48)"/>
      <use href="#portrait-aragorn" transform="translate(22 6) scale(0.56)"/>
    </symbol>
  </defs>
  </svg>`;
}
window.LOTR_ICONS = { buildIconDefsSVG };
})();
