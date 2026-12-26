import style from './ActionWord.module.css';

interface ActionWordProps {
    label: string;
    onClick: () => void;
}

export const ActionWord = ({ label, onClick }: ActionWordProps) => (
    <button type='button' className={style.action} onClick={onClick}>
        {label}
    </button>
);
