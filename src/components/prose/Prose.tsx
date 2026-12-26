import { Fragment } from 'react';
import { ExitWord } from '@components/word/ExitWord';
import { RestartWord } from '@components/word/RestartWord';
import { Word } from '@components/word/Word';
import { WordTile } from '@components/word/WordTile';
import { groupParts } from '@utils/groupParts';
import { parseText, type TextPart } from '@utils/parseText';
import style from './Prose.module.css';

const Part = ({ part }: { part: TextPart }) => {
    switch (part.type) {
        case 'text':
            return part.text;
        case 'gap':
            return <span className={style.gap} role='img' aria-label='missing word' />;
        case 'restored':
            return <WordTile id={part.id} />;
        case 'exit':
            return <ExitWord roomId={part.roomId} label={part.label} />;
        case 'restart':
            return <RestartWord label={part.label} />;
        case 'thing':
            return <Word id={part.id} place='room' />;
    }
};

export const Prose = ({ text }: { text: string }) =>
    groupParts(parseText(text)).map((group, index) => {
        const thing = group.find((part) => part.type === 'thing');
        const content = group.map((part, i) => <Part key={i} part={part} />);
        return group.length > 1 ? (
            <span key={thing?.id ?? index} className={style.unbroken}>
                {content}
            </span>
        ) : (
            <Fragment key={thing?.id ?? index}>{content}</Fragment>
        );
    });
