import { DndContext, DragOverlay, useDndContext } from '@dnd-kit/core';
import { game } from '@assets/game';
import { Message } from '@components/message/Message';
import { Pack } from '@components/pack/Pack';
import { Room } from '@components/room/Room';
import { TitleBar } from '@components/titleBar/TitleBar';
import { WordTile } from '@components/word/WordTile';
import { useGameStore } from '@utils/useGameStore';
import { useWordDrag } from '@utils/useWordDrag';
import style from './Game.module.css';

const DraggedWord = () => {
    const { active } = useDndContext();
    return (
        <DragOverlay dropAnimation={null}>
            {active && (
                <div className={style.dragged}>
                    <WordTile id={active.data.current?.thingId as string} />
                </div>
            )}
        </DragOverlay>
    );
};

export const Game = () => {
    const roomId = useGameStore((state) => state.roomId);
    const message = useGameStore((state) => state.message);

    return (
        <DndContext {...useWordDrag()}>
            <TitleBar title={game.rooms[roomId].name} />
            <div key={message.shake ? message.id : 'still'} className={message.shake ? style.shake : ''}>
                <Room />
            </div>
            <Message />
            <Pack />
            <DraggedWord />
        </DndContext>
    );
};
