import type { Thing, View } from '@type/Game';

const lookOf = (word: string, caught: string) => (view: View) =>
    view.is(`${word}_home`)
        ? 'The village has it back, and you still have it. Words are good like that.'
        : caught;

export const words: Record<string, Thing> = {
    warm: {
        name: 'WARM',
        portable: true,
        colour: { background: '#d7000f', text: '#ffffff' },
        look: lookOf('warm', 'A word. It glows in your hand and tugs a little, like something that wants to go home.'),
    },
    golden: {
        name: 'GOLDEN',
        portable: true,
        colour: { background: '#ffe600', text: '#000000' },
        look: lookOf('golden', 'It lights up your fingers. It would look better a little higher up.'),
    },
    loud: {
        name: 'LOUD',
        portable: true,
        colour: { background: '#c800be', text: '#ffffff' },
        look: lookOf('loud', 'It buzzes like a wasp in a jug. Something nearby has been missing it.'),
    },
    open: {
        name: 'OPEN',
        portable: true,
        colour: { background: '#00802a', text: '#ffffff' },
        look: lookOf('open', 'It keeps slipping out of your fist. It wants to be back in the square.'),
    },
    glow: {
        name: 'GLOW',
        portable: true,
        colour: {
            background: 'linear-gradient(90deg, #ffe600 1.28em, #ff6cf4 1.28em 2.28em, #35d463 2.28em 3.28em, #ff6a5c 3.28em)',
            text: '#000000',
        },
        look: "Golden, loud, open and warm, all at once. It was never yours, and you'd know it anywhere.",
    },
    last_word: {
        name: 'PEPPER',
        portable: true,
        look: 'Oh. It was pepper after all.',
    },
};
