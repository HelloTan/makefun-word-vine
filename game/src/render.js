// Everything the player sees, drawn on one canvas: the title screen with its rules,
// the play screen with the vine, the clock and the keyboard, and the two endings.
// The playfield is a fixed 1280x720 logical area; the canvas scales to the window.
import { FIELD, FONT, KEYBOARD, PALETTE, VINE } from './config.js';
import { buttonRects, keyboardKeys } from './input.js';
import { SCREEN_BLOOM, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './vine.js';

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

function text(ctx, value, x, y, size, color, weight = 700, align = 'left') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

function leaf(ctx, x, y, size, color, angle = -0.6) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, size, size * 0.45, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function heart(ctx, x, y, size, filled) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 24, size / 24);
  ctx.fillStyle = filled ? PALETTE.danger : '#3a4a3e';
  ctx.beginPath();
  ctx.moveTo(12, 21);
  ctx.bezierCurveTo(2, 13, 0, 8, 3, 4);
  ctx.bezierCurveTo(6, 1, 10, 2, 12, 5);
  ctx.bezierCurveTo(14, 2, 18, 1, 21, 4);
  ctx.bezierCurveTo(24, 8, 22, 13, 12, 21);
  ctx.fill();
  ctx.restore();
}

export function createRenderer(canvas) {
  canvas.width = FIELD.width;
  canvas.height = FIELD.height;
  const ctx = canvas.getContext('2d');

  function backdrop() {
    const gradient = ctx.createLinearGradient(0, 0, 0, FIELD.height);
    gradient.addColorStop(0, '#16241a');
    gradient.addColorStop(1, PALETTE.backdrop);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    // A quiet trellis of dots behind everything.
    ctx.fillStyle = 'rgba(126, 212, 145, 0.07)';
    for (let x = 40; x < FIELD.width; x += 80) {
      for (let y = 40; y < FIELD.height; y += 80) {
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function header(state, best) {
    ctx.fillStyle = PALETTE.panel;
    ctx.fillRect(0, 0, FIELD.width, 64);
    ctx.fillStyle = PALETTE.panelEdge;
    ctx.fillRect(0, 64, FIELD.width, 2);
    leaf(ctx, 52, 32, 14, PALETTE.leaf);
    text(ctx, 'WORD VINE', 76, 34, 30, PALETTE.text, 800);
    text(ctx, `SCORE  ${state.score}`, 640, 34, 28, PALETTE.gold, 800, 'center');
    for (let index = 0; index < VINE.lives; index += 1) {
      heart(ctx, 1000 + index * 34, 20, 26, index < state.lives);
    }
    text(ctx, `BEST ${Math.max(best, state.score)}`, 1240, 34, 20, PALETTE.muted, 700, 'right');
  }

  function vineColumn(state) {
    text(ctx, 'YOUR VINE — each word one letter longer', 40, 96, 20, PALETTE.muted, 700);
    const top = 116;
    const rowHeight = 48;
    // The stem the words hang from.
    ctx.strokeStyle = PALETTE.vineDark;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(56, top + 8);
    ctx.lineTo(56, top + state.chain.length * rowHeight - 8);
    ctx.stroke();
    state.chain.forEach((word, index) => {
      const y = top + index * rowHeight;
      const isLast = index === state.chain.length - 1;
      const width = 120 + word.length * 34;
      ctx.fillStyle = isLast ? '#24402a' : PALETTE.panel;
      ctx.strokeStyle = isLast ? PALETTE.gold : PALETTE.panelEdge;
      ctx.lineWidth = isLast ? 3 : 2;
      roundRect(ctx, 72, y, width, 40, 10);
      ctx.fill();
      ctx.stroke();
      leaf(ctx, 56, y + 20, 10, index % 2 === 0 ? PALETTE.leaf : PALETTE.vine);
      text(ctx, word.toUpperCase(), 88, y + 21, 30, isLast ? PALETTE.gold : PALETTE.text, 800);
      text(ctx, `${word.length}`, 72 + width - 16, y + 21, 20, PALETTE.muted, 700, 'right');
    });
    if (state.phase === SCREEN_PLAY) {
      const y = top + state.chain.length * rowHeight;
      text(ctx, `next: ${state.chain.length + 3} letters`, 72, y + 20, 20, PALETTE.muted, 600);
    }
  }

  function targetPanel(state) {
    const vine = state;
    const length = vine.chain[vine.chain.length - 1].length + 1;
    const letter = vine.chain[vine.chain.length - 1].slice(-1).toUpperCase();
    const options = state.continuationCount ?? 0;
    text(ctx, 'NEXT WORD', 620, 96, 20, PALETTE.muted, 700);
    // The required first letter, big, in a gold ring.
    ctx.fillStyle = '#24402a';
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(680, 150, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    text(ctx, letter, 680, 152, 56, PALETTE.gold, 800, 'center');
    text(ctx, `starts with ${letter}  ·  ${length} letters`, 740, 138, 30, PALETTE.text, 800);
    text(ctx, `${options} possible word${options === 1 ? '' : 's'} in the dictionary`, 740, 172, 22, PALETTE.muted, 600);
    // The clock.
    const fraction = Math.max(0, state.timeLeft / state.timeMax);
    ctx.fillStyle = '#0d140e';
    roundRect(ctx, 620, 208, 600, 18, 9);
    ctx.fill();
    ctx.fillStyle = fraction > 0.35 ? PALETTE.vine : PALETTE.danger;
    if (fraction > 0) {
      roundRect(ctx, 620, 208, Math.max(18, 600 * fraction), 18, 9);
      ctx.fill();
    }
    text(ctx, `${Math.ceil(state.timeLeft)}s`, 1230, 217, 20, PALETTE.text, 700, 'right');
    // The typed word, with placeholders for the letters still missing.
    ctx.fillStyle = PALETTE.input;
    ctx.strokeStyle = PALETTE.inputEdge;
    ctx.lineWidth = 2;
    roundRect(ctx, 620, 244, 600, 68, 12);
    ctx.fill();
    ctx.stroke();
    const typed = state.input.toUpperCase();
    const shown = typed + '_'.repeat(Math.max(0, length - typed.length));
    text(ctx, shown.split('').join(' '), 640, 279, 44, typed ? PALETTE.text : PALETTE.muted, 800);
    // Hint and submit.
    const buttons = buttonRects();
    ctx.fillStyle = PALETTE.key;
    ctx.strokeStyle = PALETTE.keyEdge;
    ctx.lineWidth = 2;
    roundRect(ctx, buttons.hint.x, buttons.hint.y, buttons.hint.width, buttons.hint.height, 10);
    ctx.fill();
    ctx.stroke();
    text(ctx, `HINT  (-${VINE.hintCost})`, buttons.hint.x + buttons.hint.width / 2, buttons.hint.y + 28, 22, PALETTE.text, 700, 'center');
    ctx.fillStyle = PALETTE.gold;
    roundRect(ctx, buttons.submit.x, buttons.submit.y, buttons.submit.width, buttons.submit.height, 10);
    ctx.fill();
    text(ctx, 'SUBMIT  (Enter)', buttons.submit.x + buttons.submit.width / 2, buttons.submit.y + 28, 22, '#1a2b1e', 800, 'center');
    // Feedback and the hint itself.
    if (state.message) {
      const color = state.messageKind === 'good' ? PALETTE.good : state.messageKind === 'bad' ? PALETTE.danger : PALETTE.muted;
      text(ctx, state.message, 620, 420, 24, color, 700);
    }
    if (state.hint) {
      text(ctx, `Hint word: ${state.hint.toUpperCase()}`, 620, 452, 24, PALETTE.gold, 700);
    }
    if (state.streak > 1) {
      text(ctx, `Streak x${Math.min(2, 1 + (state.streak - 1) * 0.1).toFixed(1)}  ·  best streak ${state.bestStreak}`, 620, 484, 22, PALETTE.muted, 600);
    }
  }

  function keyboard() {
    for (const key of keyboardKeys()) {
      ctx.fillStyle = PALETTE.key;
      ctx.strokeStyle = PALETTE.keyEdge;
      ctx.lineWidth = 2;
      roundRect(ctx, key.x, key.y, key.width, key.height, 8);
      ctx.fill();
      ctx.stroke();
      const size = key.label.length > 1 ? 20 : 26;
      text(ctx, key.label, key.x + key.width / 2, key.y + key.height / 2 + 1, size, PALETTE.keyText, 700, 'center');
    }
    text(ctx, 'Type on your keyboard or tap the keys  ·  H for a hint', 640, KEYBOARD.top - 22, 18, PALETTE.muted, 600, 'center');
  }

  /** The chain as tiles in rows of at most four, centred, so a full vine fits. */
  function chainStrip(words, y) {
    const rows = [];
    for (let index = 0; index < words.length; index += 4) rows.push(words.slice(index, index + 4));
    rows.forEach((row, rowIndex) => {
      const rowY = y + rowIndex * 56;
      const total = row.reduce((sum, word) => sum + word.length * 26 + 34, 0) + (row.length - 1) * 40;
      let x = (FIELD.width - total) / 2;
      row.forEach((word) => {
        const width = word.length * 26 + 34;
        ctx.fillStyle = PALETTE.panel;
        ctx.strokeStyle = PALETTE.panelEdge;
        ctx.lineWidth = 2;
        roundRect(ctx, x, rowY, width, 44, 10);
        ctx.fill();
        ctx.stroke();
        text(ctx, word.toUpperCase(), x + 17, rowY + 23, 26, PALETTE.text, 800);
        x += width + 40;
        if (word !== row[row.length - 1]) {
          text(ctx, '›', x - 28, rowY + 23, 30, PALETTE.gold, 800, 'center');
        }
      });
    });
  }

  function drawTitle(state, best) {
    backdrop();
    leaf(ctx, 180, 130, 26, PALETTE.leaf, -0.9);
    leaf(ctx, 1100, 120, 22, PALETTE.vine, 0.7);
    leaf(ctx, 1120, 560, 26, PALETTE.leaf, 0.5);
    leaf(ctx, 160, 580, 20, PALETTE.vine, -0.4);
    text(ctx, 'WORD VINE', 640, 110, 96, PALETTE.text, 800, 'center');
    text(ctx, 'Grow your vine, one word at a time.', 640, 176, 30, PALETTE.gold, 700, 'center');
    // The rules, in one panel the screenshots can carry.
    ctx.fillStyle = PALETTE.panel;
    ctx.strokeStyle = PALETTE.panelEdge;
    ctx.lineWidth = 2;
    roundRect(ctx, 290, 220, 700, 260, 16);
    ctx.fill();
    ctx.stroke();
    text(ctx, 'HOW TO PLAY', 640, 256, 24, PALETTE.gold, 800, 'center');
    const rules = [
      ['1', 'Start from a 3-letter word, then grow: each new word starts'],
      ['', 'with the last letter of the last word.'],
      ['2', 'Each word is exactly ONE letter longer: 3, 4, 5 … up to 10.'],
      ['3', 'Beat the clock, keep your 3 lives. Rare letters (J Q X Z)'],
      ['', 'earn a Golden Leaf bonus. Reach 10 letters: FULL BLOOM!'],
    ];
    let y = 292;
    for (const [number, line] of rules) {
      if (number) text(ctx, number, 330, y, 26, PALETTE.gold, 800);
      text(ctx, line, 360, y, 22, PALETTE.text, 600);
      y += 30;
    }
    text(ctx, 'Keyboard or tap the on-screen keys  ·  H hints at a word (-25 pts)', 640, 452, 20, PALETTE.muted, 600, 'center');
    text(ctx, 'PRESS SPACE OR CLICK TO START', 640, 540, 30, PALETTE.gold, 800, 'center');
    if (best > 0) text(ctx, `Best score: ${best}`, 640, 584, 22, PALETTE.muted, 600, 'center');
    chainStrip(['cat', 'tape', 'eagle', 'engine'], 636);
  }

  function drawPlay(state, best) {
    backdrop();
    header(state, best);
    vineColumn(state);
    targetPanel(state);
    keyboard();
  }

  function drawBloom(state, best) {
    backdrop();
    leaf(ctx, 640, 120, 30, PALETTE.gold, -0.6);
    text(ctx, 'FULL BLOOM!', 640, 200, 84, PALETTE.gold, 800, 'center');
    text(ctx, 'Your vine reached 10 letters. Beautifully grown.', 640, 262, 28, PALETTE.text, 700, 'center');
    chainStrip(state.chain, 300);
    text(ctx, `SCORE  ${state.score}      BEST  ${Math.max(best, state.score)}`, 640, 448, 32, PALETTE.text, 800, 'center');
    text(ctx, `Best streak ${state.bestStreak}  ·  Golden Leaves ${state.goldenCount}`, 640, 494, 24, PALETTE.muted, 600, 'center');
    text(ctx, 'PRESS SPACE OR CLICK TO GROW AGAIN', 640, 568, 28, PALETTE.gold, 800, 'center');
  }

  function drawOver(state, best) {
    backdrop();
    text(ctx, 'The vine withered…', 640, 170, 72, PALETTE.text, 800, 'center');
    text(ctx, 'Three lives gone. The words were there — the clock was faster.', 640, 232, 26, PALETTE.muted, 700, 'center');
    chainStrip(state.chain, 300);
    text(ctx, `SCORE  ${state.score}      BEST  ${Math.max(best, state.score)}`, 640, 400, 32, PALETTE.text, 800, 'center');
    text(ctx, `Longest word ${state.chain[state.chain.length - 1].toUpperCase()} (${state.chain[state.chain.length - 1].length} letters)  ·  Best streak ${state.bestStreak}`, 640, 446, 24, PALETTE.muted, 600, 'center');
    text(ctx, 'PRESS SPACE OR CLICK TO TRY AGAIN', 640, 530, 28, PALETTE.gold, 800, 'center');
  }

  function draw(state, screen, best) {
    if (screen === SCREEN_TITLE) drawTitle(state, best);
    else if (screen === SCREEN_PLAY) drawPlay(state, best);
    else if (screen === SCREEN_BLOOM) drawBloom(state, best);
    else if (screen === SCREEN_OVER) drawOver(state, best);
  }

  return { draw };
}
