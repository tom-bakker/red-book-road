// ============================================================================
// game-engine.js — Sim layer for the LOTR "Journey to Mount Doom" quiz.
// Deliberately DOM-free so it is unit-testable and reusable, per the
// sim/render separation rule. Rendering (the browser artifact) only ever
// reads the plain objects this module returns; it never reaches back in to
// mutate engine state directly.
// ============================================================================
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.LotrQuizEngine = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const PLAYER_MAX_HALF_HEARTS = 6; // 3 hearts, 0.5-heart granularity
  const ENEMY_MAX_HEARTS = 3;

  /** Fisher-Yates. Pure: returns a new array, never mutates the input. */
  function shuffle(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  /**
   * Turns a half-heart count into per-heart render states.
   * e.g. maxHalf=6, half=3 -> ['full','full','empty'] (1.5 hearts left)
   */
  function heartsDisplay(halfHearts, maxHalfHearts) {
    const maxHearts = maxHalfHearts / 2;
    const hearts = [];
    let remaining = Math.max(0, halfHearts);
    for (let i = 0; i < maxHearts; i++) {
      if (remaining >= 2) {
        hearts.push('full');
        remaining -= 2;
      } else if (remaining >= 1) {
        hearts.push('half');
        remaining -= 1;
      } else {
        hearts.push('empty');
      }
    }
    return hearts;
  }

  /**
   * Groups the flat question list (as supplied) into ordered legs, attaching
   * enemy metadata and a map waypoint. Order of legs follows first-appearance
   * order in the source data, since Map preserves insertion order.
   *
   * @param {Array} rawQuestions - flat array with a `leg` field per question
   * @param {Object} legMeta - keyed by the exact `leg` string -> {shortName, enemy:{name,icon}, mapPoint:{x,y}}
   */
  function buildLegs(rawQuestions, legMeta) {
    const order = [];
    const byLeg = new Map();
    for (const q of rawQuestions) {
      if (!byLeg.has(q.leg)) {
        byLeg.set(q.leg, []);
        order.push(q.leg);
      }
      byLeg.get(q.leg).push(q);
    }
    return order.map((legName, idx) => {
      const meta = legMeta[legName];
      if (!meta) {
        // Fail fast: silently falling back would hide a data/meta mismatch.
        throw new Error(`No leg metadata registered for "${legName}"`);
      }
      return {
        id: idx + 1,
        name: legName,
        shortName: meta.shortName,
        enemy: meta.enemy,
        mapPoint: meta.mapPoint,
        questions: byLeg.get(legName)
      };
    });
  }

  class GameEngine {
    /** @param {Array} legs - output of buildLegs() */
    constructor(legs) {
      if (!Array.isArray(legs) || legs.length === 0) {
        throw new Error('GameEngine requires at least one leg');
      }
      this.legs = legs;
      this.reset();
    }

    reset() {
      this.state = 'CHAR_SELECT';
      this.character = null;
      this.legIndex = -1;
      this.queue = [];
      this.currentQuestion = null;
      this.player = { maxHalfHearts: PLAYER_MAX_HALF_HEARTS, halfHearts: PLAYER_MAX_HALF_HEARTS };
      this.enemy = null;
      this.stats = { correct: 0, wrong: 0, legsCleared: 0 };
    }

    _assertState(expected, action) {
      if (this.state !== expected) {
        throw new Error(`Cannot ${action}: expected state ${expected}, got ${this.state}`);
      }
    }

    /** CHAR_SELECT -> TRANSITION (leg 0 queued up) */
    startGame(character) {
      this._assertState('CHAR_SELECT', 'start game');
      if (character !== 'Frodo' && character !== 'Sam') {
        // Ambiguous/unsupported input: fail fast rather than silently defaulting.
        throw new Error(`Unknown character "${character}"`);
      }
      this.character = character;
      this.player.halfHearts = this.player.maxHalfHearts;
      this.legIndex = -1;
      this.stats = { correct: 0, wrong: 0, legsCleared: 0 };
      return this._advanceToNextLeg();
    }

    _advanceToNextLeg() {
      this.legIndex += 1;
      if (this.legIndex >= this.legs.length) {
        this.state = 'VICTORY';
        return { type: 'VICTORY', stats: { ...this.stats } };
      }
      const leg = this.legs[this.legIndex];
      this.queue = shuffle(leg.questions);
      this.enemy = { name: leg.enemy.name, icon: leg.enemy.icon, maxHearts: ENEMY_MAX_HEARTS, hearts: ENEMY_MAX_HEARTS };
      this.currentQuestion = null;
      this.state = 'TRANSITION';
      return {
        type: 'LEG_START',
        leg: { id: leg.id, name: leg.name, shortName: leg.shortName, mapPoint: leg.mapPoint, total: this.legs.length },
        enemy: { ...this.enemy }
      };
    }

    /** TRANSITION -> QUESTION */
    beginQuestionPhase() {
      this._assertState('TRANSITION', 'begin question phase');
      this._loadNextQuestion();
      this.state = 'QUESTION';
      return this.getCurrentQuestionView();
    }

    _loadNextQuestion() {
      if (this.queue.length === 0) {
        // A leg is sized so 3 correct answers (enemy hearts) almost always
        // land before the pool empties, but if an unlucky run burns through
        // every question first, reshuffle and keep the fight going rather
        // than getting stuck. TODO(design): revisit if legs should instead
        // end in a draw/enemy-flees state when the pool runs dry.
        const leg = this.legs[this.legIndex];
        this.queue = shuffle(leg.questions);
      }
      this.currentQuestion = this.queue.shift();
    }

    getCurrentQuestionView() {
      if (!this.currentQuestion) return null;
      return {
        legShortName: this.legs[this.legIndex].shortName,
        difficulty: this.currentQuestion.difficulty,
        prompt: this.currentQuestion.name,
        options: shuffle(this.currentQuestion.options),
        enemy: { ...this.enemy },
        player: { ...this.player }
      };
    }

    /** QUESTION -> FEEDBACK | LEG_CLEARED | GAME_OVER */
    answerQuestion(selected) {
      this._assertState('QUESTION', 'answer question');
      if (!this.currentQuestion) throw new Error('No active question to answer');

      const correct = selected === this.currentQuestion.answer;
      const result = { correct, correctAnswer: this.currentQuestion.answer, selected };

      if (correct) {
        this.stats.correct += 1;
        this.enemy.hearts = Math.max(0, this.enemy.hearts - 1);
      } else {
        this.stats.wrong += 1;
        this.player.halfHearts = Math.max(0, this.player.halfHearts - 1);
      }
      result.player = { ...this.player };
      result.enemy = { ...this.enemy };

      // Player safety takes priority: a simultaneous knockout (shouldn't
      // happen given wrong answers don't damage the enemy) still resolves
      // as a loss rather than a win.
      if (this.player.halfHearts <= 0) {
        this.state = 'GAME_OVER';
        result.type = 'GAME_OVER';
        result.stats = { ...this.stats };
        return result;
      }
      if (this.enemy.hearts <= 0) {
        this.stats.legsCleared += 1;
        this.state = 'LEG_CLEARED';
        result.type = 'LEG_CLEARED';
        return result;
      }
      this.state = 'FEEDBACK';
      result.type = 'CONTINUE';
      return result;
    }

    /** FEEDBACK -> QUESTION */
    continueAfterFeedback() {
      this._assertState('FEEDBACK', 'continue after feedback');
      this._loadNextQuestion();
      this.state = 'QUESTION';
      return this.getCurrentQuestionView();
    }

    /** LEG_CLEARED -> TRANSITION | VICTORY */
    continueAfterLegCleared() {
      this._assertState('LEG_CLEARED', 'continue after leg cleared');
      return this._advanceToNextLeg();
    }
  }

  return { GameEngine, buildLegs, shuffle, heartsDisplay, PLAYER_MAX_HALF_HEARTS, ENEMY_MAX_HEARTS };
});
