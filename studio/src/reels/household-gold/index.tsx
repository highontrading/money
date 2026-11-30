import tl from '../../data/household-gold.json';
import {Timeline} from '../../lib/timeline';
import {ReelDef} from '../types';
import {Cover} from './Cover';
import {SCENES} from './scenes';

export const reel: ReelDef = {id: 'household-gold', topic: 'GOLD · INDIA', tl: tl as Timeline, scenes: SCENES, Cover, style: 'v2'};
