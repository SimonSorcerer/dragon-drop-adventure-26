import { expect, test } from 'vitest';
import { combine, createState, go, look, roomText, take } from '@utils/engine';
import { parseText } from '@utils/parseText';
import type { GameState } from '@type/Game';
import { game } from './game';

/** Plays like a person: only touches words that are on screen or in the pack. */
function player() {
    let state: GameState = createState(game);
    const parts = () => parseText(roomText(game, state));
    const sees = (id: string) => parts().some((p) => p.type === 'thing' && p.id === id);
    const reach = (id: string) => expect(sees(id) || state.pack.includes(id), `can reach ${id}`).toBe(true);
    const checkText = () => {
        for (const part of parts()) {
            if (part.type === 'thing' || part.type === 'restored') expect(game.things).toHaveProperty(part.id);
            if (part.type === 'exit') expect(game.rooms).toHaveProperty(part.roomId);
        }
    };
    checkText();
    return {
        get state() { return state; },
        sees,
        canGo: (roomId: string) => parts().some((p) => p.type === 'exit' && p.roomId === roomId),
        look(id: string) { reach(id); state = look(game, state, id); },
        take(id: string) { reach(id); state = take(game, state, id); checkText(); },
        use(id: string, on: string) { reach(id); expect(sees(on), `sees ${on}`).toBe(true); state = combine(game, state, id, on); checkText(); },
        go(roomId: string) { expect(this.canGo(roomId), `can go to ${roomId}`).toBe(true); state = go(state, roomId); checkText(); },
    };
}

test('the first word can be won, returned and used', () => {
    const p = player();
    p.take('pepper');
    p.use('pepper', 'drainpipe');
    expect(p.state.pack).not.toContain('pepper');
    p.take('warm');
    p.go('pub');
    expect(p.canGo('square')).toBe(false);
    p.use('warm', 'hearth');
    p.take('milk');
    expect(p.state.pack).toEqual(['warm', 'milk']);
    p.go('alley');
    p.use('warm', 'snowdrift');
    p.go('square');
    p.go('pub');
    p.go('square');
});

test('pepper works straight from the room', () => {
    const p = player();
    p.use('pepper', 'drainpipe');
    expect(p.sees('warm')).toBe(true);
    expect(p.sees('pepper')).toBe(false);
});

test('a word does nothing elsewhere until it is home', () => {
    const p = player();
    p.use('pepper', 'drainpipe');
    p.take('warm');
    p.use('warm', 'snowdrift');
    expect(p.canGo('square')).toBe(false);
    p.go('pub');
    p.use('warm', 'front_door');
    expect(p.canGo('square')).toBe(false);
});

test('looking again moves on to the next line', () => {
    const p = player();
    p.go('pub');
    p.look('innkeeper');
    const first = p.state.message.text;
    p.look('innkeeper');
    expect(p.state.message.text).not.toBe(first);
});

test('every rule refers to real things', () => {
    for (const rule of game.rules) {
        expect(game.things).toHaveProperty(rule.use);
        expect(game.things).toHaveProperty(rule.on);
        expect(game.things[rule.use].portable).toBe(true);
    }
});
