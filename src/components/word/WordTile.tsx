import type { CSSProperties } from 'react';
import { game } from '@assets/game';
import style from './Word.module.css';

export const WordTile = ({ id }: { id: string }) => {
    const { name, portable, colour } = game.things[id];
    // Colours are game content, so they can't live in the stylesheet.
    const colours = colour && ({
        '--tile': colour.background,
        '--tile-text': colour.text,
    } as CSSProperties);

    return (
        <span
            className={`${style.tile} ${portable ? style.portableTile : ''}`}
            style={colours}
        >
            {name}
        </span>
    );
};
