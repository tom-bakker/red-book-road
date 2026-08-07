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

function spiderLegs(){
  const cx=50, cy=52, r1=20, r2=42;
  const angles=[-70,-40,-12,12,40,70,110,150]; // 8 legs, front/back splayed
  let s='';
  for(const a of angles){
    const rad = a*Math.PI/180;
    const x1 = cx + r1*Math.sin(rad), y1 = cy - r1*Math.cos(rad)*0.6 + 6;
    const x2 = cx + r2*Math.sin(rad), y2 = cy - r2*Math.cos(rad)*0.5 + 10;
    s += line(x1.toFixed(1), y1.toFixed(1), x2.toFixed(1), y2.toFixed(1));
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

    <symbol id="emblem-willow" viewBox="0 0 100 100">
      <g ${strokeAttrs}>
        ${line(50,92,50,55,'stroke-width="8"')}
        <path d="M50 55 C18 55 12 24 34 13 C44 3 56 3 66 13 C88 24 82 55 50 55 Z"/>
        <path d="M40 46 Q50 40 60 46"/>
      </g>
      <circle cx="40" cy="34" r="3.4" fill="currentColor"/>
      <circle cx="60" cy="34" r="3.4" fill="currentColor"/>
    </symbol>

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

    <symbol id="emblem-mumak" viewBox="0 0 100 100">
      <g ${strokeAttrs}>
        <path d="M18 72 C18 38 34 16 50 16 C66 16 82 38 82 72"/>
        <path d="M30 72 C18 88 6 82 12 64"/>
        <path d="M70 72 C82 88 94 82 88 64"/>
      </g>
      <circle cx="39" cy="44" r="3.4" fill="currentColor"/>
      <circle cx="61" cy="44" r="3.4" fill="currentColor"/>
    </symbol>

    <symbol id="emblem-siege" viewBox="0 0 100 100">
      <g ${strokeAttrs} stroke-width="5">
        <rect x="27" y="40" width="46" height="50"/>
        <rect x="27" y="26" width="11" height="14"/>
        <rect x="44.5" y="26" width="11" height="14"/>
        <rect x="62" y="26" width="11" height="14"/>
        <path d="M78 34 C86 28 86 18 80 10 C84 22 76 24 78 34 Z" fill="currentColor" stroke="none"/>
      </g>
    </symbol>

    <symbol id="emblem-shelob" viewBox="0 0 100 100">
      <g ${strokeAttrs} stroke-width="5">
        ${spiderLegs()}
        <circle cx="50" cy="52" r="17" ${strokeAttrs.includes('fill="none"') ? '' : ''} />
        <path d="M40 62 L36 72 M60 62 L64 72"/>
      </g>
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
  </defs>
  </svg>`;
}
window.LOTR_ICONS = { buildIconDefsSVG };
})();
