import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FlowDef} from '../flow/FlowEpisode';
import {Chart, FL, Float, NoteRain, Num, Orbit, Panels, Say, Stage, Tile, ease} from '../flow/kit';
import {Timeline, useCues} from '../lib/timeline';
import timeline from '../data/repo-6.json';

const Label: React.FC<{t: string; y: number; mode?: 'paper' | 'night'; color?: string}> = ({t, y, mode = 'paper', color}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: FL.body, fontWeight: 800, fontSize: 30, letterSpacing: 6, color: color ?? (mode === 'paper' ? FL.inkSoft : 'rgba(255,255,255,0.6)')}}>{t}</div>
);

const PanelFace: React.FC<{bg: string; k: string; v: string; fg?: string}> = ({bg, k, v, fg = '#fff'}) => (
  <AbsoluteFill style={{background: bg, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 60px'}}>
    <div style={{fontFamily: FL.body, fontWeight: 800, fontSize: 32, letterSpacing: 5, color: fg, opacity: 0.75}}>{k}</div>
    <div style={{fontFamily: FL.sans, fontWeight: 900, fontSize: 150, color: fg, letterSpacing: -4, lineHeight: 1}}>{v}</div>
  </AbsoluteFill>
);

const L01: React.FC = () => {
  const {at} = useCues();
  return (
    <Stage mode="night">
      <Label t="REPO RATE · RBI" y={470} mode="night" />
      <Num from={5.25} to={6} decimals={2} suffix="%" at={at('L01')} dur={40} y={540} size={250} color={FL.saffron} />
      <Say line="L01" text="Do mahine mein repo _rate_ *0.75%* upar." y={1000} size={84} mode="night" />
    </Stage>
  );
};

const L02: React.FC = () => (
  <Stage>
    <Float src="rbi.jpg" x={230} y={380} w={620} h={470} pos="45% 50%" />
    <Orbit cx={540} cy={615} r={400} at={10} />
    <Say line="L02" text="4 December ko RBI ne ek _jhatke_ mein *0.50%* badhaya. Ab repo *6%.*" y={960} size={70} />
  </Stage>
);

const L03: React.FC = () => (
  <Stage>
    <Panels at={4} top={390} bottom={980} items={[<PanelFace key="a" bg={FL.nightSoft} k="SOCHA THA" v="0.25%" />, <PanelFace key="b" bg={FL.saffron} k="HUA" v="0.50%" fg={FL.ink} />]} />
    <Say line="L03" text="Zyada tar log _sirf_ 0.25% soch rahe the." y={1040} size={70} />
  </Stage>
);

const L04: React.FC = () => {
  const {at, word} = useCues();
  return (
    <Stage>
      <Label t="MEHNGAI · CPI" y={380} />
      <Chart pts={[5.54, 6.09]} labels={['SEP', 'OCT']} min={4} max={7} at={at('L04') + 6} y={480} h={440} threshold={{v: 6, label: 'RBI SEEMA 6%', at: word('L04', 'seema', -10)}} />
      <Say line="L04" text="Itna bada _kadam_ kyun? Mehngai !6.09%! RBI ki seema se upar." y={1010} size={70} />
    </Stage>
  );
};

const Band: React.FC<{at: number}> = ({at}) => {
  const frame = useCurrentFrame();
  const p = ease(frame, at, at + 24);
  const X = (v: number) => 110 + ((v - 0) / 8) * 860;
  return (
    <>
      <div style={{position: 'absolute', left: 110, width: 860, top: 640, height: 34, borderRadius: 17, background: FL.paperDeep}} />
      <div style={{position: 'absolute', left: X(2), width: (X(6) - X(2)) * p, top: 640, height: 34, borderRadius: 17, background: FL.mint}} />
      {[0, 2, 4, 6, 8].map((v) => <div key={v} style={{position: 'absolute', left: X(v) - 40, width: 80, top: 700, textAlign: 'center', fontFamily: FL.body, fontWeight: 800, fontSize: 30, color: FL.inkSoft}}>{v}%</div>)}
      <div style={{position: 'absolute', left: X(6.09) - 16, top: 610, width: 32, height: 94, borderRadius: 16, background: FL.coral, opacity: ease(frame, at + 20, at + 30), boxShadow: '0 8px 16px rgba(0,0,0,0.25)'}} />
      <div style={{position: 'absolute', left: X(6.09) - 90, width: 180, top: 540, textAlign: 'center', fontFamily: FL.sans, fontWeight: 900, fontSize: 52, color: FL.coral, opacity: ease(frame, at + 24, at + 34)}}>6.09%</div>
    </>
  );
};

const L05: React.FC = () => {
  const {at} = useCues();
  return (
    <Stage>
      <Label t="RBI KA TARGET" y={420} />
      <Band at={at('L05')} />
      <Say line="L05" text="RBI ka kaam: mehngai ko *2 se 6%* ke beech _rakhna._" y={900} size={74} />
    </Stage>
  );
};

const L06: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Float src="flats.jpg" x={160} y={360} w={760} h={480} />
      <Orbit cx={540} cy={600} r={440} at={8} color={FL.ink} dash={10} />
      <Tile x={250} y={770} w={580} h={170} at={word('L06', '50', -6)} label="Home loan · example" value="₹50 lakh · 20 saal" tone="saffron" />
      <Say line="L06" text="Ab aapki _EMI._ ₹50 lakh ka home loan, 20 saal." y={1020} size={70} />
    </Stage>
  );
};

