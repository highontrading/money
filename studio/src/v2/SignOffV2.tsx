import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Sfx} from '../components/paper';
import {clamp, ease} from '../lib/motion';
import {useCues} from '../lib/timeline';
import {Desk, Device, Heavy, Mark, Surface} from './layers';
import {V, VF} from './theme';

// Closing beat: a phone with the "send this to" line, then the Money Theory
// sign-off and the disclaimer / source line.
export const SignOffV2: React.FC<{share: string; sign: string; who: string; note: React.ReactNode; surface?: Surface}> = ({share, sign, who, note, surface = 'oak'}) => {
  const f = useCurrentFrame();
  const {at, word} = useCues();
  const s = at(sign);
  const logo = word(sign, 'money', -4);
  return (
    <AbsoluteFill>
      <Desk surface={surface} seed="signoff" props={[{kind: 'pen', x: 640, y: 1500, rot: -20, w: 260}, {kind: 'coins', x: -40, y: 300, w: 230, rot: 12}, {kind: 'glasses', x: 700, y: 330, w: 300, rot: 15}]} />
      <Device kind="phone" x={370} y={380} w={340} rot={-4} at={0} out={s}>
        <div style={{position: 'absolute', inset: 0, background: '#ECE5DD'}}>
          <div style={{background: '#1F2C34', color: '#fff', fontFamily: VF.sans, fontWeight: 700, fontSize: 22, padding: '50px 18px 12px'}}>Dost</div>
          <div style={{position: 'absolute', left: 14, top: 110, maxWidth: 230, background: '#fff', borderRadius: 12, padding: '10px 12px', fontFamily: VF.sans, fontWeight: 600, fontSize: 20, color: '#111', boxShadow: '0 1px 1px rgba(0,0,0,0.2)', opacity: ease(f, 4, 10)}}>Yaar, ek baat samjha…</div>
          <div style={{position: 'absolute', right: 14, top: 190, width: 230, background: '#DCF8C6', borderRadius: 12, padding: 8, boxShadow: '0 1px 1px rgba(0,0,0,0.2)', opacity: ease(f, 10, 16)}}>
            <div style={{height: 150, borderRadius: 8, background: '#222', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: VF.heavy, fontWeight: 900, fontSize: 28, lineHeight: 0.95, color: V.white, textAlign: 'center', letterSpacing: -1}}>MONEY<br /><span style={{color: V.yellow}}>THEORY</span></div>
            <div style={{fontFamily: VF.sans, fontWeight: 700, fontSize: 20, color: '#111', marginTop: 6}}>Yeh dekh 👀</div>
          </div>
          <div style={{position: 'absolute', right: 14, top: 440, background: V.yellow, borderRadius: 99, padding: '8px 16px', fontFamily: VF.heavy, fontWeight: 900, fontSize: 24, color: V.ink, transform: `scale(${interpolate(f - word(share, 'bhejo', -6), [0, 3, 6], [0, 1.2, 1], clamp)})`}}>SEND ↗</div>
        </div>
      </Device>
      {f < s ? <div style={{position: 'absolute', left: 90, right: 90, top: 1110, textAlign: 'center', fontFamily: VF.hand, fontWeight: 700, fontSize: 58, color: V.white, textShadow: '2px 3px 8px rgba(0,0,0,0.8)', opacity: ease(f, 6, 14)}}>{who}</div> : null}
      {f >= logo ? (
        <AbsoluteFill style={{background: 'rgba(0,0,0,0.35)'}}>
          <Heavy words={['MONEY']} at={logo} size={210} color={V.white} y={560} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 770, textAlign: 'center', fontFamily: VF.heavy, fontWeight: 900, fontSize: 210, lineHeight: 1, color: V.ink, letterSpacing: -2, transform: `scale(${interpolate(f - logo - 4, [0, 3, 6], [1.3, 0.95, 1], clamp)})`, opacity: f >= logo + 4 ? 1 : 0}}>
            <Mark at={logo + 4}>THEORY</Mark>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 1010, textAlign: 'center', fontFamily: VF.hand, fontWeight: 700, fontSize: 78, color: V.white, opacity: ease(f, logo + 12, logo + 20)}}>Paisa samjho.</div>
          <div style={{position: 'absolute', left: 100, right: 160, top: 1420, fontFamily: VF.mono, fontWeight: 500, fontSize: 19, letterSpacing: 1, color: 'rgba(255,255,255,0.75)', textAlign: 'center', lineHeight: 1.55, opacity: ease(f, logo + 16, logo + 26)}}>
            EDUCATIONAL ONLY · NOT FINANCIAL ADVICE<br />{note}
          </div>
          <Sfx at={logo} name="hit" volume={0.4} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
