// ============================================================================
// icons.js — All pixel-art SVG construction: the hearts and the emblem symbols
// (enemy foes and character groups). Art is written as rows of characters, one
// per pixel, looked up in PALETTE ('.' is transparent). Pure string-building,
// no DOM writes here; app.js decides when to inject the result into the page.
// ============================================================================
'use strict';

(function(){
'use strict';

const PALETTE = {
  k: '#1b120b', // ink
  w: '#fff1c9', // cream
  t: '#a8935f', // tan
  b: '#54432e', // brown
  n: '#17130f', // night
  g: '#cf9f4c', // ring gold
  l: '#567a4d', // leaf
  d: '#24381f', // deep green
  h: '#a9cfa0', // ghost green
  s: '#cddbe4', // mithril
  a: '#2f5578', // Anduin blue
  f: '#8c3226', // wax red
  r: '#b34531', // bright red
  o: '#d9662b', // Doom fire
};

/** One <rect> per run of same-coloured pixels. */
function bitmapRects(rows, fillFor, dx = 0, dy = 0){
  let rects = '';
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length){
      const c = row[x];
      let end = x + 1;
      while (row[end] === c) end++;
      if (c !== '.') rects += `<rect x="${x + dx}" y="${y + dy}" width="${end - x}" height="1" style="fill:${fillFor(c)}"></rect>`;
      x = end;
    }
  });
  return rects;
}

/* ---------- Hearts ---------- */
const HEART = [
  '.kk...kk.',
  'krrk.krrk',
  'krwrkrrrk',
  'krrrrrrrk',
  'krrrrrrrk',
  '.krrrrrk.',
  '..krrrk..',
  '...krk...',
  '....k....',
];

/**
 * @param {'full'|'half'|'empty'} state
 * @param {'ember'|'gold'} hue  player hearts are ember, foe hearts gold
 */
function heartSVG(state, hue){
  const rows = HEART.map(row => [...row].map((c, x) => {
    const lost = state === 'empty' || (state === 'half' && x > 4);
    return lost && (c === 'r' || c === 'w') ? 'e' : c;
  }).join(''));
  const fills = {
    k: PALETTE.k,
    r: `var(--heart-${hue})`,
    w: hue === 'gold' ? PALETTE.w : '#f6b7a0',
    e: PALETTE.t,
  };
  const cls = state === 'empty' ? 'heart empty' : 'heart';
  return `<svg class="${cls}" viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true">${bitmapRects(rows, c => fills[c])}</svg>`;
}

/* ---------- Emblems ----------
   Keys are the icon ids used in data.js. At most 13x13; smaller art is
   centred. Foes sit on a night medal, so keep their fills light. */
