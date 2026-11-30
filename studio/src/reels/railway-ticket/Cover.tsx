import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Cross} from '../../components/paper';
import {loadFonts} from '../../lib/fonts';
import {Desk, Heavy, Num, Paper, Tag} from '../../v2/layers';
import {V} from '../../v2/theme';
import {Ticket} from './scenes';

loadFonts();

// Grid cover: everything that matters sits in the centre 1080x1350.
export const Cover: React.FC = () => (
  <AbsoluteFill>
    <Desk surface="oak" seed="rtc" props={[{kind: 'note', x: -70, y: 330, rot: -14, w: 400}, {kind: 'cup', x: 800, y: 1290, w: 260}, {kind: 'coins', x: -20, y: 1320, w: 220, rot: 10}]} />
    <div style={{position: 'absolute', left: 80, top: 300}}><Tag size={28}>Money Theory · Railways</Tag></div>
    <Heavy words={['₹100', 'KA', 'SAFAR']} at={-20} size={100} color={V.white} y={380} />
    <Paper x={150} y={540} w={780} h={400} rot={-3} at={-20} tint="#F8EFE4" sfx={null}>
      <Ticket price="₹100" />
    </Paper>
    <Cross id="rtcx" x={190} y={780} w={330} h={110} at={-20} />
    <Heavy words={['TICKET', 'SIRF']} at={-20} size={100} color={V.white} y={1000} />
    <Num text="₹57" at={-20} size={300} y={1090} />
    <Img src={staticFile('img/proc/grain_0.png')} style={{position: 'absolute', inset: 0, width: 1080, height: 1920, mixBlendMode: 'overlay', opacity: 0.2}} />
  </AbsoluteFill>
);
