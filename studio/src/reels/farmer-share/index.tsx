import tl from '../../data/farmer-share.json';
import {Timeline} from '../../lib/timeline';
import {ReelDef} from '../types';
import {Cover} from './Cover';
import {SCENES} from './scenes';

export const reel: ReelDef = {id: 'farmer-share', topic: 'FOOD · FARMERS', tl: tl as Timeline, scenes: SCENES, Cover, style: 'v2'};
