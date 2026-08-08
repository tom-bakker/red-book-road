// ============================================================================
// best-run.js — Per-character-group "best run" persistence. Each of the four
// journeys (FrodoSam, MerryPippin, ThreeHunters, Gandalf) remembers its own
// highest-scoring run — score, streak stats, which leg it finished on, and
// the right/wrong tally — so app.js can show it back to the player on the
// character-select cards and on the end-of-run screens.
//
// Storage is injected (a Web Storage-shaped object: getItem/setItem) rather
// than reaching for window.localStorage directly, so this module stays
// unit-testable with a plain in-memory fake — same "sim logic separate from
// the environment it runs in" spirit as game-engine.js being DOM-free.
// A record's shape is exactly what game-engine.js's buildRunRecord() returns:
// { outcome, score, correct, wrong, bestStreak, legReached, legsTotal }.
// ============================================================================
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.LotrBestRun = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const STORAGE_PREFIX = 'redBookRoad.bestRun.';

  function keyFor(characterKey) {
    return STORAGE_PREFIX + characterKey;
  }

  /** Basic shape check so a corrupted/old-format record can't crash rendering. */
  function isWellFormedRecord(record) {
    return !!record
      && typeof record.score === 'number'
      && typeof record.correct === 'number'
      && typeof record.wrong === 'number'
      && typeof record.bestStreak === 'number'
      && typeof record.legReached === 'number'
      && typeof record.legsTotal === 'number';
  }

  /**
   * @param {{getItem:Function}} storage - Web Storage-shaped object (or a fake for tests)
   * @param {string} characterKey - JOURNEYS key, e.g. "FrodoSam"
   * @returns {Object|null} the stored best-run record, or null if none/corrupt
   */
  function loadBestRun(storage, characterKey) {
    let raw;
    try {
      raw = storage.getItem(keyFor(characterKey));
    } catch (err) {
      // Storage can throw (disabled cookies, private-mode quirks, etc.) —
      // treat that the same as "no best run recorded yet" rather than
      // taking down the character-select screen.
      return null;
    }
    if (!raw) return null;
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      return null;
    }
    return isWellFormedRecord(parsed) ? parsed : null;
  }

  /**
   * Persists `candidate` as the character's best run iff it beats whatever
   * is already stored (see game-engine.js's isNewBestRun).
   * @param {{getItem:Function, setItem:Function}} storage
   * @param {string} characterKey
   * @param {Object} candidate - a buildRunRecord() result
   * @param {Function} isNewBestRunFn - injected so this module doesn't have
   *   to require game-engine.js directly; app.js passes LotrQuizEngine.isNewBestRun
   * @returns {{saved:boolean, best:Object}} the record now considered "best"
   */
  function saveBestRunIfBetter(storage, characterKey, candidate, isNewBestRunFn) {
    const current = loadBestRun(storage, characterKey);
    if (!isNewBestRunFn(candidate, current)) {
      return { saved: false, best: current };
    }
    try {
      storage.setItem(keyFor(characterKey), JSON.stringify(candidate));
    } catch (err) {
      // Quota exceeded / storage disabled: the run still happened, we just
      // can't remember it for next time. Report as not-saved rather than
      // throwing and breaking the end-of-run screen.
      return { saved: false, best: current };
    }
    return { saved: true, best: candidate };
  }

  return { loadBestRun, saveBestRunIfBetter, keyFor };
});
