// ============================================================================
// settings.js — Remembers the player's settings between visits. There is one:
// which questions to ask, by source ('book', 'movie' or 'both'). The engine's
// filterBySource() does the filtering; this only stores the choice.
//
// Storage is injected, as in best-run.js, so this stays unit-testable.
// ============================================================================
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.LotrSettings = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const QUESTIONS_KEY = 'redBookRoad.setting.questions';
  const QUESTION_SETTINGS = ['book', 'movie', 'both'];
  const DEFAULT_QUESTION_SETTING = 'both';

  /**
   * @param {{getItem:Function}} storage - Web Storage-shaped object (or a fake for tests)
   * @returns {string} the stored choice, or 'both' if none, unknown or unreadable
   */
  function loadQuestionSetting(storage) {
    let raw;
    try {
      raw = storage.getItem(QUESTIONS_KEY);
    } catch (err) {
      return DEFAULT_QUESTION_SETTING;
    }
    return QUESTION_SETTINGS.includes(raw) ? raw : DEFAULT_QUESTION_SETTING;
  }

  /**
   * @param {{setItem:Function}} storage
   * @param {string} value - one of QUESTION_SETTINGS
   * @returns {boolean} false if it couldn't be stored
   */
  function saveQuestionSetting(storage, value) {
    try {
      storage.setItem(QUESTIONS_KEY, value);
    } catch (err) {
      // Quota exceeded / storage disabled: the choice still holds for this visit.
      return false;
    }
    return true;
  }

  return { loadQuestionSetting, saveQuestionSetting, QUESTIONS_KEY, QUESTION_SETTINGS };
});
