import type { Thing } from '@type/Game';

export const village: Record<string, Thing> = {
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
    snowdrift: {
        name: 'SNOWDRIFT',
        look: 'As tall as you are, and in no hurry to leave.',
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
        look: (v) => {
            if (v.is('glow_home')) {
                return '"Seven pence!" he says at once. "The bed. It was seven pence. But not for you."';
            }
            if (v.is('yawned')) {
                return [
                    '"It drank the milk?" He has to sit down. "Nobody\'s done that since my gran."',
                    '"She used to say goodnight to it. By name." He opens his mouth, and nothing is in it.',
                ];
            }
            return v.is('warm_home')
                ? [
                      '"Take the milk. My gran put a bowl out in the fountain every night. For the ____." He frowns, as if that hole were older than the others.',
                      '"Sent it straight off to sleep. The ____, I mean. Not my gran."',
                  ]
                : [
                      '"C-c-can\'t offer you a ____ bed," he says. "It isn\'t ____. Nothing is."',
                      '"It was the ____ that took it," he says, and looks annoyed with his own mouth.',
                  ];
        },
    },
    mug: {
        name: 'MUG',
        look: (v) =>
            v.is('glow_home')
                ? 'It says {=glow}. The last letter is a bit squashed.'
                : 'It would hold a bucket and a half. There was a name on it once, four letters long. Someone has scratched it out.',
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
        look: (v) => {
            if (v.is('glow_home')) return 'The plaque reads {=glow}. The stone claws look pleased.';
            return v.is('thawed')
                ? 'The stone figure in the middle has been worn smooth by hands. It has claws. The plaque says "G", and the rest is gone.'
                : 'Solid ice, right down to the bowl. The figure in the middle has claws.';
        },
    },
    lamps: {
        name: 'LAMPS',
        look: 'Somebody lights them every evening. They burn grey, and give up.',
    },
    shutters: {
        name: 'SHUTTERS',
        look: (v) =>
            v.is('loud_home')
                ? 'Everyone is shouting to each other through them. Nobody can get them to budge.'
                : 'Shut tight, all the way round. Behind one of them, someone is being quiet.',
    },
    baker: {
        name: 'BAKER',
        look: (v) =>
            v.is('glow_home')
                ? '"CRUSTY!" she shouts. "My bread is very CRUSTY! I\'ve been trying to tell you since Tuesday!"'
                : [
                      '"That coat looks as if it lost a fight with a sheep!"',
                      '"My bread is still very ____," she adds, with dignity.',
                  ],
    },
};
