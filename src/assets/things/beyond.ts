import type { Thing } from '@type/Game';
import { song } from '../song';

export const beyond: Record<string, Thing> = {
    darkness: {
        name: 'DARKNESS',
        look: 'You take four brave steps and meet a wall.',
    },
    feather: {
        name: 'FEATHER',
        portable: true,
        look: 'Long, white and extremely ticklish. You tested it on your own chin.',
    },
    bell: {
        name: 'BELL',
        look: (v) =>
            v.is('loud_home')
                ? 'You can feel it in your teeth. It is having a lovely day.'
                : 'It swings and swings. It looks like someone shouting behind a window.',
    },
    inscription: {
        name: 'WORDS',
        look: '"FOR ____, WHO KEPT US THROUGH THE WINTER." The edges of the gap are smooth. It is much older than the others.',
    },
    gate: {
        name: 'GATE',
        look: 'Twice your height, and shut. Beyond it a path goes up the hill.',
    },
    marker: {
        name: 'MARKER',
        look: (v) =>
            v.is('glow_home')
                ? 'You read it out loud, just to hear it.'
                : '"WELCOME TO ____FORD." The village was named after somebody.',
    },
    boo: {
        name: 'BOO',
        look: 'It\'s a good "boo". It just isn\'t big enough yet.',
    },
    child: {
        name: 'CHILD',
        look: (v) => {
            if (v.is('glow_home')) return song(v);
            if (v.is('gasped')) {
                return [song(v), '"Maybe nobody ever asked it what it wants," they say.'];
            }
            return [
                '"I\'m going to scare it, so it goes home. It only comes here to look."',
                '"Has anyone asked it what it wants? I asked Mum. She went all ____."',
                song(v),
            ];
        },
    },
    hoard: {
        name: 'WORDS',
        look: 'BUTTER. THURSDAY. SEVENPENCE. COUSIN. Every one of them has been dusted.',
    },
};
