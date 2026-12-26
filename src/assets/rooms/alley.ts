import type { Room } from '@type/Game';

export const alley: Room = {
    name: 'Alley',
    text: (v) =>
        [
            v.visited('alley')
                ? 'The alley behind the pub.'
                : 'You wake in an alley, under new snow.',
            'Your {sign} leans on the wall.',
            !v.is('sneezed') && !v.has('pepper') && 'A pouch of {pepper} has rolled free.',
            v.is('sneezed')
                ? 'A {drainpipe} climbs to a dragon-shaped patch of bare roof.'
                : 'A {drainpipe} climbs to the roof, where a {roof_dragon} is sniffing at the top of it.',
            v.is('sneezed') && !v.has('warm') && 'In the snow at your feet lies {warm}.',
            v.is('drift_melted')
                ? 'A {=warm} little stream runs down to the {go:square|SQUARE}.'
                : 'A {snowdrift} blocks the way out.',
            "The pub's {go:pub|BACK DOOR} is ajar.",
        ]
            .filter(Boolean)
            .join(' '),
};
