import { useGameStore } from '@utils/useGameStore';
import { ActionWord } from './ActionWord';

export const RestartWord = ({ label }: { label: string }) => {
    const restart = useGameStore((state) => state.restart);
    return <ActionWord label={label} onClick={restart} />;
};
