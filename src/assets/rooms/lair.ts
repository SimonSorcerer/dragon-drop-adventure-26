import type { Room } from '@type/Game';
import { hollows } from '../hollows';
import { join } from '../join';

export const lair: Room = {
    name: 'Cave',
    text: (v) => {
        if (v.is('glow_home')) {
            return 'The cave is full of light. {named_dragon} blinks at you, astonished at itself. Along the walls, all the stolen words are starting to stir, like birds. It is time to walk {go:bridge|DOWN}.';
        }
        if (v.is('name_found')) {
            return join(
                'The cave is very quiet. The {lair_dragon} is holding its breath.',
                !v.has('glow') && 'In the stone, four letters have become one word: {glow}.',
                'Below is the {go:bridge|BRIDGE}.',
            );
        }
        return join(
            'It is a small cave, and tidy. Stolen {hoard} line the walls, sorted by size.',
            'The {lair_dragon} has its mouth closed, because there is nothing left in it.',
            `At its feet are four hollows: ${hollows.text(v)}. Below is the {go:bridge|BRIDGE}.`,
        );
    },
};
