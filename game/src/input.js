// Keyboard and mouse input, with no game rules in it: it turns key presses and
// clicks into actions the boot code drains each frame. The on-screen keyboard's
// geometry lives here too, so the renderer draws exactly what input hit-tests.
import { FIELD, KEYBOARD } from './config.js';

/** Every key on the on-screen keyboard, as logical-pixel rectangles. */
export function keyboardKeys() {
  const keys = [];
  const rowGap = KEYBOARD.keyHeight + 6;
  for (let row = 0; row < KEYBOARD.rows.length; row += 1) {
    const letters = KEYBOARD.rows[row];
    const isLast = row === KEYBOARD.rows.length - 1;
    const width = isLast
      ? KEYBOARD.backWidth + KEYBOARD.enterWidth + letters.length * KEYBOARD.keyWidth + (letters.length + 1) * 6
      : letters.length * KEYBOARD.keyWidth + (letters.length - 1) * 6;
    let x = Math.round((FIELD.width - width) / 2);
    const y = KEYBOARD.top + row * rowGap;
    if (isLast) {
      keys.push({ label: 'BACK', action: 'backspace', x, y, width: KEYBOARD.backWidth, height: KEYBOARD.keyHeight });
      x += KEYBOARD.backWidth + 6;
    }
    for (const ch of letters) {
      keys.push({ label: ch, action: 'letter', ch: ch.toLowerCase(), x, y, width: KEYBOARD.keyWidth, height: KEYBOARD.keyHeight });
      x += KEYBOARD.keyWidth + 6;
    }
    if (isLast) {
      keys.push({ label: 'ENTER', action: 'enter', x, y, width: KEYBOARD.enterWidth, height: KEYBOARD.keyHeight });
    }
  }
  return keys;
}

/** The HINT and SUBMIT buttons on the play screen, as logical-pixel rectangles. */
export function buttonRects() {
  return {
    hint: { x: 620, y: 330, width: 280, height: 54 },
    submit: { x: 920, y: 330, width: 300, height: 54 },
  };
}

export function createInput(canvas) {
  const queue = [];

  function push(action) {
    queue.push(action);
  }

  /** Drain everything queued since the last call. */
  function takeActions() {
    return queue.splice(0, queue.length);
  }

  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    const key = event.key;
    if (/^[a-zA-Z]$/.test(key)) push({ type: 'letter', ch: key.toLowerCase() });
    else if (key === 'Backspace') push({ type: 'backspace' });
    else if (key === 'Enter') push({ type: 'enter' });
    else if (key === ' ' || key === 'Spacebar') {
      push({ type: 'confirm' });
      event.preventDefault();
    } else if (key === 'h' || key === 'H') push({ type: 'hint' });
  });

  canvas.addEventListener('pointerdown', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * FIELD.width;
    const y = ((event.clientY - rect.top) / rect.height) * FIELD.height;
    for (const key of keyboardKeys()) {
      if (x >= key.x && x < key.x + key.width && y >= key.y && y < key.y + key.height) {
        if (key.action === 'letter') push({ type: 'letter', ch: key.ch });
        else push({ type: key.action });
        return;
      }
    }
    const buttons = buttonRects();
    for (const [name, box] of Object.entries(buttons)) {
      if (x >= box.x && x < box.x + box.width && y >= box.y && y < box.y + box.height) {
        push({ type: name === 'hint' ? 'hint' : 'enter' });
        return;
      }
    }
    push({ type: 'confirm' });
  });

  return { takeActions };
}
