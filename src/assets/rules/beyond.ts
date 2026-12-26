import type { Rule } from '@type/Game';

export const beyondRules: Rule[] = [
    {
        use: 'golden',
        on: 'darkness',
        when: (v) => v.is('golden_home'),
        say: "The dark goes up like a blind. There was nothing in it. There usually isn't.",
        set: ['lane_lit'],
    },
    {
        use: 'warm',
        on: 'darkness',
        say: 'Now it is a warm dark, which is somehow worse.',
    },
    {
        use: 'feather',
        on: 'foot',
        say: 'The dragon holds out for almost four seconds. Then it laughs, creakily, out of practice, and a word hits the floor with a clang. It flees through the roof towards the bridge, hiccuping.',
        set: ['laughed'],
        lose: ['feather'],
        shake: true,
    },
    {
        use: 'feather',
        on: 'tower_dragon',
        say: 'You tickle a scale. It is like tickling a roof. You need somewhere softer.',
    },
    {
        use: 'feather',
        on: 'bell',
        say: 'It does not laugh. It would like to.',
    },
    {
        use: 'warm',
        on: 'foot',
        say: 'The toes curl. The mouth stays shut.',
    },
    {
        use: 'golden',
        on: 'bell',
        say: 'It was always a handsome bell. Now it knows.',
    },
    {
        use: 'loud',
        on: 'bell',
        when: (v) => !v.is('loud_home'),
        say: 'The bell swings, and this time the sound arrives. Below you doors bang, dogs bark, and the whole village starts to talk at once.',
        set: ['loud_home'],
        gain: 'loud',
        shake: true,
    },
    {
        use: 'open',
        on: 'bell',
        say: "Bells are already open. That's most of what they are.",
    },
    {
        use: 'loud',
        on: 'boo',
        when: (v) => v.is('loud_home'),
        say: '"BOO!" The river stops. The dragon gasps, a word falls out, and it goes straight over the gate and up the hill. The child is delighted, and then isn\'t. "It looked sad," they say.',
        set: ['gasped'],
        shake: true,
    },
    {
        use: 'loud',
        on: 'child',
        say: 'They were managing perfectly well without it.',
    },
    {
        use: 'warm',
        on: 'bridge_dragon',
        say: 'Its shoulders come down a little. It still does not turn round.',
    },
    {
        use: 'golden',
        on: 'child',
        when: (v) => v.is('golden_home'),
        say: 'Their eyes light up first. The rest of them follows.',
    },
    {
        use: 'open',
        on: 'child',
        say: 'They tell you everything they had for breakfast.',
    },
    {
        use: 'open',
        on: 'gate',
        when: (v) => v.is('open_home'),
        say: 'The gate swings back without a creak, as if it had been wanting to.',
        set: ['gate_open'],
    },
    {
        use: 'glow',
        on: 'lair_dragon',
        say: 'You give it back. The dragon says it once, quietly, to see if it fits. Then again. And then, from somewhere under its ribs, for the first time in a hundred winters, it does.',
        set: ['glow_home'],
        lose: ['glow'],
    },
];
