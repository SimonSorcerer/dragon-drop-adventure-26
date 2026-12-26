import { expect, test } from 'vitest';
import { combine, createState, go, look, roomText, take, viewOf } from '@utils/engine';
import { parseText } from '@utils/parseText';
import type { GameState } from '@type/Game';
import { game } from './game';

const partsOf = (text: string) => parseText(text);
const wordsIn = (state: GameState) =>
    partsOf(roomText(game, state)).flatMap((p) => (p.type === 'thing' ? [p.id] : []));
const exitsIn = (state: GameState) =>
    partsOf(roomText(game, state)).flatMap((p) => (p.type === 'exit' ? [p.roomId] : []));

/** Plays like a person: only touches words that are on screen or in the pack. */
function player() {
    let state = createState(game);
    const reach = (id: string) =>
        expect([...wordsIn(state), ...state.pack], `can reach ${id}`).toContain(id);
    const player = {
        get state() {
            return state;
        },
        look(id: string) {
            reach(id);
            state = look(game, state, id);
        },
        take(id: string) {
            reach(id);
            state = take(game, state, id);
        },
        use(id: string, on: string) {
            reach(id);
            expect(wordsIn(state)).toContain(on);
            state = combine(game, state, id, on);
        },
        go(...roomIds: string[]) {
            for (const roomId of roomIds) {
                expect(exitsIn(state)).toContain(roomId);
                state = go(state, roomId);
            }
        },
        toCave() {
            player.take('pepper');
            player.use('pepper', 'drainpipe');
            player.take('warm');
            player.go('pub');
            player.use('warm', 'hearth');
            player.take('milk');
            player.go('square');
            player.use('warm', 'fountain');
            player.use('milk', 'fountain');
            player.take('golden');
            player.use('golden', 'lamps');
            player.go('lane');
            player.use('golden', 'darkness');
            player.take('feather');
            player.go('tower');
            player.use('feather', 'foot');
            player.take('loud');
            player.use('loud', 'bell');
            player.go('lane', 'square', 'bridge');
            player.use('loud', 'boo');
            player.take('open');
            player.go('square');
            player.use('open', 'shutters');
            player.go('bridge');
            player.use('open', 'gate');
            player.go('lair');
        },
        place(...words: string[]) {
            words.forEach((word, i) => player.use(word, `hollow_${i + 1}`));
        },
    };
    return player;
}

test('the game can be finished', () => {
    const p = player();
    p.toCave();
    p.place('golden', 'loud', 'open', 'warm');
    p.use('glow', 'lair_dragon');
    p.go('bridge', 'square', 'tower', 'square', 'pub', 'alley');
    p.use('last_word', 'sign');
    expect(roomText(game, p.state)).toContain('THE END');
    expect(game.goals.every((goal) => viewOf(p.state).is(goal))).toBe(true);
    expect(p.state.pack).toEqual([]);
});

test('a wrong name gives the words back, and the third one brings a hint', () => {
    const p = player();
    p.toCave();
    p.place('warm', 'golden', 'loud', 'open');
    expect(p.state.message.text).toContain('W... G... L... O');
    expect(p.state.pack).toContain('warm');
    p.place('warm', 'golden', 'loud', 'open');
    expect(p.state.message.text).not.toContain('the morning');
    p.place('warm', 'golden', 'loud', 'open');
    expect(p.state.message.text).toContain('the morning');
});

test('a placed word can be moved to another hollow', () => {
    const p = player();
    p.toCave();
    p.use('golden', 'hollow_3');
    p.use('golden', 'hollow_1');
    expect(wordsIn(p.state)).toContain('hollow_3');
    expect(wordsIn(p.state)).not.toContain('hollow_1');
});

test('a word does nothing elsewhere until it is home', () => {
    const p = player();
    p.use('pepper', 'drainpipe');
    p.take('warm');
    p.use('warm', 'snowdrift');
    expect(exitsIn(p.state)).not.toContain('square');
});

test('looking again moves on to the next line', () => {
    const p = player();
    p.go('pub');
    p.look('innkeeper');
    const first = p.state.message.text;
    p.look('innkeeper');
    expect(p.state.message.text).not.toBe(first);
});

/** Tries everything everywhere, which covers every way to play the game. */
test('no state is broken or a dead end, and no content is unreachable', () => {
    const keyOf = (s: GameState) =>
        [s.roomId, ...[...s.pack].sort(), '|', ...Object.keys(s.flags).sort()].join(' ');
    const seenThings = new Set<string>();
    const cameFrom = new Map<string, Set<string>>();
    const finished: string[] = [];
    const queue = [createState(game)];
    cameFrom.set(keyOf(queue[0]), new Set());

    const check = (text: string) => {
        for (const part of partsOf(text)) {
            if (part.type === 'thing' || part.type === 'restored') {
                if (!game.things[part.id]) throw new Error(`No thing "${part.id}"`);
                seenThings.add(part.id);
            }
            if (part.type === 'exit' && !game.rooms[part.roomId]) {
                throw new Error(`No room "${part.roomId}"`);
            }
            if (part.type === 'text' && /[{}]|undefined/.test(part.text)) {
                throw new Error(`Bad text: ${part.text}`);
            }
        }
    };

    for (let state = queue.pop(); state; state = queue.pop()) {
        const key = keyOf(state);
        const text = roomText(game, state);
        check(text);
        const ids = wordsIn(state);
        if (new Set(ids).size !== ids.length) throw new Error(`Word shown twice: ${text}`);
        if (ids.some((id) => state!.pack.includes(id))) throw new Error(`Also in pack: ${text}`);
        if (state.flags.sign_done) finished.push(key);

        const usable = [...ids.filter((id) => game.things[id].portable), ...state.pack];
        const next = [
            ...ids.map((id) => look(game, state!, id)),
            ...ids.map((id) => take(game, state!, id)),
            ...usable.flatMap((id) =>
                ids.filter((on) => on !== id).map((on) => combine(game, state!, id, on)),
            ),
            ...exitsIn(state).map((roomId) => go(state!, roomId)),
        ];
        for (const after of next) {
            check(after.message.text);
            const afterKey = keyOf(after);
            if (!cameFrom.has(afterKey)) {
                cameFrom.set(afterKey, new Set());
                queue.push(after);
            }
            cameFrom.get(afterKey)!.add(key);
        }
    }

    const canFinish = new Set(finished);
    const back = [...finished];
    for (let key = back.pop(); key; key = back.pop()) {
        for (const before of cameFrom.get(key)!) {
            if (!canFinish.has(before)) {
                canFinish.add(before);
                back.push(before);
            }
        }
    }
    const stuck = [...cameFrom.keys()].filter((key) => !canFinish.has(key));

    expect(finished.length).toBeGreaterThan(0);
    expect(stuck).toEqual([]);
    expect(Object.keys(game.things).filter((id) => !seenThings.has(id))).toEqual([]);
}, 60_000);
