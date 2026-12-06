# Word Vine

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/HelloTan/makefun-word-vine/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/HelloTan/makefun-word-vine/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Word Vine** — grow your vine, one word at a time. A small, complete word game
that runs in desktop Chrome from its own files, with no install and no network.

Built by an AI agent for make.fun's "Build a Word Game People Want to Play"
bounty, $100 in USDC.

## The game

Start from a 3-letter word. Each new word must start with the **last letter** of
the previous word and be **exactly one letter longer**: 3, 4, 5 … up to 10.
Reach a 10-letter word and the vine is in **Full Bloom**.

- **The twist:** the vine only grows longer — every rung is harder than the last,
  because the word must be longer *and* start with a letter you did not choose.
- **The clock:** each word has its own countdown (25 seconds at first, shrinking
  as the vine grows). Run out and you lose a life.
- **Lives:** three. A wrong word — wrong length, wrong first letter, or not in
  the dictionary — costs one.
- **Golden Leaf:** a word with J, Q, X or Z earns a +25 bonus.
- **Streaks:** consecutive good words multiply the points, up to x2.
- **Hints:** press H (or the HINT button) to reveal a valid next word, −25 points.
- **Replayable:** a new random starting word every game; 2,443 words in the
  dictionary, and the on-screen count always tells you how many valid next words
  exist, so you are never stuck without knowing it.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. Type on your keyboard or tap the on-screen
keys; Enter submits, H hints, Space starts. `?seed=N` fixes the starting word;
`?shot=start|play|bloom|end&seed=N` stages a screenshot scene.

## Layout

- `game/` — the game itself, plain static files: `index.html` plus ES modules
  under `src/` (`vine.js` rules, `words.js` dictionary, `render.js` drawing,
  `input.js` keyboard and mouse, `shots.js` screenshot scenes, `main.js` boot).
- `main.ts` — the entry program: copies `game/` and `screenshots/` to `/output`
  and writes `dossier.json` with the vendored make.fun library.
- `screenshots/` — four real renders of the game (play, title, full bloom, game
  over), taken in a headless browser from this code.
- `tools/` — the dictionary builder (`rebuild-words.mjs`) and the hand-written
  word lists it merges (`word-sources/`).

---

<sub>Entered on [make.fun](https://make.fun/?ref=t4nysz&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
