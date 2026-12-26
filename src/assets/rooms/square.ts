import type { Room } from '@type/Game';

export const square: Room = {
    name: 'Square',
    text: (v) =>
        [
            'The square is {=warm} at the edges. It is also ____, and very ____. The {fountain} is a block of ice.',
            'The {square_dragon} is curled around it, watching you with its lips pressed together.',
            'Behind you is the {go:pub|PUB}.',
            v.is('drift_melted') && 'A stream trickles in from the {go:alley|ALLEY}.',
            '(To be continued.)',
        ]
            .filter(Boolean)
            .join(' '),
};
