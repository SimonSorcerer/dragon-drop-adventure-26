import type { Rule } from '@type/Game';

export const squareRules: Rule[] = [
    {
        use: 'warm',
        on: 'fountain',
        when: (v) => !v.is('thawed'),
        say: 'The ice sighs and slides away. The bowl underneath is clean and warm, and would suit a very large cat.',
        set: ['thawed'],
    },
    {
        use: 'warm',
        on: 'square_dragon',
        say: 'It leans into the warmth for a moment. Then it remembers that it is being fierce.',
    },
    {
        use: 'milk',
        on: 'fountain',
        when: (v) => !v.is('thawed'),
        say: 'The milk would only sit on the ice and look foolish.',
    },
    {
        use: 'milk',
        on: 'fountain',
        say: 'The dragon drinks with its eyes shut. It yawns, right back to the last tooth, and a word rolls out. Then it wakes with a start, and flaps off to the bell tower.',
        set: ['yawned'],
        lose: ['milk'],
    },
    {
        use: 'milk',
        on: 'square_dragon',
        say: 'It looks at the jug, and then at the fountain. It has never drunk from a jug in its life.',
    },
    {
        use: 'golden',
        on: 'lamps',
        when: (v) => !v.is('golden_home'),
        say: 'The first lamp catches, and passes it on to the next. The light runs right round the square.',
        set: ['golden_home'],
        gain: 'golden',
    },
    {
        use: 'loud',
        on: 'fountain',
        when: (v) => v.is('loud_home'),
        say: 'It gurgles like a drain with opinions.',
    },
    {
        use: 'loud',
        on: 'baker',
        say: "She didn't need it. Nobody within a mile needed her to have it.",
    },
    {
        use: 'golden',
        on: 'baker',
        when: (v) => v.is('golden_home'),
        say: 'She looks like one of her own loaves, and takes it as a compliment.',
    },
    {
        use: 'open',
        on: 'baker',
        say: 'You have never met anyone less closed.',
    },
    {
        use: 'open',
        on: 'shutters',
        when: (v) => !v.is('open_home'),
        say: 'All around the square the shutters bang back, one after another, like applause.',
        set: ['open_home'],
        gain: 'open',
        shake: true,
    },
];
