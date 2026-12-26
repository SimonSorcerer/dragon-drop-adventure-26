import {
    KeyboardSensor,
    PointerSensor,
    pointerWithin,
    rectIntersection,
    useSensor,
    useSensors,
    type CollisionDetection,
    type DragEndEvent,
} from '@dnd-kit/core';
import { useGameStore } from './useGameStore';

export const PACK_ID = 'pack';

const collisionDetection: CollisionDetection = (args) => {
    const underPointer = pointerWithin(args);
    return underPointer.length > 0 ? underPointer : rectIntersection(args);
};

export function useWordDrag() {
    const take = useGameStore((state) => state.take);
    const combine = useGameStore((state) => state.combine);

    const sensors = useSensors(
        // The distance lets a plain tap through as a click.
        useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
        // Enter stays free for looking at a word.
        useSensor(KeyboardSensor, {
            keyboardCodes: { start: ['Space'], cancel: ['Escape'], end: ['Space'] },
        }),
    );

    const onDragEnd = ({ active, over }: DragEndEvent) => {
        const thingId = active.data.current?.thingId as string;
        if (!over) return;
        if (over.id === PACK_ID) take(thingId);
        else if (over.data.current?.thingId !== thingId) {
            combine(thingId, over.data.current?.thingId as string);
        }
    };

    return { sensors, collisionDetection, onDragEnd };
}
