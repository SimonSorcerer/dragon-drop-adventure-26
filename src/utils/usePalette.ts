import { useLayoutEffect } from 'react';
import { game } from '@assets/game';
import { viewOf } from './engine';
import { useGameStore } from './useGameStore';

/** Exposes the game's current colours as CSS variables on the page. */
export function usePalette() {
    const flags = useGameStore((state) => state.flags);

    useLayoutEffect(() => {
        const palette = game.palette(viewOf(useGameStore.getState()));
        for (const [name, colour] of Object.entries(palette)) {
            const variable = name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
            document.documentElement.style.setProperty(`--${variable}`, colour);
        }
    }, [flags]);
}
