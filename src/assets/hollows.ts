import type { Rule, Thing, View } from '@type/Game';
import { song } from './song';

/** The last puzzle: put the four words into the four hollows, in the right order. */
const ANSWER = ['golden', 'loud', 'open', 'warm'];

const hollow = (index: number) => `hollow_${index + 1}`;
const holds = (index: number, word: string) => `${hollow(index)}:${word}`;
const everyFlag = ANSWER.flatMap((_, index) => ANSWER.map((word) => holds(index, word)));

const wordIn = (view: View, index: number) => ANSWER.find((word) => view.is(holds(index, word)));

/** The row of words as it would be after dropping `word` into hollow `index`. */
function rowAfter(view: View, word: string, index: number): (string | undefined)[] {
    return ANSWER.map((_, i) => {
        if (i === index) return word;
        const current = wordIn(view, i);
        return current === word ? undefined : current;
    });
}

const spell = (row: (string | undefined)[]) =>
    row.map((word) => word?.charAt(0).toUpperCase()).join('... ');

function rulesFor(word: string, index: number): Rule[] {
    const target = { use: word, on: hollow(index) };
    const row = (view: View) => rowAfter(view, word, index);

    return [
        {
            ...target,
            when: (v) => row(v).every((placed, i) => placed === ANSWER[i]),
            say: 'The dragon reads the first letters. "G... L... O..." It stops. The letters lift out of the stone, and lean together.',
            set: ['name_found'],
            unset: everyFlag,
            lose: ANSWER,
            shake: true,
        },
        {
            ...target,
            when: (v) => row(v).every(Boolean),
            say: (v) =>
                v.is('wrong_2')
                    ? `"${spell(row(v))}? No," says the dragon. Down the hill, you can hear the child:\n${song(v)}`
                    : `The dragon reads the first letters aloud. "${spell(row(v))}? No," it says kindly. "But it's a nice noise." It hands the words back.`,
            set: (v) => [v.is('wrong_1') ? 'wrong_2' : 'wrong_1'],
            unset: everyFlag,
        },
        {
            ...target,
            say: 'It fits as if it had been there before. The dragon leans closer.',
            set: [holds(index, word)],
            unset: ANSWER.map((_, i) => holds(i, word)).filter((flag) => flag !== holds(index, word)),
        },
    ];
}

const things: Record<string, Thing> = Object.fromEntries(
    ANSWER.map((_, index) => [
        hollow(index),
        {
            name: '\u00a0?\u00a0',
            look: 'A hollow, worn into the stone by something set down again and again. It is about the size of a word.',
        },
    ]),
);

export const hollows = {
    things,
    rules: ANSWER.flatMap((word) => ANSWER.flatMap((_, index) => rulesFor(word, index))),
    text: (view: View) =>
        ANSWER.map((_, index) => {
            const word = wordIn(view, index);
            return word ? `{=${word}}` : `{${hollow(index)}}`;
        }).join(' '),
};
