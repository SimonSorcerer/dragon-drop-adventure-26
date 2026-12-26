import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { game } from '@assets/game';
import type { GameState } from '@type/Game';
import { combine, createState, go, look, take } from './engine';

interface Store extends GameState {
    /** False while the intro is on screen. Not saved. */
    started: boolean;
    start: () => void;
    restart: () => void;
    look: (thingId: string) => void;
    take: (thingId: string) => void;
    combine: (thingId: string, targetId: string) => void;
    go: (roomId: string) => void;
}

export const useGameStore = create<Store>()(
    persist(
        (set) => ({
            ...createState(game),
            started: false,
            start: () => set({ started: true }),
            restart: () => set({ ...createState(game), started: false }),
            look: (thingId) => set((state) => look(game, state, thingId)),
            take: (thingId) => set((state) => take(game, state, thingId)),
            combine: (thingId, targetId) =>
                set((state) => combine(game, state, thingId, targetId)),
            go: (roomId) => set((state) => go(state, roomId)),
        }),
        {
            name: 'dragon-drop-save',
            // Raise this when old saves would no longer fit the game's content.
            version: 1,
            partialize: ({ roomId, pack, flags, shown, message }): GameState => ({
                roomId,
                pack,
                flags,
                shown,
                message: { ...message, shake: false },
            }),
        },
    ),
);
