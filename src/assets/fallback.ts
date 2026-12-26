import type { Lines, View } from '@type/Game';

const words: Record<string, { home: string; lines: string[] }> = {
    warm: {
        home: 'The word tugs in your hand. It wants to go home first, somewhere heat comes from.',
        lines: [
            "It's a little cosier now. It isn't any more useful.",
            'You warm it. It seems grateful, in its way.',
        ],
    },
    golden: {
        home: 'The word tugs in your hand. It wants to go home first, somewhere above the square.',
        lines: ['It looks expensive for a moment.', 'Very handsome. You resist the urge to sell it.'],
    },
    loud: {
        home: 'The word rattles in your hand. It wants to go home first. It is not far.',
        lines: ["It has nothing to say, and now it's saying it louder.", 'Somewhere, a dog objects.'],
    },
    open: {
        home: 'The word slips towards the square. It wants to go home first, to something shut tight.',
        lines: ['It was as open as it was ever going to be.', 'It opens up a little, emotionally.'],
    },
};

export function fallback(use: string, _on: string, view: View): Lines {
    if (use === 'glow') return 'Not here. You know exactly whose this is.';

    const word = words[use];
    if (word) return view.is(`${use}_home`) ? word.lines : word.home;

    return [
        'You try it. You both feel a bit silly.',
        'No, but you like the way you think.',
        'That would be a waste of good stock.',
    ];
}
