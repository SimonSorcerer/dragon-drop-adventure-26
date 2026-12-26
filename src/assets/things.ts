import type { Thing } from '@type/Game';

export const things: Record<string, Thing> = {
    warm: {
        name: 'WARM',
        portable: true,
        colour: { background: '#d7000f', text: '#ffffff' },
        look: (v) =>
            v.is('warm_home')
                ? 'The village has it back, and you still have it. Words are good like that.'
                : 'A word. It glows in your hand and tugs a little, like something that wants to go home.',
    },
    sign: {
        name: 'SIGN',
        look: 'It says "FINE ____ FOR SALE". There was a word in it yesterday. You were proud of that word.',
    },
    pepper: {
        name: 'PEPPER',
        portable: true,
        look: 'Black pepper, best quality. You have plenty. Nobody has ever wanted plenty.',
    },
    drainpipe: {
        name: 'DRAINPIPE',
        look: (v) =>
            v.is('sneezed')
                ? 'It smells strongly of pepper.'
                : 'It runs straight up to the roof. Something at the top is breathing in.',
    },
    roof_dragon: {
        name: 'DRAGON',
        look: 'Large and grey. It holds its mouth very carefully shut, like someone carrying eggs.',
    },
    snowdrift: {
        name: 'SNOWDRIFT',
        look: 'As tall as you are, and better dressed.',
    },
    hearth: {
        name: 'HEARTH',
        look: (v) =>
            v.is('warm_home')
                ? 'The fire crackles like someone enjoying a biscuit.'
                : 'Good dry logs. Even the flames would be cold, if there were any.',
    },
    innkeeper: {
        name: 'INNKEEPER',
        look: (v) =>
            v.is('warm_home')
                ? [
                      '"Take the milk. My gran put a bowl out in the fountain every night. For the ____." He frowns, as if that hole were older than the others.',
                      '"Sent it straight off to sleep. The ____, I mean. Not my gran."',
                  ]
                : [
                      '"C-c-can\'t offer you a ____ bed," he says. "It isn\'t ____. Nothing is."',
                      '"It was the ____ that took it," he says, and looks annoyed with his own mouth.',
                  ],
    },
    mug: {
        name: 'MUG',
        look: 'It would hold a bucket and a half. There was a name on it once, four letters long. Someone has scratched it out.',
    },
    front_door: {
        name: 'FRONT DOOR',
        look: 'Frozen into its frame. The square must be on the other side.',
    },
    milk: {
        name: 'MILK',
        portable: true,
        look: 'Fresh, and very cold.',
    },
    fountain: {
        name: 'FOUNTAIN',
        look: 'Solid ice. The figure in the middle has been worn smooth by hands. It has claws.',
    },
    square_dragon: {
        name: 'DRAGON',
        look: "It doesn't look fierce. It looks as if it's waiting for someone who is late.",
    },
};
