import { useState } from 'react';
import { Game } from '@components/game/Game';
import { Intro } from '@components/intro/Intro';
import { usePalette } from '@utils/usePalette';
import style from './App.module.css';

export const App = () => {
    const [started, setStarted] = useState(false);
    usePalette();

    return (
        <main className={style.screen} data-started={started}>
            {started ? <Game /> : <Intro onStart={() => setStarted(true)} />}
        </main>
    );
};
