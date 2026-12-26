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

/** What each restored word adds, in the order they come home. */
const stages: [flag: string, colours: Partial<Palette>][] = [
    ['warm_home', { background: '#e2d3c6', bar: '#c00010', barText: '#ffffff', thing: '#eea58c', exit: '#b0000f' }],
    ['golden_home', { background: '#f9e8a8', thing: '#f2b35e' }],
    ['loud_home', { ink: '#2c0a3c', bar: '#a8009e', thing: '#f7a8ec' }],
    ['open_home', { background: '#e4f2bc', exit: '#00661c' }],
    ['glow_home', { background: '#fff9dc', ink: '#0018c8', bar: '#0018c8', thing: '#00d8d8', portable: '#ffe600', exit: '#c00010' }],
];

export function palette(view: View): Palette {
    return Object.assign(
        {},
        grey,
        ...stages.filter(([flag]) => view.is(flag)).map(([, colours]) => colours),
    );
}
