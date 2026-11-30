import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {loadFonts} from '../../lib/fonts';
import {Desk} from '../../v2/layers';
import {GRADE, V, VF} from '../../v2/theme';

loadFonts();

const ex = (d: number, c: string) => Array.from({length: d}, (_, i) => `${i + 1}px ${i + 1}px 0 ${c}`).join(', ') + `, ${d + 6}px ${d + 14}px 22px rgba(0,0,0,0.5)`;

// Grid cover: everything that matters sits in the centre 1080x1350.
export const Cover: React.FC = () => (
  <AbsoluteFill>
    <Desk surface="walnut" seed="hgcover" props={[{kind: 'coins', x: -50, y: 1380, w: 260, rot: 10}, {kind: 'glasses', x: 760, y: 1450, w: 320, rot: -14}]} />
    <div style={{position: 'absolute', left: 110, top: 640, width: 860, height: 520, transform: 'rotate(-3deg)', background: '#F6F4EF', padding: 26, boxShadow: '10px 20px 30px rgba(0,0,0,0.5)'}}>
      <Img src={staticFile('stock/household-gold/bangles_pile.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: GRADE}} />
    </div>
    <Img src={staticFile('stock/household-gold/cut/gold_bars.png')} style={{position: 'absolute', left: 560, top: 980, width: 420, filter: 'drop-shadow(10px 20px 20px rgba(0,0,0,0.55))'}} />
    <div style={{position: 'absolute', left: 60, right: 60, top: 300, textAlign: 'center', fontFamily: VF.heavy, fontWeight: 900, fontSize: 104, lineHeight: 0.98, color: V.white, letterSpacing: -2, textShadow: ex(4, '#000')}}>
      GHARON MEIN<br /><span style={{color: V.yellow, textShadow: ex(4, '#7A5A00')}}>CENTRAL BANKS</span><br />SE ZYADA SONA
    </div>
    <div style={{position: 'absolute', left: 90, top: 1160, transform: 'rotate(-4deg)', fontFamily: VF.heavy, fontWeight: 900, fontSize: 130, color: V.red, letterSpacing: -4, textShadow: ex(6, V.redDeep)}}>25,000 T</div>
    <div style={{position: 'absolute', left: 64, top: 236, background: 'rgba(12,12,12,0.78)', color: V.white, fontFamily: VF.display, fontSize: 30, letterSpacing: 2, padding: '6px 14px 4px', borderLeft: `8px solid ${V.yellow}`}}>MONEY THEORY · GOLD</div>
  </AbsoluteFill>
);
