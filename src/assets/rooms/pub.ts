import type { Room } from '@type/Game';

export const pub: Room = {
    name: 'Pub',
    text: (v) =>
        (v.is('warm_home')
            ? [
                  'The pub is {=warm}. Fire mutters in the {hearth}, and the windows have steamed up.',
                  v.has('milk')
                      ? 'The {innkeeper} is down to one coat.'
                      : 'The {innkeeper} is down to one coat, and has put out a jug of {milk}.',
                  'A giant {mug} hangs above the bar.',
                  'The {go:square|FRONT DOOR} drips and swings free.',
              ]
            : [
                  'The pub is as cold as a cellar. The logs in the {hearth} refuse to burn.',
                  'The {innkeeper} stands behind the bar in three coats, under a giant {mug}.',
                  'The {front_door} has frozen shut.',
              ]
        )
            .concat('Out the back is the {go:alley|ALLEY}.')
            .join(' '),
};
