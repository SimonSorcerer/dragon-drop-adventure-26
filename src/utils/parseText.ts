export type TextPart =
    | { type: 'text'; text: string }
    | { type: 'gap' }
    | { type: 'thing'; id: string }
    | { type: 'restored'; id: string }
    | { type: 'restart'; label: string }
    | { type: 'exit'; roomId: string; label: string };

export function parseText(text: string): TextPart[] {
    return text
        .split(/(\{[^}]+\}|_{4})/)
        .filter(Boolean)
        .map((token): TextPart => {
            if (token === '____') return { type: 'gap' };
            if (!token.startsWith('{')) return { type: 'text', text: token };

            const body = token.slice(1, -1);
            if (body.startsWith('=')) return { type: 'restored', id: body.slice(1) };
            if (body.startsWith('restart|')) {
                return { type: 'restart', label: body.slice('restart|'.length) };
            }
            if (body.startsWith('go:')) {
                const [roomId, label] = body.slice('go:'.length).split('|');
                return { type: 'exit', roomId, label };
            }
            return { type: 'thing', id: body };
        });
}
