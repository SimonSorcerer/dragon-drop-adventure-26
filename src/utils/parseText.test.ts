import { expect, test } from 'vitest';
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
