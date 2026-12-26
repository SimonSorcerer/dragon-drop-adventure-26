import { expect, test } from 'vitest';
import { groupParts } from './groupParts';
import { parseText } from './parseText';

test('splits text into words, exits, restored words and gaps', () => {
    expect(parseText('A {mug}, {=warm} and ____. {go:pub|BACK DOOR}')).toEqual([
        { type: 'text', text: 'A ' },
        { type: 'thing', id: 'mug' },
        { type: 'text', text: ', ' },
        { type: 'restored', id: 'warm' },
        { type: 'text', text: ' and ' },
        { type: 'gap' },
        { type: 'text', text: '. ' },
        { type: 'exit', roomId: 'pub', label: 'BACK DOOR' },
    ]);
});

test('keeps punctuation attached to the word it touches', () => {
    expect(groupParts(parseText('A {mug}, or "{boo}" now'))).toEqual([
        [{ type: 'text', text: 'A' }],
        [{ type: 'text', text: ' ' }],
        [{ type: 'thing', id: 'mug' }, { type: 'text', text: ',' }],
        [{ type: 'text', text: ' ' }],
        [{ type: 'text', text: 'or' }],
        [{ type: 'text', text: ' ' }],
        [{ type: 'text', text: '"' }, { type: 'thing', id: 'boo' }, { type: 'text', text: '"' }],
        [{ type: 'text', text: ' ' }],
        [{ type: 'text', text: 'now' }],
    ]);
});
