import { useGameStore } from '@utils/useGameStore';
import { ActionWord } from './ActionWord';

export const ExitWord = ({ roomId, label }: { roomId: string; label: string }) => {
    const go = useGameStore((state) => state.go);
    return <ActionWord label={label} onClick={() => go(roomId)} />;
};
