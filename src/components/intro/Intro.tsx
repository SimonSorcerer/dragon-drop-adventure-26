import { game } from '@assets/game';
import { Prose } from '@components/prose/Prose';
import { TitleBar } from '@components/titleBar/TitleBar';
import style from './Intro.module.css';

export const Intro = ({ onStart }: { onStart: () => void }) => (
    <>
        <TitleBar title={game.title} />
        <div className={style.lines}>
            {game.intro.map((line) => (
                <p key={line}>
                    <Prose text={line} />
                </p>
            ))}
        </div>
        <button type='button' className={style.start} onClick={onStart} autoFocus>
            {game.startLabel}
        </button>
    </>
);
