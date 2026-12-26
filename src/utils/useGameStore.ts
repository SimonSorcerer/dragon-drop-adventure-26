import { create } from 'zustand';
import { game } from '@assets/game';
import type { GameState } from '@type/Game';
import { combine, createState, go, look, take } from './engine';

interface Actions {
    look: (thingId: string) => void;
    take: (thingId: string) => void;
    combine: (thingId: string, targetId: string) => void;
    go: (roomId: string) => void;
}

export const useGameStore = create<GameState & Actions>()((set) => ({
    ...createState(game),
    look: (thingId) => set((state) => look(game, state, thingId)),
    take: (thingId) => set((state) => take(game, state, thingId)),
    combine: (thingId, targetId) => set((state) => combine(game, state, thingId, targetId)),
    go: (roomId) => set((state) => go(state, roomId)),
}));
