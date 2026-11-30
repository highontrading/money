import tl from '../../data/railway-ticket.json';
import {Timeline} from '../../lib/timeline';
import {ReelDef} from '../types';
import {Cover} from './Cover';
import {SCENES} from './scenes';

export const reel: ReelDef = {id: 'railway-ticket', topic: 'RAILWAYS', tl: tl as Timeline, scenes: SCENES, Cover, style: 'v2'};
