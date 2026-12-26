import type { Room, View } from '@type/Game';
import { join } from '../join';

const cold = join(
    'The pub is as cold as a cellar. The logs in the {hearth} refuse to burn.',
    'The {innkeeper} stands behind the bar in three coats, under a giant {mug}.',
    'The {front_door} has frozen shut. Out the back is the {go:alley|ALLEY}.',
);

const warm = (v: View) =>
    join(
        'The pub is {=warm}. Fire mutters in the {hearth}.',
        v.is('loud_home') && 'Someone in the corner is telling a very long story.',
        v.has('milk') || v.is('yawned')
            ? 'The {innkeeper} is down to one coat.'
            : 'The {innkeeper} is down to one coat, and has put out a jug of {milk}.',
        'A giant {mug} hangs above the bar.',
        'The {go:square|FRONT DOOR} drips and swings free. Out the back is the {go:alley|ALLEY}.',
    );

const ending =
    'The {innkeeper} has taken down the giant {mug}, and is scratching a name back into it with his tongue between his teeth. Your own sign must still be out in the {go:alley|ALLEY}.';

export const pub: Room = {
    name: 'Pub',
    text: (v) => {
        if (v.is('glow_home')) return ending;
        return v.is('warm_home') ? warm(v) : cold;
    },
};
