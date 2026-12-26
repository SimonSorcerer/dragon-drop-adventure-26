import type { TextPart } from './parseText';

/** Groups words with the punctuation that touches them, so a line can't break in between. */
export function groupParts(parts: TextPart[]): TextPart[][] {
    const groups: TextPart[][] = [[]];
    for (const part of parts) {
        if (part.type !== 'text') {
            groups.at(-1)!.push(part);
            continue;
        }
        for (const text of part.text.split(/(\s+)/).filter(Boolean)) {
            if (/^\s/.test(text)) groups.push([{ type: 'text', text }], []);
            else groups.at(-1)!.push({ type: 'text', text });
        }
    }
    return groups.filter((group) => group.length > 0);
}
