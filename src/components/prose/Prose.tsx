import { parseText } from '@utils/parseText';
import { ExitWord } from '@components/word/ExitWord';
import { Word } from '@components/word/Word';
import { WordTile } from '@components/word/WordTile';
import style from './Prose.module.css';

export const Prose = ({ text }: { text: string }) =>
    parseText(text).map((part, index) => {
        switch (part.type) {
            case 'text':
                return part.text;
            case 'gap':
                return <span key={index} className={style.gap} role='img' aria-label='missing word' />;
            case 'restored':
                return <WordTile key={index} id={part.id} />;
            case 'exit':
                return <ExitWord key={index} roomId={part.roomId} label={part.label} />;
            case 'thing':
                return <Word key={part.id} id={part.id} place='room' />;
        }
    });
