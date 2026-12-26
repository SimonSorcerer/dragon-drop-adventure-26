import { useGameStore } from '@utils/useGameStore';
import style from './ExitWord.module.css';

export const ExitWord = ({ roomId, label }: { roomId: string; label: string }) => {
    const go = useGameStore((state) => state.go);

    return (
        <button type='button' className={style.exit} onClick={() => go(roomId)}>
            {label}
        </button>
    );
};
