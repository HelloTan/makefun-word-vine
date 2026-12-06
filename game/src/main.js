// Boot and the one loop: input is read every frame, the vine's clock advances in
// fixed 1/60 s steps, and the renderer paints what is there. The game moves between
// four screens: title, play, full bloom and game over.
//
// ?seed=N fixes the starting word. ?shot=start|play|bloom|end (with &seed=N) stages
// that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.
import { BEST_KEY, STEP } from './config.js';
import { createRandom } from './random.js';
import { createVine, SCREEN_BLOOM, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './vine.js';
import { createInput } from './input.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';

/** The longest frame the loop catches up on; a longer stall (a hidden tab) is dropped, not replayed. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);
const random = createRandom(seed);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const vine = createVine(random);
const renderer = createRenderer(canvas);
// A debug hook for tests and screenshots: the live vine, readable from the page.
window.__vine = vine;

/** Tiny synthesized blips, no audio files: a correct word chimes, a lost life buzzes. */
let audio = null;
function blip(frequency, seconds, type = 'sine', when = 0) {
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.08, audio.currentTime + when);
    gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + when + seconds);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start(audio.currentTime + when);
    oscillator.stop(audio.currentTime + when + seconds);
  } catch {
    // No audio on this browser: the game plays silent.
  }
}

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name, vine, random);
  let painted = 0;
  function paint() {
    renderer.draw(vine.state, scene.screen, scene.best);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas);
  let screen = SCREEN_TITLE;
  let best = readBest();
  let accumulator = 0;
  let last = performance.now();

  // Screen readers (and anyone watching the page's text) hear the screen changes.
  function announce(message) {
    status.textContent = message;
  }

  function startGame() {
    vine.reset();
    screen = SCREEN_PLAY;
    announce(`Playing. Grow the vine from ${vine.state.seed.toUpperCase()}. ${vine.state.lives} lives.`);
  }

  function endGame(won) {
    screen = won ? SCREEN_BLOOM : SCREEN_OVER;
    if (vine.state.score > best) {
      best = vine.state.score;
      saveBest(best);
    }
    announce(won ? `Full bloom! Score ${vine.state.score}. Best ${best}.` : `Game over. Score ${vine.state.score}. Best ${best}.`);
  }

  function handleActions() {
    const state = vine.state;
    for (const action of input.takeActions()) {
      if (screen === SCREEN_TITLE || screen === SCREEN_BLOOM || screen === SCREEN_OVER) {
        if (action.type === 'confirm' || action.type === 'enter') {
          blip(660, 0.08);
          startGame();
        }
        continue;
      }
      if (screen !== SCREEN_PLAY) continue;
      if (action.type === 'letter') {
        if (state.input.length < vine.targetLength()) {
          state.input += action.ch;
          blip(520, 0.04, 'triangle');
        }
      } else if (action.type === 'backspace') {
        state.input = state.input.slice(0, -1);
      } else if (action.type === 'hint') {
        vine.hint();
        blip(440, 0.08, 'triangle');
      } else if (action.type === 'enter') {
        const before = state.lives;
        const accepted = vine.submit(state.input);
        if (accepted) {
          blip(660, 0.1);
          blip(880, 0.14, 'sine', 0.08);
        } else if (state.lives < before) {
          blip(160, 0.22, 'sawtooth');
        }
      }
    }
  }

  function step() {
    const livesBefore = vine.state.lives;
    vine.tick(STEP);
    if (vine.state.phase === SCREEN_BLOOM) endGame(true);
    else if (vine.state.phase === SCREEN_OVER) endGame(false);
    else if (vine.state.lives < livesBefore) blip(160, 0.22, 'sawtooth');
  }

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    handleActions();
    if (screen === SCREEN_PLAY) {
      while (accumulator >= STEP && screen === SCREEN_PLAY) {
        step();
        accumulator -= STEP;
      }
    } else {
      accumulator = 0;
    }
    renderer.draw(vine.state, screen, best);
  }

  // Leaving the tab pauses the clock rather than letting it run out unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && screen === SCREEN_PLAY) {
      vine.state.timeLeft = Math.max(vine.state.timeLeft, 0);
      accumulator = 0;
    }
  });

  announce('Word Vine. Press Space or click to start.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
