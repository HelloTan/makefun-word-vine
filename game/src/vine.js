// Word Vine's rules and state, with no drawing and no browser in it: the chain of
// words, the clock, the lives, the score and the hints. A vine grows one word at a
// time: each new word starts with the last letter of the previous word and is
// exactly one letter longer, from 3 letters up to 10. Reach a 10-letter word and
// the vine is in Full Bloom; lose all three lives and it withers.
import { SCORE, VINE } from './config.js';
import { isWord, wordsOfLength, wordsStartingWith } from './words.js';
import { pick as pickRandom } from './random.js';

export const SCREEN_TITLE = 0;
export const SCREEN_PLAY = 1;
export const SCREEN_BLOOM = 2;
export const SCREEN_OVER = 3;

/** Seconds on the clock for a word of `length` letters. */
export function timeFor(length) {
  return Math.max(VINE.timeMin, VINE.timeFirst - (length - VINE.startLength - 1) * VINE.timeStep);
}

export function createVine(random) {
  const state = {
    chain: [],
    seed: '',
    input: '',
    score: 0,
    streak: 0,
    bestStreak: 0,
    lives: VINE.lives,
    timeLeft: 0,
    timeMax: 0,
    phase: SCREEN_PLAY,
    message: '',
    messageKind: 'info',
    messageTime: 0,
    hint: '',
    goldenCount: 0,
    lastGain: 0,
    elapsed: 0,
    continuationCount: 0,
  };

  function refreshCounts() {
    state.continuationCount = continuations().length;
  }

  function lastWord() {
    return state.chain[state.chain.length - 1];
  }

  /** How long the next word must be. */
  function targetLength() {
    return lastWord().length + 1;
  }

  /** Which letter the next word must start with. */
  function targetLetter() {
    return lastWord()[lastWord().length - 1];
  }

  /** Every valid next word, for the on-screen count and the hint button. */
  function continuations() {
    return wordsStartingWith(targetLength(), targetLetter());
  }

  function say(message, kind) {
    state.message = message;
    state.messageKind = kind;
    state.messageTime = 3;
  }

  function reset() {
    state.seed = pickRandom(random, wordsOfLength(VINE.startLength));
    state.chain = [state.seed];
    state.input = '';
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.lives = VINE.lives;
    state.timeMax = timeFor(targetLength());
    state.timeLeft = state.timeMax;
    state.phase = SCREEN_PLAY;
    state.hint = '';
    state.goldenCount = 0;
    state.lastGain = 0;
    state.elapsed = 0;
    refreshCounts();
    say(`Start from ${state.seed.toUpperCase()} — a ${targetLength()}-letter word starting with ${targetLetter().toUpperCase()}.`, 'info');
  }

  function loseLife(reason) {
    state.lives -= 1;
    state.streak = 0;
    state.input = '';
    state.hint = '';
    if (state.lives <= 0) {
      state.phase = SCREEN_OVER;
      say(reason, 'bad');
      return;
    }
    state.timeMax = timeFor(targetLength());
    state.timeLeft = state.timeMax;
    refreshCounts();
    say(`${reason} — ${state.lives} ${state.lives === 1 ? 'life' : 'lives'} left.`, 'bad');
  }

  /** Try to grow the vine with `word` (lowercase). Returns true when it is accepted. */
  function submit(word) {
    if (state.phase !== SCREEN_PLAY) return false;
    const clean = String(word).trim().toLowerCase();
    if (clean.length === 0) return false;
    if (clean.length !== targetLength()) {
      loseLife(`"${clean.toUpperCase()}" is ${clean.length} letters — the vine needs ${targetLength()}`);
      return false;
    }
    if (clean[0] !== targetLetter()) {
      loseLife(`"${clean.toUpperCase()}" must start with ${targetLetter().toUpperCase()}`);
      return false;
    }
    if (state.chain.includes(clean)) {
      loseLife(`"${clean.toUpperCase()}" is already in your vine`);
      return false;
    }
    if (!isWord(clean)) {
      loseLife(`"${clean.toUpperCase()}" is not in the dictionary`);
      return false;
    }
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const multiplier = Math.min(SCORE.streakMax, 1 + (state.streak - 1) * SCORE.streakStep);
    let gain = Math.round(clean.length * SCORE.perLetter * multiplier);
    const golden = [...VINE.goldenLetters.toLowerCase()].some((letter) => clean.includes(letter));
    if (golden) {
      gain += VINE.goldenBonus;
      state.goldenCount += 1;
    }
    state.score += gain;
    state.lastGain = gain;
    state.chain.push(clean);
    state.input = '';
    state.hint = '';
    if (clean.length >= VINE.maxLength) {
      state.phase = SCREEN_BLOOM;
      say(`FULL BLOOM! ${clean.toUpperCase()} finished the vine.`, 'good');
      return true;
    }
    state.timeMax = timeFor(targetLength());
    state.timeLeft = state.timeMax;
    refreshCounts();
    say(`${clean.toUpperCase()}! +${gain}${golden ? ' — Golden Leaf!' : ''}${state.streak > 1 ? ` — streak x${multiplier.toFixed(1)}` : ''}`, 'good');
    return true;
  }

  /** Show one valid next word; it costs points, never below zero. */
  function hint() {
    if (state.phase !== SCREEN_PLAY) return;
    const options = continuations().filter((word) => word !== state.hint);
    if (options.length === 0) return;
    state.hint = pickRandom(random, options);
    state.score = Math.max(0, state.score - VINE.hintCost);
    say(`Hint: ${state.hint.toUpperCase()} (-${VINE.hintCost} points)`, 'info');
  }

  /** Advance the clock; a timeout costs a life. */
  function tick(seconds) {
    if (state.phase !== SCREEN_PLAY) return;
    state.elapsed += seconds;
    state.timeLeft -= seconds;
    if (state.messageTime > 0) state.messageTime -= seconds;
    if (state.timeLeft <= 0) loseLife('Time ran out!');
  }

  reset();

  return {
    state,
    reset,
    submit,
    hint,
    tick,
    lastWord,
    targetLength,
    targetLetter,
    continuations,
  };
}

/**
 * Grow a full vine from `seed` by picking random valid continuations, for the
 * screenshot scenes: the same seed always grows the same vine.
 */
export function growChain(random, seed, maxLength) {
  const chain = [seed];
  while (chain[chain.length - 1].length < maxLength) {
    const last = chain[chain.length - 1];
    const options = wordsStartingWith(last.length + 1, last[last.length - 1]);
    if (options.length === 0) break;
    chain.push(pickRandom(random, options));
  }
  return chain;
}
