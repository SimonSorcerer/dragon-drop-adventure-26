import type { Thing } from '@type/Game';
import { hollows } from '../hollows';
import { beyond } from './beyond';
import { dragon } from './dragon';
import { village } from './village';
import { words } from './words';

export const things: Record<string, Thing> = {
    ...words,
    ...village,
    ...beyond,
    ...dragon,
    ...hollows.things,
};
