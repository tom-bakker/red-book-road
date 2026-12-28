// ============================================================================
// battle-scene.js — The illustrated battle stage: a painted backdrop with the
// two combatants' animated sprites. Lives outside #app so it survives the
// question-to-question re-renders (no flicker, no restarted animations).
// Which art a leg uses is content, not code: see `scene` in data.js. Frame
// timing and layout live in styles.css, per-sprite stance anchors there and in
// sprites.css. Every piece of art and the legs that use it are listed in
// docs/sprite-list.md.
// ============================================================================
'use strict';

(function(){
'use strict';
const ACTION_CLASSES = ['is-attacking', 'is-hit'];
const FRAME_COUNT = 8;

let mounted = null; // { scene, root }

const backdropUrl = scene => `assets/backdrops/${scene.backdrop}.jpg`;
const spriteUrl = name => `assets/sprites/${name}.webp`;

function prefersReducedMotion(){
  return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

/** Warms the browser cache so the art doesn't pop in as the battle opens. */
function preloadBattleScene(scene){
  if (!scene) return;
  [backdropUrl(scene), spriteUrl(scene.player), spriteUrl(scene.enemy)].forEach(url => {
    new Image().src = url;
  });
}

/** Takes the cell shape from the file, so new art of any size isn't stretched. */
function fitToStrip(fighter, url){
  const strip = new Image();
  strip.onload = () => {
    fighter.style.aspectRatio = `${strip.naturalWidth / FRAME_COUNT} / ${strip.naturalHeight}`;
  };
  strip.src = url;
}

function buildFighter(side, name){
  const fighter = document.createElement('div');
  fighter.className = `fighter fighter-${side} sprite-${name}`;
  fighter.style.backgroundImage = `url("${spriteUrl(name)}")`;
  fitToStrip(fighter, spriteUrl(name));
  // The idle loop never ends, so this only fires for attack, hit and dying.
  // A fallen fighter keeps its class, so it stays down.
  fighter.addEventListener('animationend', () => fighter.classList.remove(...ACTION_CLASSES));
  return fighter;
}

function clearBattleScene(){
  if (!mounted) return;
  mounted.root.remove();
  document.body.classList.remove('in-battle');
  mounted = null;
}

/** Shows a leg's scene; a leg without one keeps the plain page. */
function showBattleScene(scene){
  if (mounted && mounted.scene === scene) return;
  clearBattleScene();
  if (!scene) return;

  const root = document.createElement('div');
  root.className = 'battle-scene';
  root.setAttribute('aria-hidden', 'true');
  const backdrop = document.createElement('div');
  backdrop.className = 'battle-backdrop';
  backdrop.style.backgroundImage = `url("${backdropUrl(scene)}")`;
  root.append(backdrop, buildFighter('player', scene.player), buildFighter('enemy', scene.enemy));

  document.body.prepend(root);
  document.body.classList.add('in-battle');
  mounted = { scene, root };
}

function restartAction(fighter, actionClass){
  fighter.classList.remove(...ACTION_CLASSES);
  void fighter.offsetWidth; // force a reflow so a repeated action replays
  fighter.classList.add(actionClass);
}

/**
 * Plays one exchange: the attacker swings and the other side takes the hit,
 * or falls if the blow was fatal. A fall still shows with reduced motion, as a
 * still frame.
 */
function playExchange(attackerSide, { fatal = false } = {}){
  if (!mounted) return;
  const defenderSide = attackerSide === 'player' ? 'enemy' : 'player';
  const defender = mounted.root.querySelector(`.fighter-${defenderSide}`);
  if (fatal) restartAction(defender, 'is-dying');
  if (prefersReducedMotion()) return;
  restartAction(mounted.root.querySelector(`.fighter-${attackerSide}`), 'is-attacking');
  if (!fatal) restartAction(defender, 'is-hit');
}

window.LOTR_BATTLE_SCENE = { preloadBattleScene, showBattleScene, clearBattleScene, playExchange };
})();
