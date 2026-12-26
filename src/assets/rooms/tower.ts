import type { Room, View } from '@type/Game';
import { join } from '../join';

function scene(v: View): string {
    if (v.is('loud_home')) {
        return 'The great {bell} hums to itself, still pleased. From up here you can hear the whole village talking at once.';
    }
    if (v.is('laughed')) {
        return join(
            'The great {bell} swings without a sound, and without a dragon.',
            !v.has('loud') && 'On the floorboards lies {loud}.',
        );
    }
    return 'A {tower_dragon} is wound around the great {bell}, three times and a bit. The bell swings without a sound. One {foot} hangs over the beam, pink underneath.';
}

const ending =
    'The {bell} is still humming. The words around its rim are whole again: FOR {=glow}, WHO KEPT US THROUGH THE WINTER. Below is the {go:square|SQUARE}.';

export const tower: Room = {
    name: 'Bell tower',
    text: (v) =>
        v.is('glow_home')
            ? ending
            : join(
                  scene(v),
                  'There are {inscription} cast into the rim. Below is the {go:lane|LANE}.',
              ),
};
