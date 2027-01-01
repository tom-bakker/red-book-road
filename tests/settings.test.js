'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadQuestionSetting, saveQuestionSetting, QUESTIONS_KEY, QUESTION_SETTINGS } = require('../js/settings.js');

function fakeStorage(initial = {}) {
  const items = { ...initial };
  return {
    getItem: key => (key in items ? items[key] : null),
    setItem: (key, value) => { items[key] = String(value); }
  };
}

const brokenStorage = {
  getItem() { throw new Error('denied'); },
  setItem() { throw new Error('quota'); }
};

test('a saved choice is read back', () => {
  const storage = fakeStorage();
  for (const value of QUESTION_SETTINGS){
    assert.equal(saveQuestionSetting(storage, value), true);
    assert.equal(loadQuestionSetting(storage), value);
  }
});

test('a missing or unknown stored value falls back to "both"', () => {
  assert.equal(loadQuestionSetting(fakeStorage()), 'both');
  for (const bad of ['', 'Book', 'films', '"book"']){
    assert.equal(loadQuestionSetting(fakeStorage({ [QUESTIONS_KEY]: bad })), 'both');
  }
});

test('storage that throws neither breaks loading nor saving', () => {
  assert.equal(loadQuestionSetting(brokenStorage), 'both');
  assert.equal(saveQuestionSetting(brokenStorage, 'book'), false);
});
