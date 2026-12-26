import type { Rule } from '@type/Game';

export const pubRules: Rule[] = [
    {
        use: 'warm',
        on: 'hearth',
        when: (v) => !v.is('warm_home'),
        say: 'The word sinks in between the logs. For a moment nothing happens. Then the whole room breathes out.',
        set: ['warm_home'],
        gain: 'warm',
    },
    {
        use: 'warm',
        on: 'innkeeper',
        when: (v) => !v.is('warm_home'),
        say: 'He looks better for a second, then worse. The word wants to go where the heat comes from.',
    },
    {
        use: 'warm',
        on: 'innkeeper',
        say: 'He goes pink and undoes a button. "Steady on," he says.',
    },
    {
        use: 'golden',
        on: 'mug',
        when: (v) => v.is('golden_home'),
        say: 'The scratches shine. You can almost make out the first letter. It might be a G.',
    },
    {
        use: 'golden',
        on: 'innkeeper',
        when: (v) => v.is('golden_home'),
        say: 'He shines like a trophy. He checks himself in the back of a spoon and stands up a little straighter.',
    },
    {
        use: 'open',
        on: 'innkeeper',
        when: (v) => v.is('open_home'),
        say: 'He tells you about his feet. You close him again as politely as you can.',
    },
    {
        use: 'milk',
        on: 'innkeeper',
        say: '"It\'s not for me," he says, and then can\'t tell you who it\'s for.',
    },
    {
        use: 'milk',
        on: 'hearth',
        say: "By the time you'd carried it anywhere it would be cold again. Better to warm it where it will be drunk.",
    },
    {
        use: 'milk',
        on: 'mug',
        say: 'You would need a cow. Possibly two.',
    },
];
