import { Game } from '@components/game/Game';
import { Intro } from '@components/intro/Intro';
import { useGameStore } from '@utils/useGameStore';
import { usePalette } from '@utils/usePalette';
import style from './App.module.css';

export const App = () => {
    const started = useGameStore((state) => state.started);
    usePalette();

    return (
        <main className={style.screen} data-started={started}>
            {started ? <Game /> : <Intro />}
        </main>
    );
};
