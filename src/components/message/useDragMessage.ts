import { useDndContext } from '@dnd-kit/core';
import { game } from '@assets/game';
import { PACK_ID } from '@utils/useWordDrag';

const nameOf = (thingId: string) => game.things[thingId].name;

export function useDragMessage(): string | null {
    const { active, over } = useDndContext();
    const thingId = active?.data.current?.thingId as string | undefined;
    if (!thingId) return null;

    const name = nameOf(thingId);
    if (over?.id === PACK_ID) return `Put ${name} in your pack`;

    const targetId = over?.data.current?.thingId as string | undefined;
    return `Use ${name} with ${targetId && targetId !== thingId ? nameOf(targetId) : '...'}`;
}