const EMBLEM_SIZE = 13;
const EMBLEMS = {
  // Frodo & Sam: the Ring
  'portrait-frodosam': [
    '...kkkkk...',
    '..kgggggk..',
    '.kggkkkggk.',
    'kggk...kggk',
    'kgk.....kgk',
    'kgk.....kgk',
    'kggk...kggk',
    '.kggkkkggk.',
    '..kgggggk..',
    '...kkkkk...',
  ],
  // Merry & Pippin: a Lórien leaf
  'portrait-merrypippin': [
    '.......kkk',
    '.....kkllk',
    '....kllldk',
    '...klldllk',
    '..klldlllk',
    '..kldllllk',
    '.klddlllk.',
    '.kdlllkk..',
    '.dkkkk....',
    'd.........',
  ],
  // The Three Hunters: a sword
  'portrait-threehunters': [
    '........kkk',
    '.......kssk',
    '......kssk.',
    '.....kssk..',
    '.k..kssk...',
    '.kkkssk....',
    '..kgsk.....',
    '..kgkk.....',
    '.kbkkk.....',
    'kbk........',
  ],
  // Gandalf: a star
  'portrait-gandalf': [
    '.....k.....',
    '....kwk....',
    '....kwk....',
    '.kkkwwwkkk.',
    '..kwwwwwk..',
    '...kwwwk...',
    '..kwwkwwk..',
    '..kwk.kwk..',
    '..kk...kk..',
  ],
  // Sauron: the lidless Eye
  'emblem-eye': [
    '...kkkkk...',
    '.kkfffffkk.',
    'kffoookoffk',
    'kfoookooofk',
    'kffoookoffk',
    '.kkfffffkk.',
    '...kkkkk...',
  ],
  // Black Riders: an empty hood
  'emblem-nazgul': [
    '....kkkkk....',
    '...ktttttk...',
    '..ktttttttk..',
    '..kttnnnttk..',
    '.kttnnnnnttk.',
    '.kttnononttk.',
    '.kttnnnnnttk.',
    '.ktttnnntttk.',
    'kbtttbnbtttbk',
    'kbbttbbbttbbk',
    'kkkkkkkkkkkkk',
  ],
  // The Witch-king: spiked iron crown
  'emblem-witchking': [
    'k.....k.....k',
    'ks...ksk...sk',
    'ksk..ksk..ksk',
    'kssk.ksk.kssk',
    'ksssksssksssk',
    'ksssssssssssk',
    '.kssnnnnnssk.',
    '.ksnonnnonsk.',
    '.kssnnsnnssk.',
    '..kssnsnssk..',
    '...ksssssk...',
    '....kkkkk....',
  ],
  // The Nine: nine riders around the Ring
  'emblem-ninewraiths': [
    '......ss.....',
    '.ss...ss..ss.',
    '.ss.......ss.',
    '....ggggg....',
    'ss..g...g..ss',
    'ss..g...g..ss',
    '....g...g....',
    '....g...g....',
    'ss..ggggg..ss',
    'ss.........ss',
    '.............',
    '...ss...ss...',
    '...ss...ss...',
  ],
  // Durin's Bane: horned head of flame
  'emblem-balrog': [
    'k...........k',
    'ktk.......ktk',
    'ktk.......ktk',
    'kttk.....kttk',
    '.kttkkkkkttk.',
    '..kfrrrrrfk..',
    '.kfrwwrwwrfk.',
    '.kfrrrrrrrfk.',
    '.kfrkkkkkrfk.',
    '..kfowowofk..',
    '..kfooooofk..',
    '...kfffffk...',
    '....kkkkk....',
  ],
  // Uruk-hai: crossed axes
  'emblem-uruk': [
    '.kk.......kk.',
    'kssk.....kssk',
    'ksssk...ksssk',
    'ksstk...ktssk',
    '.kk.tk.kt.kk.',
    '.....ktk.....',
    '....kt.tk....',
    '...kt...tk...',
    '..kt.....tk..',
    '.kt.......tk.',
    '.kk.......kk.',
  ],
  // Saruman: the White Hand
  'emblem-hand': [
    '.....kwk.....',
    '..kwkkwkkwk..',
    '..kwkkwkkwk..',
    '..kwkkwkkwk..',
    '..kwwkwkwwk..',
    '..kwwwwwwwk..',
    'kwkkwwwwwwk..',
    'kwwkwwwwwwk..',
    '.kwwwwwwwwk..',
    '..kwwwwwwk...',
    '...kwwwwk....',
    '...kkkkkk....',
  ],
  // Gollum: those eyes
  'emblem-gollum': [
    '....kkkkk....',
    '..kktttttkk..',
    '.ktttttttttk.',
    '.ktttttttttk.',
    'kkwwwktkwwwkk',
    'kwwwwwkwwwwwk',
    'kwwaawkwaawwk',
    'kwwwwwkwwwwwk',
    '.kwwwktkwwwk.',
    '.ktttttttttk.',
    '..ktkwkwktk..',
    '...ktttttk...',
    '....kkkkk....',
  ],
  // The Watcher in the Water: an eye among tentacles
  'emblem-watcher': [
    '.kk.......kk.',
    'kllk.....kllk',
    '.klk..k..klk.',
    '.klk.klk.klk.',
    '..klkklkklk..',
    '..kllllllllk.',
    '.klwwwkwwwlk.',
    '.klwwkkkwwlk.',
    '..klwwkwwlk..',
    '...kllllllk..',
    '.aakllkkllkaa',
    'aaaakkaakkaaa',
    '.aa.aaaaa.aa.',
  ],
  // Boromir: the Horn of Gondor, cloven
  'emblem-boromir': [
    '.............',
    '.........kk..',
    '........kwwk.',
    '.......kwwk..',
    '.....kkgggk..',
    '....kwwkkk...',
    '...kwwwk.....',
    '.kkwwwk..k...',
    'kggkwk..krk..',
    'kgggk..krk...',
    '.kkk....k....',
    '.............',
    '.............',
  ],
  // Shelob: the spider
  'emblem-shelob': [
    'k...........k',
    '.k.........k.',
    '.k..kkkkk..k.',
    '..kkbbbbbkk..',
    'kk.kbbbbbk.kk',
    '..kkbbbbbkk..',
    '.k..kbbbk..k.',
    'k.kkkkkkkkk.k',
    '.k.kbrkrbk.k.',
    'k..kbbbbbk..k',
    '.k..kwkwk..k.',
    'k...........k',
    '.............',
  ],
  // Wormtongue: a serpent
  'emblem-wormtongue': [
    '....kkkkk....',
    '..kklllllk...',
    '.kllllwkllk..',
    '.kllkkkklkrr.',
    '.klllkkkkk..r',
    '..kllllkk....',
    '...kkllllk...',
    '.....kkkllk..',
    '..kkkkkklllk.',
    '.kllllllllk..',
    '..kkkkkkkk...',
  ],
  // The King of the Dead: crowned skull
  'emblem-deadking': [
    '..k..kkk..k..',
    '.kgk.kgk.kgk.',
    '.kggkgggkggk.',
    '.kgggggggggk.',
    '..khhhhhhhk..',
    '.khhhhhhhhhk.',
    '.khkkhhhkkhk.',
    '.khkkhhhkkhk.',
    '.khhhhkhhhhk.',
    '..khhhhhhhk..',
    '...khkhkhk...',
    '...khhhhhk...',
    '....kkkkk....',
  ],
  // Corsairs of Umbar: a red-sailed ship
  'emblem-corsairs': [
    '......kk.....',
    '......krrk...',
    '......ktk....',
    '...kkkktkkkk.',
    '...krrrtrrrk.',
    '..krrrrtrrrrk',
    '..krrrrtrrrk.',
    '...kkkktkkk..',
    'kkkkkkktkkkkk',
    'ktttttttttttk',
    '.ktttttttttk.',
    '..kkkkkkkkk..',
    'aa.aaa.aaa.aa',
  ],
  // The Mouth of Sauron: helm and grin
  'emblem-mouthofsauron': [
    '....kkkkk....',
    '..kktttttkk..',
    '.ktttttttttk.',
    '.ktttttttttk.',
    'kbbbbbbbbbbbk',
    'kfffffffffffk',
    'kfwkwkwkwkwfk',
    'kfnnnnnnnnnfk',
    'kfnnnnnnnnnfk',
    'kfwkwkwkwkwfk',
    '.kfffffffffk.',
    '..ktttttttk..',
    '...kkkkkkk...',
  ],
};

function emblemSymbol(id, rows){
  const dx = Math.floor((EMBLEM_SIZE - Math.max(...rows.map(r => r.length))) / 2);
  const dy = Math.floor((EMBLEM_SIZE - rows.length) / 2);
  return `<symbol id="${id}" viewBox="0 0 ${EMBLEM_SIZE} ${EMBLEM_SIZE}" shape-rendering="crispEdges">${bitmapRects(rows, c => PALETTE[c], dx, dy)}</symbol>`;
}

function buildIconDefsSVG(){
  const symbols = Object.entries(EMBLEMS).map(([id, rows]) => emblemSymbol(id, rows)).join('');
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${symbols}</defs></svg>`;
}

window.LOTR_ICONS = { buildIconDefsSVG, heartSVG };
})();
