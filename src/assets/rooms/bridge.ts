import type { Room, View } from '@type/Game';
import { join } from '../join';

function company(v: View): string {
    if (v.is('gasped')) return 'A {child} sits on the wall, singing.';
    if (v.is('laughed')) {
        return 'A {bridge_dragon} sits in front of it, looking at the village lights in the water. A {child} is creeping up behind it, whispering "{boo}". Nothing is happening.';
    }
    return 'A {child} sits on the wall, practising a very small "{boo}".';
}

const ending =
    'Words pour over your head, all the way home. The {marker} has shaken off its snow: WELCOME TO {=glow}FORD. The {child} is running in circles, singing. Ahead is the {go:square|SQUARE}.';

export const bridge: Room = {
    name: 'Bridge',
    text: (v) =>
        v.is('glow_home')
            ? ending
            : join(
                  v.is('gate_open')
                      ? 'Across the bridge the gate stands {=open}, and a path climbs to a {go:lair|CAVE}.'
                      : 'A bridge crosses the river to a tall shut {gate}.',
                  company(v),
                  v.is('gasped') &&
                      !v.has('open') &&
                      !v.is('open_home') &&
                      'On the stones lies {open}.',
                  'A {marker} leans in the snow. Behind you is the {go:square|SQUARE}.',
              ),
};
