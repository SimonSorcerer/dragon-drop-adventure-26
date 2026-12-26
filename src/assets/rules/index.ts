import type { Rule } from '@type/Game';
import { hollows } from '../hollows';
import { alleyRules } from './alley';
import { beyondRules } from './beyond';
import { pubRules } from './pub';
import { squareRules } from './square';

export const rules: Rule[] = [
    ...alleyRules,
    ...pubRules,
    ...squareRules,
    ...beyondRules,
    ...hollows.rules,
];
