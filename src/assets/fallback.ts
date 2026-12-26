import type { Lines, View } from '@type/Game';

export function fallback(use: string, _on: string, view: View): Lines {
    if (use === 'warm') {
        return view.is('warm_home')
            ? [
                  "It's a little cosier now. It isn't any more useful.",
                  'You warm it. It seems grateful, in its way.',
              ]
            : 'The word tugs in your hand. It wants to go home first, somewhere heat comes from.';
    }
    return [
        'You try it. You both feel a bit silly.',
        'No, but you like the way you think.',
        'That would be a waste of good stock.',
    ];
}
