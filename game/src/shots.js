// The screenshot scenes behind ?shot=start|play|bloom|end. Each one plays the real
// rules forward from a fresh vine for a fixed script, so the frame is what a short
// game really looks like and the same seed always gives the same frame.
import { growChain, SCREEN_BLOOM, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './vine.js';

/**
 * Set the vine to the named scene (start, play, bloom or end; any other name is
 * start) and return the screen to draw over it and the best score to show.
 */
export function stageShot(name, vine, random) {
  const state = vine.state;
  if (name === 'play') {
    vine.reset();
    const chain = growChain(random, state.seed, 7);
    for (const word of chain.slice(1)) vine.submit(word);
    // Leave a word half-typed, the clock half-run, so the frame is mid-game.
    const options = vine.continuations();
    if (options.length > 0) state.input = options[0].slice(0, 3);
    state.timeLeft = state.timeMax * 0.6;
    return { screen: SCREEN_PLAY, best: state.score };
  }
  if (name === 'bloom') {
    vine.reset();
    const chain = growChain(random, state.seed, 10);
    for (const word of chain.slice(1)) vine.submit(word);
    return { screen: SCREEN_BLOOM, best: state.score };
  }
  if (name === 'end') {
    vine.reset();
    const chain = growChain(random, state.seed, 6);
    for (const word of chain.slice(1)) vine.submit(word);
    // Three wrong words, three lives gone, as a hurried player loses them.
    vine.submit('zzzz');
    vine.submit('qqqqq');
    vine.submit('xxxxx');
    return { screen: SCREEN_OVER, best: state.score };
  }
  vine.reset();
  return { screen: SCREEN_TITLE, best: 0 };
}
