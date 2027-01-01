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

  // ---- Scoring ----
  // Single source of truth for question timing so app.js's countdown UI and
  // the engine's speed-scoring math can never drift apart.
  const QUESTION_SECONDS = 15;
  const FAST_ANSWER_SECONDS = 2;   // answer within this window -> full points
  const MAX_QUESTION_POINTS = 100; // points for a correct answer at/under FAST_ANSWER_SECONDS
  const STREAK_BONUS_PER_STEP = 10; // extra points per consecutive correct answer beyond the first
  const LEG_CLEAR_BONUS = 150;      // flat bonus awarded the moment a leg's enemy is defeated

  /**
   * Speed component of a correct answer's score: MAX_QUESTION_POINTS if
   * answered within FAST_ANSWER_SECONDS, decaying linearly to 0 by the time
   * the full QUESTION_SECONDS has elapsed (i.e. a timeout scores 0 speed
   * points). Pure function, no engine state, so it's directly unit-testable.
   * @param {number|null|undefined} elapsedMs - time taken to answer; null/undefined
   *   (e.g. a caller that doesn't track timing) is treated as "used the full clock".
   */
  function speedPoints(elapsedMs) {
    const fastMs = FAST_ANSWER_SECONDS * 1000;
    const totalMs = QUESTION_SECONDS * 1000;
    const ms = (elapsedMs === null || elapsedMs === undefined) ? totalMs : elapsedMs;
    const clamped = Math.max(0, Math.min(ms, totalMs));
    if (clamped <= fastMs) return MAX_QUESTION_POINTS;
    const frac = 1 - (clamped - fastMs) / (totalMs - fastMs);
    return Math.round(MAX_QUESTION_POINTS * Math.max(0, frac));
  }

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
   * The questions a "Questions" setting allows: 'book' and 'movie' each keep
   * their own source plus 'both'. Anything else keeps every question.
   */
  function filterBySource(rawQuestions, setting) {
    if (setting !== 'book' && setting !== 'movie') return rawQuestions;
    return rawQuestions.filter(q => q.source === setting || q.source === 'both');
  }

  /**
   * Groups the flat question list (as supplied) into ordered legs, attaching
   * enemy metadata and a map waypoint. Order of legs follows first-appearance
   * order in the source data, since Map preserves insertion order.
   *
   * @param {Array} rawQuestions - flat array with a `leg` field per question
   * @param {Object} legMeta - keyed by the exact `leg` string -> {shortName, enemy:{name,icon}, fighter?:{name,icon}, mapPoint:{x,y}}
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
        fighter: meta.fighter,
        mapPoint: meta.mapPoint,
        mapRoad: meta.mapRoad || [], // optional: bends on the way here, for illustrated maps
        flavor: meta.flavor,
        scene: meta.scene || null, // optional: not every leg is illustrated yet
        questions: byLeg.get(legName)
      };
    });
  }

  /**
   * Normalizes an ended run's stats into the flat, JSON-serializable shape
   * persisted as a character group's "best run" record (see best-run.js).
   * Deliberately takes primitives rather than a GameEngine instance so it's
   * directly unit-testable and app.js can call it uniformly from either a
   * GAME_OVER or VICTORY result.
   * @param {Object} stats - a snapshot of engine.stats (correct/wrong/score/bestStreak)
   * @param {number} legIndex - engine.legIndex (0-based) at the moment the run ended
   * @param {number} legsTotal - engine.legs.length for this journey
   * @param {'VICTORY'|'GAME_OVER'} outcome
   */
  function buildRunRecord(stats, legIndex, legsTotal, outcome) {
    if (outcome !== 'VICTORY' && outcome !== 'GAME_OVER') {
      // Fail fast: an unrecognized outcome means a caller is wiring this up
      // wrong, not a state worth silently recording.
      throw new Error(`buildRunRecord: unknown outcome "${outcome}"`);
    }
    // A defeated run's "leg finished on" is whichever leg was in progress
    // when the player fell; a victorious run finished every leg.
    const legReached = outcome === 'VICTORY' ? legsTotal : Math.min(legIndex + 1, legsTotal);
    return {
      outcome,
      score: stats.score,
      correct: stats.correct,
      wrong: stats.wrong,
      bestStreak: stats.bestStreak,
      legReached,
      legsTotal
    };
  }

  /**
   * True if `candidate` beats `current` (or there is no current best yet).
   * Pure comparator — "best" is defined purely by score, matching how the
   * game already surfaces score as the headline stat everywhere else.
   * @param {Object|null|undefined} candidate - a buildRunRecord() result
   * @param {Object|null|undefined} current - the previously stored best, or none
   */
  function isNewBestRun(candidate, current) {
    if (!candidate) return false;
    if (!current) return true;
    return candidate.score > current.score;
  }

  class GameEngine {
    /**
     * One GameEngine now represents a single character group's own journey,
     * rather than a single shared journey selectable by character name — each
     * of the four groups (Frodo & Sam, Merry & Pippin, Aragorn/Legolas/Gimli,
     * Gandalf) gets its own engine instance built from its own legs.
     * @param {Array} legs - output of buildLegs() for this journey
     * @param {string} characterKey - the JOURNEYS key this engine plays as (e.g. "FrodoSam")
     */
    constructor(legs, characterKey) {
      if (!Array.isArray(legs) || legs.length === 0) {
        throw new Error('GameEngine requires at least one leg');
      }
      if (!characterKey) {
        // Fail fast: an engine with no identity can't be told apart in the UI
        // or in stats, so silently defaulting would hide a wiring bug upstream.
        throw new Error('GameEngine requires a characterKey');
      }
      this.legs = legs;
      this.characterKey = characterKey;
      this.reset();
    }

    reset() {
      this.state = 'CHAR_SELECT';
      this.character = this.characterKey;
      this.legIndex = -1;
      this.queue = [];
      this.currentQuestion = null;
      this.player = { maxHalfHearts: PLAYER_MAX_HALF_HEARTS, halfHearts: PLAYER_MAX_HALF_HEARTS };
      this.enemy = null;
      this.stats = { correct: 0, wrong: 0, legsCleared: 0, score: 0, streak: 0, bestStreak: 0 };
    }

    _assertState(expected, action) {
      if (this.state !== expected) {
        throw new Error(`Cannot ${action}: expected state ${expected}, got ${this.state}`);
      }
    }

    /** CHAR_SELECT -> TRANSITION (leg 0 queued up) */
    startGame() {
      this._assertState('CHAR_SELECT', 'start game');
      this.player.halfHearts = this.player.maxHalfHearts;
      this.legIndex = -1;
      this.stats = { correct: 0, wrong: 0, legsCleared: 0, score: 0, streak: 0, bestStreak: 0 };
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
        leg: { id: leg.id, name: leg.name, shortName: leg.shortName, mapPoint: leg.mapPoint, flavor: leg.flavor, total: this.legs.length },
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
        // legNum/legTotal are the leg's 1-based position and the overall leg
        // count — app.js's "Leg {legNum} of {legTotal}" header needs both;
        // omitting them here previously rendered as "Leg undefined of undefined".
        legNum: this.legIndex + 1,
        legTotal: this.legs.length,
        legShortName: this.legs[this.legIndex].shortName,
        prompt: this.currentQuestion.name,
        options: shuffle(this.currentQuestion.options),
        enemy: { ...this.enemy },
        player: { ...this.player },
        score: this.stats.score,
        streak: this.stats.streak
      };
    }

    /**
     * QUESTION -> FEEDBACK | LEG_CLEARED | GAME_OVER
     * @param {string|null} selected - the chosen option text, or null on timeout
     * @param {number} [elapsedMs] - time taken to answer, in ms, as measured by
     *   the render layer's countdown. Drives the speed-scoring component; a
     *   timeout should pass the full QUESTION_SECONDS*1000 (or omit it, which
     *   defaults to the same thing via speedPoints()).
     */
    answerQuestion(selected, elapsedMs) {
      this._assertState('QUESTION', 'answer question');
      if (!this.currentQuestion) throw new Error('No active question to answer');

      const correct = selected === this.currentQuestion.answer;
      const result = { correct, correctAnswer: this.currentQuestion.answer, selected };

      let pointsEarned = 0;
      if (correct) {
        this.stats.correct += 1;
        this.stats.streak += 1;
        this.stats.bestStreak = Math.max(this.stats.bestStreak, this.stats.streak);
        // Speed points reward fast answers; the streak bonus rewards a run of
        // consecutive correct answers (resets to 0 on any wrong answer below).
        const speed = speedPoints(elapsedMs);
        const streakBonus = STREAK_BONUS_PER_STEP * (this.stats.streak - 1);
        pointsEarned = speed + streakBonus;
        this.stats.score += pointsEarned;
        this.enemy.hearts = Math.max(0, this.enemy.hearts - 1);
        result.speedPoints = speed;
        result.streakBonus = streakBonus;
      } else {
        this.stats.wrong += 1;
        this.stats.streak = 0;
        this.player.halfHearts = Math.max(0, this.player.halfHearts - 1);
      }
      result.pointsEarned = pointsEarned;
      result.streak = this.stats.streak;
      result.score = this.stats.score;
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
        this.stats.score += LEG_CLEAR_BONUS;
        result.legBonus = LEG_CLEAR_BONUS;
        result.score = this.stats.score;
        this.state = 'LEG_CLEARED';
        result.type = 'LEG_CLEARED';
        result.stats = { ...this.stats };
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

  return {
    GameEngine, buildLegs, filterBySource, shuffle, heartsDisplay, speedPoints,
    buildRunRecord, isNewBestRun,
    PLAYER_MAX_HALF_HEARTS, ENEMY_MAX_HEARTS,
    QUESTION_SECONDS, FAST_ANSWER_SECONDS, MAX_QUESTION_POINTS,
    STREAK_BONUS_PER_STEP, LEG_CLEAR_BONUS
  };
});
