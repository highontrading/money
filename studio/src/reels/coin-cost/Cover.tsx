import React from 'react';
import {AbsoluteFill} from 'remotion';
import {loadFonts} from '../../lib/fonts';
import {Badge, CutOut, Desk, Heavy, Num, Tag} from '../../v2/layers';
import {V} from '../../v2/theme';

loadFonts();

// Grid thumbnail: the ₹1 coin and its ₹1.11 making cost, inside the centre 4:5 area.
export const Cover: React.FC = () => (
  <AbsoluteFill>
    <Desk surface="oak" seed="cc" props={[{kind: 'note', x: -90, y: 1400, rot: -16, w: 420}, {kind: 'cup', x: 800, y: 1450, w: 300}, {kind: 'pen', x: 660, y: 330, rot: 22, w: 240}]} />
    <AbsoluteFill style={{background: 'rgba(0,0,0,0.18)'}} />
    <div style={{position: 'absolute', left: 80, top: 330}}><Tag size={26}>Money Theory · Mint</Tag></div>
    <Heavy words={['₹1', 'KA', 'SIKKA']} at={-20} size={120} y={410} color={V.white} />
    <CutOut src="stock/coin-cost/cut/r1.png" x={330} y={570} w={420} rot={-8} at={-20} />
    <Heavy words={['BANANE', 'MEIN']} at={-20} size={86} y={1010} color={V.white} />
    <Num text="₹1.11" at={-20} size={220} y={1100} />
    <Badge text="GHAATA" at={-20} x={835} y={760} size={70} rot={8} color={V.red} textColor={V.white} />
  </AbsoluteFill>
);
