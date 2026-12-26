import { useEffect, useRef } from 'react';
import { Prose } from '@components/prose/Prose';
import { useGameStore } from '@utils/useGameStore';
import { useDragMessage } from './useDragMessage';
import style from './Message.module.css';

export const Message = () => {
    const message = useGameStore((state) => state.message);
    const dragMessage = useDragMessage();
    const ref = useRef<HTMLDivElement>(null);

    // On a phone a long answer can end up behind the pack.
    useEffect(() => {
        if (message.text) ref.current?.scrollIntoView({ block: 'nearest' });
        else window.scrollTo(0, 0);
    }, [message]);

    return (
        <div ref={ref} className={style.message} role='status'>
            {dragMessage ?? (
                <span key={message.id} className={style.text}>
                    <Prose text={message.text} />
                </span>
            )}
        </div>
    );
};
