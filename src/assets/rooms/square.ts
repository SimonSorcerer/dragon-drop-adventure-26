import type { Room, View } from '@type/Game';
import { join } from '../join';

function mood(v: View): string {
    if (v.is('loud_home')) return 'The square is {=warm} and {=golden} and very {=loud}.';
    if (v.is('golden_home')) return 'The square is {=warm} and {=golden}, and far too quiet.';
    return 'The square is {=warm} at the edges, and otherwise very ____.';
}

function fountain(v: View): string {
    if (v.is('yawned')) return 'The {fountain} chatters over its stones.';
    return v.is('thawed')
        ? 'The {fountain} is thawed and empty. A {square_dragon} is curled around it, lips pressed together.'
        : 'The {fountain} is a block of ice. A {square_dragon} is curled around it, lips pressed together.';
}

const ending =
    'The square is {=warm} and {=golden} and {=loud} and {=open}. Somebody has already put out a bowl of milk by the {fountain}. The {baker} waves a loaf at you. There is time to look in at the {go:tower|BELL TOWER}, or go straight to the {go:pub|PUB}.';

export const square: Room = {
    name: 'Square',
    text: (v) =>
        v.is('glow_home')
            ? ending
            : join(
                  mood(v),
                  fountain(v),
                  v.is('yawned') &&
                      !v.has('golden') &&
                      !v.is('golden_home') &&
                      'On the cobbles lies {golden}.',
                  !v.is('golden_home') && 'The {lamps} are unlit.',
                  v.is('open_home')
                      ? 'Every window is {=open}, and the {baker} leans out to be rude about your coat.'
                      : 'The {shutters} are closed.',
                  `Ways out: {go:lane|LANE}, {go:bridge|BRIDGE}, ${v.is('drift_melted') ? '{go:alley|ALLEY}, ' : ''}{go:pub|PUB}.`,
              ),
};
