import { game } from '@assets/game';
import { useGameStore } from '@utils/useGameStore';
import style from './TitleBar.module.css';

export const TitleBar = ({ title }: { title: string }) => {
    const done = useGameStore(
        (state) => game.goals.filter((goal) => goal in state.flags).length,
    );

    return (
        <header className={style.bar}>
            <h1>{title.toUpperCase()}</h1>
            <span aria-label={`${done} of ${game.goals.length} words restored`}>
                {done}/{game.goals.length}
            </span>
        </header>
    );
};
