import type { View } from '@type/Game';

const restored = (view: View, word: string) => (view.is(`${word}_home`) ? `{=${word}}` : '____');

/** The child's song. Its order is the answer to the last puzzle. */
export function song(view: View): string {
    const verse = [
        `${restored(view, 'golden')} the morning,`,
        `${restored(view, 'loud')} the bell,`,
        `${restored(view, 'open')} the gate,`,
        `and ${restored(view, 'warm')} as well.`,
        'Who kept the winter from the door?',
    ];
    return [
        ...verse,
        view.is('glow_home') ? '{=glow} it was, and is once more.' : "We don't say it any more.",
    ].join('\n');
}
