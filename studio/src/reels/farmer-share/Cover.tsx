import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {loadFonts} from '../../lib/fonts';
import {Full, Heavy, Num, Tag} from '../../v2/layers';
import {V} from '../../v2/theme';

loadFonts();

// Grid cover: onion market, "₹100 ka pyaaz", farmer gets ₹36.
export const Cover: React.FC = () => (
  <AbsoluteFill>
    <Full src="stock/farmer-share/onion_market.jpg" pos="50% 55%" dim={0.42} zoom={0} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center'}}><Tag size={28}>Money Theory · Food</Tag></div>
    <Heavy words={[{t: '₹100', c: V.red}, 'KA', {t: 'PYAAZ', c: V.yellow}]} at={-20} size={150} color={V.white} y={430} />
    <Heavy words={['KISAAN', 'KO?']} at={-20} size={120} color={V.white} y={720} />
    <Num text="₹36" at={-20} size={330} y={860} />
    <Img src={staticFile('stock/farmer-share/cut/tomato.png')} style={{position: 'absolute', left: 760, top: 1240, width: 200, transform: 'rotate(-8deg)', filter: 'drop-shadow(8px 14px 16px rgba(0,0,0,0.5))'}} />
  </AbsoluteFill>
);
