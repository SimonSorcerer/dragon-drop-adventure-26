import type { Palette, View } from '@type/Game';

const grey: Palette = {
    background: '#c8c8c8',
    ink: '#222222',
    bar: '#222222',
    barText: '#c8c8c8',
    thing: '#a2a2a2',
    portable: '#ffffff',
    exit: '#222222',
};

export function palette(view: View): Palette {
    if (!view.is('warm_home')) return grey;
    return {
        ...grey,
        background: '#e2d3c6',
        bar: '#c00010',
        barText: '#ffffff',
        thing: '#eea58c',
        exit: '#b0000f',
    };
}