const L07: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Tile x={90} y={390} w={430} h={230} at={word('L07', '8.5', -6)} label="8.5% pe EMI" value="₹43,391" />
      <Tile x={560} y={430} w={430} h={230} at={word('L07', '9', -6)} label="9% pe EMI" value="₹44,986" tone="coral" />
      <Num from={0} to={1600} prefix="+₹" at={word('L07', '1,600', -8)} dur={20} y={700} size={170} color={FL.coral} />
      <Say line="L07" text="Rate 8.5% se 9%, toh EMI _lagbhag_ !₹1,600! zyada." y={1000} size={70} />
    </Stage>
  );
};

const L08: React.FC = () => {
  const {at} = useCues();
  return (
    <Stage mode="night" grid={false}>
      <NoteRain at={0} n={16} />
      <Label t="SAAL KA EXTRA" y={500} mode="night" />
      <Num from={0} to={19000} prefix="₹" at={at('L08')} dur={26} y={570} size={220} color={FL.coral} />
      <Say line="L08" text="Saal ka _lagbhag_ !₹19,000.!" y={1000} size={90} mode="night" />
    </Stage>
  );
};

const L09: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Float src="note500.jpg" x={120} y={420} w={520} h={218} rot={-8} />
      <Tile x={470} y={600} w={500} h={230} at={word('L09', 'fd', -6)} label="FD rates" value="Rates ↑" tone="mint" />
      <Say line="L09" text="Par FD walon ke liye +achhi+ +khabar.+ Rates badh sakte hain." y={1000} size={70} />
    </Stage>
  );
};

const L10: React.FC = () => {
  const {at} = useCues();
  return (
    <Stage>
      <Label t="GDP GROWTH · FY27 · RBI KA ANDAAZA" y={380} />
      <Chart pts={[7.2, 7.5]} labels={['PEHLE 7.2%', 'AB 7.5%']} min={6.5} max={8} at={at('L10') + 4} y={470} h={420} color={FL.mint} />
      <Say line="L10" text="Aur RBI ne growth ka _andaaza_ badhaya: +7.5%.+" y={1000} size={74} />
    </Stage>
  );
};

const L11: React.FC = () => (
  <Stage>
    <Panels at={4} top={390} bottom={980} items={[<PanelFace key="a" bg={FL.mint} k="ECONOMY" v="MAZBOOT" />, <PanelFace key="b" bg={FL.coral} k="MEHNGAI PE" v="BRAKE" />]} />
    <Say line="L11" text="Matlab: economy _mazboot,_ bas mehngai pe *brake.*" y={1040} size={70} />
  </Stage>
);

