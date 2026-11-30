import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {loadFonts} from '../lib/fonts';
import {CaptionPill, D, Desk, Footage, Lens, Loop, Prop, Push, Tablet, Type3D, Typed, Whip} from './kit';

loadFonts();

// Silent style sample for the Desk look: four shots, about 3 s each.
const L = 90;

const Shot1: React.FC = () => (
  <Push len={L}>
    <Desk surface="grid">
      <Prop src="dollar.jpg" x={-120} y={150} w={620} h={260} rot={-28} />
      <Prop src="note500.jpg" x={560} y={360} w={560} h={235} rot={14} />
      <Prop src="btccoin.jpg" x={790} y={1180} w={220} round rot={0} />
      <Prop src="note500.jpg" x={-60} y={1260} w={520} h={218} rot={-8} />
      <Tablet x={250} y={470} w={580} h={720} rot={-2}>
        <Footage src="rbi.jpg" pos="45% 50%" len={L} />
      </Tablet>
    </Desk>
  </Push>
);

const Shot2: React.FC = () => (
  <Push len={L} to={1.08}>
    <AbsoluteFill>
      <Footage src="bse.jpg" pos="50% 40%" len={L} zoom={0.1} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.05) 30%, rgba(0,0,0,0.35) 100%)'}} />
      <Type3D words={['5.75%']} at={[8]} tone="red" size={300} y={560} depth={14} />
      <Type3D words={['REPO', 'RATE?']} at={[20, 26]} tone="white" size={120} y={880} />
    </AbsoluteFill>
  </Push>
);

const Shot3: React.FC = () => {
  return (
    <Push len={L}>
      <Desk surface="felt">
        <Prop src="note500.jpg" x={600} y={230} w={560} h={235} rot={22} />
        <Prop src="btccoin.jpg" x={70} y={1150} w={200} round />
        <div style={{position: 'absolute', left: 150, top: 560, width: 780, height: 520, background: '#F3F1EA', transform: 'rotate(-3deg)', boxShadow: '12px 22px 26px rgba(0,0,0,0.45)', padding: '70px 60px'}}>
          <div style={{fontFamily: D.font, fontWeight: 900, fontSize: 112, lineHeight: 1.0, color: '#3A3A2E', textTransform: 'uppercase'}}>
            <Typed text="EMI PHIR" at={6} cps={16} /><br />
            <Typed text="BADHEGI?" at={6 + 30} cps={16} />
          </div>
        </div>
        <Loop cx={330} cy={690} rx={170} ry={78} at={46} />
      </Desk>
    </Push>
  );
};

const Shot4: React.FC = () => (
  <Push len={L} from={1.04} to={1.0}>
    <Desk surface="studio">
      {[180, 280, 380].map((r, i) => (
        <div key={r} style={{position: 'absolute', left: 540 - r, top: 900 - r, width: r * 2, height: r * 2, borderRadius: '50%', border: '3px solid rgba(20,20,20,0.55)'}} />
      ))}
      <div style={{position: 'absolute', left: 540 - 110, top: 900 - 110, width: 220, height: 220, borderRadius: '50%', background: D.green, border: '12px solid #0E3B0E', boxShadow: '0 16px 30px rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: D.font, fontWeight: 900, fontSize: 76, color: '#fff', textShadow: '0 4px 0 #137A13'}}>RBI</div>
      <Type3D words={['6.09%']} at={[6]} tone="red" size={210} y={300} />
      <Type3D words={['MEHNGAI']} at={[18]} tone="white" size={110} y={500} />
    </Desk>
  </Push>
);

const CAPS: [number, string][] = [[0, 'RBI phir se'], [40, 'rate badhayega?'], [90, '4 December ko'], [135, 'faisla aayega'], [180, 'Aur aapki EMI?'], [270, 'Mehngai 6% ke paar'], [330, '']];

const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const cur = [...CAPS].reverse().find(([t]) => frame >= t);
  return cur && cur[1] ? <CaptionPill text={cur[1]} /> : null;
};

export const DeskStyleTest: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Sequence durationInFrames={L}><Shot1 /></Sequence>
    <Sequence from={L} durationInFrames={L}><Shot2 /></Sequence>
    <Sequence from={L * 2} durationInFrames={L}><Shot3 /></Sequence>
    <Sequence from={L * 3} durationInFrames={L}><Shot4 /></Sequence>
    <Whip at={L} /><Whip at={L * 2} dir={-1} /><Whip at={L * 3} />
    <Captions />
    <Lens />
  </AbsoluteFill>
);
