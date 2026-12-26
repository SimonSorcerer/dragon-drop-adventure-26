import { game } from '@assets/game';
import { Prose } from '@components/prose/Prose';
import { roomText } from '@utils/engine';
import { useGameStore } from '@utils/useGameStore';
import style from './Room.module.css';

export const Room = () => {
    const roomId = useGameStore((state) => state.roomId);
    const text = useGameStore((state) => roomText(game, state));

    return (
        <p key={roomId} className={style.room}>
            <Prose text={text} />
        </p>
    );
};
