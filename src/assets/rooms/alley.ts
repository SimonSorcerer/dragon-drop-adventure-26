import type { Room, View } from '@type/Game';
import { join } from '../join';

const ending = (v: View) =>
    v.is('sign_done')
        ? 'Your sign leans on the wall: FINE {=last_word} FOR SALE. Above it a dragon is asleep on the roof, glowing gently, with its nose well away from the drainpipe.\n\nTHE END\n\n{restart|PLAY AGAIN}'
        : join(
              'Your {sign} is where you left it: FINE ____ FOR SALE. {named_dragon} has followed you down.',
              v.has('last_word')
                  ? 'It looks at its feet.'
                  : 'It clears its throat, a little embarrassed, and drops one last word: {last_word}.',
          );

export const alley: Room = {
    name: 'Alley',
    text: (v) =>
        v.is('glow_home')
            ? ending(v)
            : join(
                  v.visited('alley')
                      ? 'The alley behind the pub.'
                      : 'You wake in an alley, under new snow.',
                  'Your {sign} leans on the wall.',
                  !v.is('sneezed') && !v.has('pepper') && 'A pouch of {pepper} has rolled free.',
                  v.is('sneezed')
                      ? 'A {drainpipe} climbs to a dragon-shaped patch of bare roof.'
                      : 'A {drainpipe} climbs to the roof, where a {roof_dragon} is sniffing at the top of it.',
                  v.is('sneezed') &&
                      !v.has('warm') &&
                      !v.is('warm_home') &&
                      'In the snow at your feet lies {warm}.',
                  v.is('drift_melted')
                      ? 'A {=warm} little stream runs down to the {go:square|SQUARE}.'
                      : 'A {snowdrift} blocks the way out.',
                  "The pub's {go:pub|BACK DOOR} is ajar.",
              ),
};
