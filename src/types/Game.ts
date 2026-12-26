export interface GameState {
    roomId: string;
    pack: string[];
    flags: Record<string, true>;
    /** How often each set of lines has been shown, so repeats move on to the next line. */
    shown: Record<string, number>;
    message: Message;
}

export interface Message {
    id: number;
    text: string;
    shake?: boolean;
}

/** What content functions get to ask about the game. */
export interface View {
    is: (flag: string) => boolean;
    has: (thingId: string) => boolean;
    visited: (roomId: string) => boolean;
}

export type Lines = string | string[];

export interface Thing {
    name: string;
    look: Lines | ((view: View) => Lines);
    /** Can be dragged: into the pack, or straight onto another word. */
    portable?: boolean;
    /** A stolen word; gives it its own colour and counts towards the total. */
    colour?: { background: string; text: string };
}

/**
 * Text markup: {thing} an interactive word, {go:room|LABEL} an exit,
 * {=thing} a restored word (plain highlight), ____ a missing word,
 * {restart|LABEL} starts the game over.
 */
export type Text = string | ((view: View) => string);

export interface Room {
    name: string;
    text: Text;
}

export interface Rule {
    use: string;
    on: string;
    when?: (view: View) => boolean;
    say: Text;
    set?: string[] | ((view: View) => string[]);
    unset?: string[];
    lose?: string[];
    /** Ends up in the pack, even if it was used straight from the room. */
    gain?: string;
    shake?: boolean;
}

export interface Palette {
    background: string;
    ink: string;
    bar: string;
    barText: string;
    thing: string;
    portable: string;
    exit: string;
}

export interface Game {
    title: string;
    intro: string[];
    startLabel: string;
    /** Shown instead of the intro when there is a saved game. */
    resume: { text: string; continueLabel: string; restartLabel: string };
    hint: string;
    startRoom: string;
    /** Flags that count as progress in the title bar. */
    goals: string[];
    things: Record<string, Thing>;
    rooms: Record<string, Room>;
    /** First match wins. */
    rules: Rule[];
    fallback: (use: string, on: string, view: View) => Lines;
    palette: (view: View) => Palette;
}
