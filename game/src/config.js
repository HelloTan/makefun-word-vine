// Word Vine: every tuning number and colour in one place. The playfield is a fixed
// 1280x720 logical area; the renderer scales it to the window, so no rule below
// depends on the screen size.
export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

/** The vine: each accepted word is one leaf longer than the last, 3 up to 10 letters. */
export const VINE = {
  startLength: 3,
  maxLength: 10,
  lives: 3,
  /** Seconds on the clock for the first word; it shrinks one second per rung. */
  timeFirst: 25,
  timeStep: 1,
  timeMin: 10,
  /** A hint shows one valid next word and costs this many points. */
  hintCost: 25,
  /** A word with one of these letters earns a Golden Leaf bonus. */
  goldenLetters: 'JQXZ',
  goldenBonus: 25,
};

/** Score: each accepted word is worth its length times 10, times a streak multiplier. */
export const SCORE = {
  perLetter: 10,
  streakStep: 0.1,
  streakMax: 2,
};

/** On-screen keyboard geometry, in logical pixels, shared by input and renderer. */
export const KEYBOARD = {
  rows: ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'],
  keyWidth: 96,
  keyHeight: 56,
  gap: 8,
  top: 536,
  /** Wide keys at the bottom row's ends. */
  backWidth: 148,
  enterWidth: 148,
};

export const PALETTE = {
  backdrop: '#101a12',
  panel: '#1a2b1e',
  panelEdge: '#2e4a33',
  vine: '#3fae5a',
  vineDark: '#2a7a3e',
  leaf: '#7ed491',
  gold: '#f2c94c',
  goldDark: '#b98a1d',
  text: '#f2f5ee',
  muted: '#9db3a1',
  danger: '#e5534b',
  good: '#7ed491',
  input: '#0d140e',
  inputEdge: '#3fae5a',
  key: '#223626',
  keyEdge: '#3a5a40',
  keyText: '#eef5ea',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'word-vine.best';
