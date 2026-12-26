import type { Thing } from '@type/Game';

export const dragon: Record<string, Thing> = {
    roof_dragon: {
        name: 'DRAGON',
        look: 'Large and grey. It holds its mouth very carefully shut, like someone carrying eggs.',
    },
    square_dragon: {
        name: 'DRAGON',
        look: (v) =>
            v.is('thawed')
                ? 'It sniffs the empty bowl, and gives you a look full of old habits.'
                : "It doesn't look fierce. It looks as if it's waiting for someone who is late.",
    },
    tower_dragon: {
        name: 'DRAGON',
        look: 'It has its ear against the bell. It seems to be listening for something.',
    },
    foot: {
        name: 'FOOT',
        look: 'Surprisingly soft, for a dragon.',
    },
    bridge_dragon: {
        name: 'DRAGON',
        look: 'It is looking at the lit windows, the way you look at a party you were not asked to.',
    },
    lair_dragon: {
        name: 'DRAGON',
        look: (v) =>
            v.is('name_found')
                ? 'It is looking at the word, and trying very hard not to hope.'
                : [
                      '"I looked in all of them," it says. Its voice is rusty. "They used to call me something, when they put the milk out."',
                      '"Then they were frightened, and they stopped. And then I couldn\'t remember it either."',
                      '"It was short. Four letters. One for each thing I kept for them."',
                  ],
    },
    named_dragon: {
        name: 'GLOW',
        colour: { background: '#ff8a1f', text: '#000000' },
        look: 'It is lit from the inside, like a window with someone home.',
    },
};
