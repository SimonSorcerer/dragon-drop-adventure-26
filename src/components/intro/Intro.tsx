import { game } from '@assets/game';
import { Prose } from '@components/prose/Prose';
import { TitleBar } from '@components/titleBar/TitleBar';
import { useGameStore } from '@utils/useGameStore';
import style from './Intro.module.css';

export const Intro = () => {
    const hasSave = useGameStore((state) => state.message.id > 0);
    const start = useGameStore((state) => state.start);
    const restart = useGameStore((state) => state.restart);
    const { continueLabel, restartLabel, text } = game.resume;

    return (
        <>
            <TitleBar title={game.title} />
            <div className={style.lines}>
                {(hasSave ? [text] : game.intro).map((line) => (
                    <p key={line}>
                        <Prose text={line} />
                    </p>
                ))}
            </div>
            <div className={style.buttons}>
                <button type='button' className={style.button} onClick={start} autoFocus>
                    {hasSave ? continueLabel : game.startLabel}
                </button>
                {hasSave && (
                    <button type='button' className={style.button} onClick={restart}>
                        {restartLabel}
                    </button>
                )}
            </div>
        </>
    );
};
