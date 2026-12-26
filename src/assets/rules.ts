import type { Rule, View } from '@type/Game';

const warmIsHome = (v: View) => v.is('warm_home');

export const rules: Rule[] = [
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
        say: 'FINE PEPPER FOR SALE? No. It was a grander word than that. You\'re almost sure.',
    },
    {
        use: 'warm',
        on: 'hearth',
        when: (v) => !warmIsHome(v),
        say: 'The word sinks in between the logs. For a moment nothing happens. Then the whole room breathes out.',
        set: ['warm_home'],
    },
    {
        use: 'warm',
        on: 'innkeeper',
        when: (v) => !warmIsHome(v),
        say: 'He looks better for a second, then worse. The word wants to go where the heat comes from.',
    },
    {
        use: 'warm',
        on: 'snowdrift',
        when: warmIsHome,
        say: 'The snowdrift considers its position, and becomes a puddle.',
        set: ['drift_melted'],
    },
    {
        use: 'warm',
        on: 'innkeeper',
        when: warmIsHome,
        say: 'He goes pink and undoes a button. "Steady on," he says.',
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
    {
        use: 'milk',
        on: 'fountain',
        say: 'The milk would only sit on the ice and look foolish.',
    },
];
