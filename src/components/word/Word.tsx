import { useDraggable, useDroppable } from '@dnd-kit/core';
import { game } from '@assets/game';
import { useGameStore } from '@utils/useGameStore';
import { WordTile } from './WordTile';
import style from './Word.module.css';

interface WordProps {
    id: string;
    place: 'room' | 'pack';
}

export const Word = ({ id, place }: WordProps) => {
    const look = useGameStore((state) => state.look);
    const { portable } = game.things[id];

    const drag = useDraggable({
        id: `${place}-${id}`,
        data: { thingId: id },
        disabled: !portable,
    });
    const drop = useDroppable({
        id: `on-${place}-${id}`,
        data: { thingId: id },
        disabled: place === 'pack' || drag.isDragging,
    });

    const setNodeRef = (node: HTMLElement | null) => {
        drag.setNodeRef(node);
        drop.setNodeRef(node);
    };

    const states = [
        style.button,
        portable && style.portable,
        drop.isOver && style.over,
        drag.isDragging && style.lifted,
    ];

    return (
        <button
            type='button'
            ref={setNodeRef}
            className={states.filter(Boolean).join(' ')}
            {...(portable ? { ...drag.attributes, ...drag.listeners } : {})}
            onClick={() => look(id)}
        >
            <WordTile id={id} />
        </button>
    );
};
