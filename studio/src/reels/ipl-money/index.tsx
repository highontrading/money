import tl from '../../data/ipl-money.json';
import {Timeline} from '../../lib/timeline';
import {ReelDef} from '../types';
import {Cover} from './Cover';
import {SCENES} from './scenes';

export const reel: ReelDef = {id: 'ipl-money', topic: 'CRICKET · BUSINESS', tl: tl as Timeline, scenes: SCENES, Cover, style: 'v2'};
