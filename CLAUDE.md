# Dragon Drop Adventure — Claude Instructions

## What this is

A short text adventure where the interaction is **drag and drop**: interactive words sit in the prose, and the player drags one word onto another. The name is a deliberate pun. The story, puzzles and tone are in `docs/STORY_SCRIPT.md`; read it before writing any game content.

Text only: no location images. Two gestures: **tap** a word to look, talk or walk; **drag** a word to use it or put it in the pack.

The code outside `src/assets/` is game-agnostic and must not mention this game's content.

---

## Stack

React 19, TypeScript, Vite, `@dnd-kit/core`, `zustand`, CSS Modules, Vitest.

`npm run dev`, `npm run build`, `npm run lint`, `npx vitest run`

Path aliases (prefer over relative imports): `@` → `src/`, plus `@assets`, `@components`, `@utils`, `@type` for the folders of the same name.

---

## Structure

```
src/
  types/Game.ts          every type: Game, Room, Thing, Rule, GameState, View
  utils/engine.ts        pure functions: look, take, combine, go, roomText
  utils/parseText.ts     prose markup -> parts
  utils/useGameStore.ts  zustand store wrapping the engine
  utils/useWordDrag.ts   drag sensors and drop handling
  utils/usePalette.ts    publishes the game's palette as CSS variables
  components/            Intro, Game, TitleBar, Room, Message, Pack, Prose, Word
  assets/                the game: game.ts, things/, rules/, rooms/, hollows (last puzzle), song, fallback, palette
```

## Writing content

Room text is a string or a function of `View` (`is(flag)`, `has(thingId)`, `visited(roomId)`). Markup:

| Markup | Meaning |
| --- | --- |
| `{pepper}` | interactive word |
| `{go:pub\|BACK DOOR}` | exit |
| `{=warm}` | restored word, highlighted only |
| `____` | missing word |
| `{restart\|PLAY AGAIN}` | starts over |

- A **thing** has a `name` and `look` text. An array of lines is shown one per tap. `portable` things can be dragged.
- A **rule** is "use A on B, when this holds, say this, set or lose that". First match wins; without a match `fallback` answers. Rules are not symmetric.
- A rule that brings a stolen word home needs `gain`, or a word used straight from the ground is lost.
- A thing leaves a room when the room's text stops mentioning it, so check `has()` or a flag there.
- Keep a room to about 50 words, because the type is large.
- `src/assets/game.test.ts` plays the game, and also explores every reachable state to prove there are no dead ends or unused things. Keep flags few, because each one multiplies the states.

---

## Look

8-bit style in Press Start 2P, only at multiples of 8px. The world starts grey, and each restored word brings back a colour via `src/assets/palette.ts`. Stolen words always keep their own colour.

---

## Conventions

- Named exports; CSS Modules; no inline styles except CSS variables fed from game content
- No comments unless the reason is non-obvious
- Components stay under 100 lines; logic goes to a co-located `use<Component>` hook or `src/utils/`
- Extract logic or UI that appears twice
- Ids use `snake_case`

## Saves

Progress is saved in localStorage by `useGameStore`. Raise `version` there when a content change would break old saves, such as renaming a thing, room or flag.

## On hold

`editor/` is a separate app for the previous data format, with its own copy of those types. It still builds, but its output does not work with the current player. The Ramonovo Kouzlo remake, image system and roadmap docs in `docs/` describe earlier plans.

@docs/STORY_SCRIPT.md
