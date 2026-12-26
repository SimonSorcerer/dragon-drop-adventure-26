import type { Game, GameState, Lines, View } from '@type/Game';

export function createState(game: Game): GameState {
    return {
        roomId: game.startRoom,
        pack: [],
        flags: {},
        shown: {},
        message: { id: 0, text: game.hint },
    };
}

export function viewOf(state: GameState): View {
    return {
        is: (flag) => flag in state.flags,
        has: (thingId) => state.pack.includes(thingId),
        visited: (roomId) => `visited:${roomId}` in state.flags,
    };
}

export function roomText(game: Game, state: GameState): string {
    const { text } = game.rooms[state.roomId];
    return typeof text === 'string' ? text : text(viewOf(state));
}

function withFlags(state: GameState, flags: string[] = []): GameState['flags'] {
    return {
        ...state.flags,
        ...Object.fromEntries(flags.map((flag) => [flag, true as const])),
    };
}

function say(state: GameState, text: string, shake = false): GameState {
    return { ...state, message: { id: state.message.id + 1, text, shake } };
}

function sayNext(state: GameState, lines: Lines): GameState {
    const list = typeof lines === 'string' ? [lines] : lines;
    const key = list[0];
    const count = state.shown[key] ?? 0;
    return say(
        { ...state, shown: { ...state.shown, [key]: count + 1 } },
        list[count % list.length],
    );
}

export function look(game: Game, state: GameState, thingId: string): GameState {
    const { look } = game.things[thingId];
    return sayNext(state, typeof look === 'function' ? look(viewOf(state)) : look);
}

export function take(game: Game, state: GameState, thingId: string): GameState {
    if (!game.things[thingId].portable || state.pack.includes(thingId)) return state;
    return say(
        { ...state, pack: [...state.pack, thingId] },
        `You put ${game.things[thingId].name} in your pack.`,
    );
}

export function combine(game: Game, state: GameState, thingId: string, targetId: string): GameState {
    const view = viewOf(state);
    const rule = game.rules.find(
        (r) => r.use === thingId && r.on === targetId && (!r.when || r.when(view)),
    );
    if (!rule) return sayNext(state, game.fallback(thingId, targetId, view));

    return say(
        {
            ...state,
            flags: withFlags(state, rule.set),
            pack: state.pack.filter((id) => !rule.lose?.includes(id)),
        },
        rule.say,
        rule.shake,
    );
}

export function go(state: GameState, roomId: string): GameState {
    return say(
        { ...state, roomId, flags: withFlags(state, [`visited:${state.roomId}`]) },
        '',
    );
}
