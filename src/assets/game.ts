import type { Game } from '@type/Game';
import { fallback } from './fallback';
import { palette } from './palette';
import { alley } from './rooms/alley';
import { bridge } from './rooms/bridge';
import { lair } from './rooms/lair';
import { lane } from './rooms/lane';
import { pub } from './rooms/pub';
import { square } from './rooms/square';
import { tower } from './rooms/tower';
import { rules } from './rules';
import { things } from './things';

export const game: Game = {
    title: 'Dragon Drop Adventure',
    intro: [
        'You came over the hill at dusk with a full pack and a good coat.',
        'You had hoped to sell something. But the baker could only tell you her bread was "very ____", and the innkeeper named a price of "seven ____".',
        "Seven what, he couldn't say.",
        'You slept behind the pub. In the night, something large leaned over you and breathed in.',
    ],
    startLabel: 'WAKE UP',
    resume: {
        text: 'Your pack is where you left it, and so is the village.',
        continueLabel: 'CONTINUE',
        restartLabel: 'START OVER',
    },
    hint: 'Tap a word to look at it. Drag a word to use it, or to put it in your pack.',
    startRoom: 'alley',
    goals: ['warm_home', 'golden_home', 'loud_home', 'open_home', 'glow_home'],
    things,
    rooms: { alley, pub, square, lane, tower, bridge, lair },
    rules,
    fallback,
    palette,
};
