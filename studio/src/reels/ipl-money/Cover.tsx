import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {loadFonts} from '../../lib/fonts';
import {Desk} from '../../v2/layers';
import {GRADE, V, VF} from '../../v2/theme';

loadFonts();

const ext = (d: number, c: string) => Array.from({length: d}, (_, i) => `${i + 1}px ${i + 1}px 0 ${c}`).join(', ') + `, ${d + 6}px ${d + 14}px 22px rgba(0,0,0,0.5)`;

// Cover: a TV on the green mat showing the floodlit stadium, the hook in heavy
// type, and the rights number. Key content inside the centre 1080x1350.
export const Cover: React.FC = () => (
  <AbsoluteFill>
    <Desk surface="greenmat" seed="ipl-cover" props={[{kind: 'coins', x: -40, y: 1300, w: 260, rot: 10}, {kind: 'pen', x: 700, y: 1480, w: 260, rot: -20}]} />
    <div style={{position: 'absolute', left: 60, right: 60, top: 320, textAlign: 'center', fontFamily: VF.heavy, fontWeight: 900, fontSize: 118, lineHeight: 0.98, letterSpacing: -2, textTransform: 'uppercase'}}>
      <div style={{color: V.white, textShadow: ext(5, '#000')}}>HAARO,</div>
      <div style={{color: V.white, textShadow: ext(5, '#000')}}>PHIR BHI</div>
      <div style={{color: V.yellow, textShadow: ext(5, '#7A5A00')}}>CRORON?</div>
    </div>
    <div style={{position: 'absolute', left: 170, top: 740, width: 740, height: 560, transform: 'rotate(-3deg)', filter: 'drop-shadow(14px 26px 26px rgba(0,0,0,0.55))'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 30, background: 'linear-gradient(160deg, #3A3530, #1C1A17)'}} />
      <div style={{position: 'absolute', left: 48, top: 48, right: 48, bottom: 110, borderRadius: 18, overflow: 'hidden'}}>
        <Img src={staticFile('stock/ipl-money/stadium_night.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 0%', transform: 'scale(1.7)', transformOrigin: '50% 0%', filter: GRADE}} />
        <div style={{position: 'absolute', left: 16, top: 16, background: V.red, color: V.white, fontFamily: VF.heavy, fontWeight: 900, fontSize: 30, padding: '4px 12px'}}>● LIVE</div>
      </div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1300, textAlign: 'center'}}>
      <span style={{display: 'inline-block', background: V.card, padding: '14px 28px', transform: 'rotate(2deg)', boxShadow: '8px 14px 20px rgba(0,0,0,0.5)'}}>
        <span style={{fontFamily: VF.mono, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: V.inkSoft, display: 'block'}}>MEDIA RIGHTS · 2023–27</span>
        <span style={{fontFamily: VF.heavy, fontWeight: 900, fontSize: 96, color: V.red, letterSpacing: -2, textShadow: ext(4, V.redDeep)}}>₹48,390 CR</span>
      </span>
    </div>
    <div style={{position: 'absolute', left: 64, top: 236, background: 'rgba(12,12,12,0.78)', color: V.white, fontFamily: VF.display, fontSize: 26, letterSpacing: 2, padding: '6px 12px 4px', borderLeft: `8px solid ${V.yellow}`}}>MONEY THEORY · CRICKET</div>
  </AbsoluteFill>
);
