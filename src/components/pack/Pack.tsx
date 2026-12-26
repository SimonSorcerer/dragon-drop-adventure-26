import { useDroppable } from '@dnd-kit/core';
import { Word } from '@components/word/Word';
import { useGameStore } from '@utils/useGameStore';
import { PACK_ID } from '@utils/useWordDrag';
import style from './Pack.module.css';

export const Pack = () => {
    const pack = useGameStore((state) => state.pack);
    const { setNodeRef, isOver } = useDroppable({ id: PACK_ID });

    return (
        <section ref={setNodeRef} className={`${style.pack} ${isOver ? style.over : ''}`}>
            <h2>PACK:</h2>
            {pack.length === 0 && <span className={style.empty}>empty</span>}
            {pack.map((id) => (
                <Word key={id} id={id} place='pack' />
            ))}
        </section>
    );
};
