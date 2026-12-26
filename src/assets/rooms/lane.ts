import type { Room } from '@type/Game';
import { join } from '../join';

export const lane: Room = {
    name: 'Lane',
    text: (v) =>
        v.is('lane_lit')
            ? join(
                  'The lane is short and rather pretty, and {=golden} from end to end.',
                  v.has('feather') || v.is('laughed')
                      ? 'A goose has been here, and left a strong impression.'
                      : 'A goose has been here, and left a {feather} and a strong impression.',
                  'At the far end is the {go:tower|BELL TOWER}. Behind you is the {go:square|SQUARE}.',
              )
            : 'There is a lane here. You are taking that on trust. The {darkness} begins just past the end of your nose. Behind you is the {go:square|SQUARE}.',
};
