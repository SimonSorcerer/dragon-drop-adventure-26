# Dragon Drop Adventure

A short text adventure where you **drag and drop the words themselves**.

**[Play it in your browser](https://dragon-drop-adventure.vercel.app)**

![The village square, with its missing words restored](docs/screenshot.png)

A dragon has been stealing words from a small village, and the village has been going grey without them. Nothing is warm. Nobody can haggle. You are a travelling merchant with a good coat and too much pepper, and you would like your word back.

About 15 minutes, no typing, works with a mouse, a finger or a keyboard. Your progress is saved in the browser.

## How to play

- **Tap** a highlighted word to look, talk or walk.
- **Drag** a light-coloured word onto another word to use it, or into your pack to keep it.
- With a keyboard: Tab to a word, Enter to look, Space to pick up and drop, arrow keys to move.

You can't get stuck, so try things.

## Run it

Needs Node 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run build` | type-checks, then puts a static site in `dist/`, which can be hosted anywhere |
| `npm run preview` | serves that build locally |
| `npm run lint` | runs ESLint |
| `npx vitest run` | runs the tests once |

The live version is hosted on [Vercel](https://dragon-drop-adventure.vercel.app).

## How it works

React, TypeScript, Vite, [dnd kit](https://dndkit.com) and [zustand](https://zustand.docs.pmnd.rs). The engine knows nothing about dragons: the whole game is content in `src/assets/`.

| Folder | Contents |
| --- | --- |
| `src/assets/` | the game: rooms, things, rules, colours |
| `src/types/` | the types that content is written against |
| `src/utils/` | the engine, the markup parser, saving and dragging |
| `src/components/` | the screen |

A room is text that depends on what has happened:

```ts
export const lane: Room = {
    name: 'Lane',
    text: (v) =>
        v.is('lane_lit')
            ? 'The lane is {=golden} from end to end. Ahead is the {go:tower|BELL TOWER}.'
            : 'The {darkness} begins just past the end of your nose.',
};
```

A rule says what happens when one word lands on another:

```ts
{
    use: 'golden',
    on: 'darkness',
    say: "The dark goes up like a blind. There was nothing in it. There usually isn't.",
    set: ['lane_lit'],
}
```

| Markup | Meaning |
| --- | --- |
| `{darkness}` | a word you can interact with |
| `{go:tower\|BELL TOWER}` | a way out |
| `{=golden}` | a restored word |
| `____` | a missing word |

The tests try every possible move in every possible situation, and fail if any of them leads to a dead end or to broken text.

To tell another story, replace what is in `src/assets/`. [`Game.ts`](src/types/Game.ts) lists everything a game needs, and [`CLAUDE.md`](CLAUDE.md) has the writing guidelines.

The full story, **with every solution**, is in [`docs/STORY_SCRIPT.md`](docs/STORY_SCRIPT.md).

## Licence

© 2026 Matej Janacek, [all rights reserved](LICENSE). You're welcome to play the game and read the code, but please ask before reusing any of it.

The font, [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P), has its own licence, the SIL Open Font License 1.1.