const L12: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Label t="AAP KYA KAREIN · 1" y={420} />
      <Tile x={150} y={500} w={780} h={260} at={word('L12', 'prepayment', -10)} label="Floating loan?" value="Prepayment" tone="saffron" sub="thoda principal pehle chukao" />
      <Say line="L12" text="Floating loan hai? *Prepayment* ka _socho._" y={880} size={80} />
    </Stage>
  );
};

const L13: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Label t="AAP KYA KAREIN · 2" y={420} />
      <Tile x={150} y={500} w={780} h={260} at={word('L13', 'compare', -12)} label="Naya FD?" value="2–3 bank" tone="mint" sub="rate compare karo" />
      <Say line="L13" text="Naya FD lena hai? *2-3 bank* compare _karo._" y={880} size={80} />
    </Stage>
  );
};

const L14: React.FC = () => (
  <Stage mode="night">
    <Label t="AGLI RBI MEETING" y={460} mode="night" />
    <div style={{position: 'absolute', left: 0, right: 0, top: 530, textAlign: 'center', fontFamily: FL.sans, fontWeight: 900, fontSize: 200, color: '#F4F2EE', letterSpacing: -6}}>3–5 FEB</div>
    <Say line="L14" text="Agla _faisla:_ *3 se 5 February.*" y={1000} size={86} mode="night" />
  </Stage>
);

const L15: React.FC = () => (
  <Stage>
    <Float src="phone.jpg" x={140} y={380} w={800} h={560} />
    <Say line="L15" text="Jiska home loan chal raha hai, usse yeh *bhejo.*" y={1010} size={74} />
  </Stage>
);

const L16: React.FC = () => {
  const frame = useCurrentFrame();
  const {at, word} = useCues();
  const t = word('L16', 'money', -6);
  const bar = ease(frame, t + 8, t + 22);
  return (
    <Stage mode="night">
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontFamily: FL.serif, fontSize: 120, color: '#F4F2EE', opacity: ease(frame, at('L16'), at('L16') + 14)}}>Paisa samjho.</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 740, textAlign: 'center', opacity: ease(frame, t, t + 12), transform: `translateY(${(1 - ease(frame, t, t + 12)) * 30}px)`}}>
        <span style={{position: 'relative', fontFamily: FL.sans, fontWeight: 900, fontSize: 112, color: '#F4F2EE', letterSpacing: -3, isolation: 'isolate', whiteSpace: 'nowrap'}}>
          <span style={{position: 'absolute', left: -12, right: -12, top: '55%', bottom: '2%', background: FL.saffron, zIndex: -1, transform: `scaleX(${bar})`, transformOrigin: 'left', borderRadius: 6}} />
          MONEY THEORY
        </span>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1000, textAlign: 'center', fontFamily: FL.body, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: 'rgba(255,255,255,0.5)', opacity: ease(frame, t + 16, t + 26)}}>EDUCATIONAL ONLY · NOT FINANCIAL ADVICE</div>
    </Stage>
  );
};

export const repo6: FlowDef = {
  id: 'repo-6-percent',
  timeline: timeline as Timeline,
  beats: {
    L01: {C: L01},
    L02: {C: L02, enter: 'iris', origin: [540, 680]},
    L03: {C: L03, enter: 'glide'},
    L04: {C: L04, enter: 'ink', origin: [540, 1400]},
    L05: {C: L05, enter: 'fade'},
    L06: {C: L06, enter: 'zoom'},
    L07: {C: L07, enter: 'glide'},
    L08: {C: L08, enter: 'rise'},
    L09: {C: L09, enter: 'iris', origin: [540, 700]},
    L10: {C: L10, enter: 'glide'},
    L11: {C: L11, enter: 'fade'},
    L12: {C: L12, enter: 'ink', origin: [200, 300]},
    L13: {C: L13, enter: 'glide'},
    L14: {C: L14, enter: 'zoom'},
    L15: {C: L15, enter: 'iris', origin: [540, 650]},
    L16: {C: L16, enter: 'fade'},
  },
};
