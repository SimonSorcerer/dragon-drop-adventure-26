import type { Rule } from '@type/Game';

export const alleyRules: Rule[] = [
    {
        use: 'pepper',
        on: 'drainpipe',
        say: 'A long sniff. A longer silence. Then a sneeze that shakes the snow off the roof. A word lands at your feet. The dragon looks appalled, and flees.',
        set: ['sneezed'],
        lose: ['pepper'],
        shake: true,
    },
    {
        use: 'pepper',
        on: 'roof_dragon',
        say: 'You throw a pinch at the roof. It comes back down. You sneeze. Nothing falls out of you, which is a relief.',
    },
    {
        use: 'pepper',
        on: 'sign',
        say: "FINE PEPPER FOR SALE? No. It was a grander word than that. You're almost sure.",
    },
    {
        use: 'warm',
        on: 'snowdrift',
        when: (v) => v.is('warm_home'),
        say: 'The snowdrift considers its position, and becomes a puddle.',
        set: ['drift_melted'],
    },
    {
        use: 'golden',
        on: 'sign',
        when: (v) => v.is('golden_home'),
        say: 'FINE GOLDEN FOR SALE. Golden what? That is how merchants get chased.',
    },
    {
        use: 'loud',
        on: 'sign',
        when: (v) => v.is('loud_home'),
        say: 'FINE LOUD FOR SALE. The village has just stocked up.',
    },
    {
        use: 'open',
        on: 'sign',
        when: (v) => v.is('open_home'),
        say: 'FINE OPEN FOR SALE. It is the closest you have ever been to owning a shop.',
    },
    {
        use: 'last_word',
        on: 'sign',
        say: '"Sorry," says Glow. "It made my nose itch."',
        set: ['sign_done'],
        lose: ['last_word'],
    },
    {
        use: 'last_word',
        on: 'named_dragon',
        say: '"No, thank you," says Glow, backing away.',
    },
];
