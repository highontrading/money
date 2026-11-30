import tl from '../../data/coin-cost.json';
import {Timeline} from '../../lib/timeline';
import {ReelDef} from '../types';
import {Cover} from './Cover';
import {SCENES} from './scenes';

export const reel: ReelDef = {id: 'coin-cost', topic: 'MONEY · MINT', tl: tl as Timeline, scenes: SCENES, Cover, style: 'v2'};
