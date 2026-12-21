import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FlowDef} from '../flow/FlowEpisode';
import {Chart, FL, Float, NoteRain, Num, Orbit, Panels, Say, Stage, Tile, ease} from '../flow/kit';
import {Timeline, useCues} from '../lib/timeline';
import timeline from '../data/gold-loan-margin-call.json';

const Label: React.FC<{t: string; y: number; mode?: 'paper' | 'night'; color?: string}> = ({t, y, mode = 'paper', color}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: FL.body, fontWeight: 800, fontSize: 30, letterSpacing: 6, color: color ?? (mode === 'paper' ? FL.inkSoft : 'rgba(255,255,255,0.6)')}}>{t}</div>
);

const PanelFace: React.FC<{bg: string; k: string; v: string; fg?: string}> = ({bg, k, v, fg = '#fff'}) => (
  <AbsoluteFill style={{background: bg, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 60px'}}>
    <div style={{fontFamily: FL.body, fontWeight: 800, fontSize: 32, letterSpacing: 5, color: fg, opacity: 0.75}}>{k}</div>
    <div style={{fontFamily: FL.sans, fontWeight: 900, fontSize: 120, color: fg, letterSpacing: -4, lineHeight: 1}}>{v}</div>
  </AbsoluteFill>
);

const Big: React.FC<{t: string; y: number; at: number; color?: string; size?: number}> = ({t, y, at, color = '#F4F2EE', size = 190}) => {
  const frame = useCurrentFrame();
  const p = ease(frame, at, at + 14);
  return <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: FL.sans, fontWeight: 900, fontSize: size, color, letterSpacing: -6, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>{t}</div>;
};

const L01: React.FC = () => {
  const {at} = useCues();
  return (
    <Stage mode="night">
      <Float src="phone.jpg" x={240} y={300} w={600} h={460} />
      <Big t="MARGIN CALL" y={790} at={at('L01') + 4} color={FL.coral} size={130} />
      <Say line="L01" text="Gold loan liya hai? Phone pe !margin call! aa sakta hai." y={1010} size={76} mode="night" />
    </Stage>
  );
};

const L02: React.FC = () => {
  const {at} = useCues();
  return (
    <Stage>
      <Label t="GOLD · 1 APRIL → 17 DEC 2026" y={380} />
      <Chart pts={[100, 83.2]} labels={['1 APR', '17 DEC']} min={70} max={105} at={at('L02') + 4} y={470} h={420} />
      <Say line="L02" text="1 April se 17 December tak gold !16.8%! _gira._" y={1000} size={74} />
    </Stage>
  );
};

const L03: React.FC = () => {
  const {at} = useCues();
  return (
    <Stage>
      <Float src="goldbangles.jpg" x={170} y={340} w={740} h={420} />
      <Orbit cx={540} cy={550} r={420} at={8} />
      <Label t="GOLD LOAN BAZAAR · SEP 2026" y={790} />
      <Num from={0} to={23.3} decimals={1} prefix="₹" suffix=" lakh cr" at={at('L03') + 10} dur={26} y={830} size={110} color={FL.ink} />
      <Say line="L03" text="Aur gold loan bazaar ab _lagbhag_ *₹23 lakh crore.*" y={1020} size={70} />
    </Stage>
  );
};

const L04: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage mode="night">
      <Label t="RBI LTV RULE · LOAN ≤ ₹2.5 LAKH" y={420} mode="night" />
      <Num from={0} to={85} suffix="%" at={word('L04', '85', -8)} dur={24} y={500} size={260} color={FL.saffron} />
      <Say line="L04" text="Rule: chhote loan pe, gold ki _value_ ka max *85%* hi loan." y={1000} size={72} mode="night" />
    </Stage>
  );
};

const L05: React.FC = () => (
  <Stage>
    <Panels at={4} top={380} bottom={960} items={[<PanelFace key="a" bg={FL.nightSoft} k="LOAN LETE WAQT" v="85%" />, <PanelFace key="b" bg={FL.saffron} k="POORE LOAN TAK" v="85%" fg={FL.ink} />]} />
    <Say line="L05" text="Aur yeh _seema_ *poore loan* tak bani rehni chahiye." y={1020} size={70} />
  </Stage>
);

const L06: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Label t="EXAMPLE" y={380} />
      <Tile x={90} y={460} w={430} h={240} at={word('L06', '2', -6)} label="Loan" value="₹2,00,000" tone="saffron" />
      <Tile x={560} y={500} w={430} h={240} at={word('L06', '2.35', -6)} label="Gold value (tab)" value="₹2,35,300" />
      <Say line="L06" text="_Example:_ *₹2 lakh* loan, gold ki value tab ₹2.35 lakh." y={940} size={70} />
    </Stage>
  );
};

const L07: React.FC = () => {
  const {at} = useCues();
  return (
    <Stage>
      <Label t="GOLD VALUE · −16.8%" y={420} />
      <Num from={2.35} to={1.96} decimals={2} prefix="₹" suffix=" lakh" at={at('L07') + 6} dur={34} y={500} size={170} color={FL.coral} />
      <Say line="L07" text="Gold _gira,_ value ab sirf !₹1.96 lakh.!" y={900} size={80} />
    </Stage>
  );
};

const L08: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Tile x={90} y={390} w={430} h={230} at={word('L08', '1.66', -6)} label="85% pe max loan" value="₹1,66,400" />
      <Tile x={560} y={430} w={430} h={230} at={word('L08', '1.66', 6)} label="Aapka loan" value="₹2,00,000" tone="saffron" />
      <Label t="GAP" y={690} />
      <Num from={0} to={33600} prefix="₹" at={word('L08', '33,600', -8)} dur={22} y={730} size={160} color={FL.coral} />
      <Say line="L08" text="Ab max loan ₹1.66 lakh. Gap _lagbhag_ !₹33,600.!" y={1010} size={68} />
    </Stage>
  );
};

const L09: React.FC = () => (
  <Stage mode="night" grid={false}>
    <NoteRain at={0} n={14} />
    <Panels at={6} top={380} bottom={940} items={[<PanelFace key="a" bg={FL.saffron} k="YA TOH" v="PAISA DO" fg={FL.ink} />, <PanelFace key="b" bg={FL.nightSoft} k="YA PHIR" v="AUR GOLD" />]} />
    <Say line="L09" text="Yahi hai margin call: *paisa do,* ya aur gold _rakho._" y={1010} size={70} mode="night" />
  </Stage>
);

const L10: React.FC = () => (
  <Stage>
    <Label t="LOK SABHA · 21 DEC 2026 · RBI KI SALAH" y={262} />
    <Float src="rbi.jpg" x={250} y={420} w={580} h={420} pos="45% 50%" />
    <Orbit cx={540} cy={630} r={320} at={10} color={FL.mint} />
    <Say line="L10" text="Par aaj Lok Sabha mein sarkar ne bataya: RBI ne kaha +waqt do.+" y={940} size={66} />
  </Stage>
);

const L11: React.FC = () => {
  const {at} = useCues();
  return (
    <Stage mode="night">
      <Label t="AUCTION" y={470} mode="night" />
      <Big t="LAST OPTION" y={540} at={at('L11') + 4} color={FL.mint} size={140} />
      <Say line="L11" text="Auction sirf +aakhri+ _raasta._" y={1000} size={88} mode="night" />
    </Stage>
  );
};

const L12: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Label t="AAPKE HAQ · 1" y={400} />
      <Tile x={90} y={480} w={430} h={240} at={word('L12', 'notice', -8)} label="Pehle" value="Notice" tone="mint" />
      <Tile x={560} y={520} w={430} h={240} at={word('L12', 'akhbaaron', -8)} label="Ad" value="2 akhbaar" tone="mint" sub="ek regional bhasha mein" />
      <Say line="L12" text="Auction se pehle *notice,* aur do akhbaaron mein _ad._" y={930} size={70} />
    </Stage>
  );
};

const L13: React.FC = () => {
  const {at} = useCues();
  return (
    <Stage>
      <Label t="AAPKE HAQ · 2 · RESERVE PRICE" y={400} />
      <Num from={0} to={90} suffix="%" at={at('L13') + 6} dur={30} y={480} size={260} color={FL.mint} />
      <Say line="L13" text="Reserve price, gold ki value ka _kam se kam_ +90%.+" y={920} size={72} />
    </Stage>
  );
};

const L14: React.FC = () => (
  <Stage mode="night">
    <Label t="AAPKE HAQ · 3 · BACHA PAISA" y={460} mode="night" />
    <Big t="7 DIN" y={530} at={6} size={220} />
    <Say line="L14" text="Bacha paisa *7 working days* mein _wapas._" y={1000} size={82} mode="night" />
  </Stage>
);

const L15: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Label t="AAP KYA KAREIN" y={380} />
      <Tile x={150} y={450} w={780} h={220} at={word('L15', 'baat', -10)} label="Pehle" value="Lender se baat" tone="saffron" />
      <Tile x={150} y={700} w={780} h={190} at={word('L15', 'ombudsman', -12)} label="Phir bhi dikkat?" value="RBI Ombudsman" tone="mint" />
      <Say line="L15" text="Call aaye toh _ghabrao mat._ Lender se *baat* karo, warna RBI Ombudsman." y={960} size={62} />
    </Stage>
  );
};

const L16: React.FC = () => (
  <Stage>
    <Float src="goldbangles.jpg" x={140} y={380} w={800} h={520} />
    <Say line="L16" text="Jisne gold _girvi_ rakha hai, usse yeh *bhejo.*" y={1010} size={74} />
  </Stage>
);

const L17: React.FC = () => {
  const frame = useCurrentFrame();
  const {at, word} = useCues();
  const t = word('L17', 'money', -6);
  const bar = ease(frame, t + 8, t + 22);
  return (
    <Stage mode="night">
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontFamily: FL.serif, fontSize: 120, color: '#F4F2EE', opacity: ease(frame, at('L17'), at('L17') + 14)}}>Paisa samjho.</div>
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

export const goldLoanMarginCall: FlowDef = {
  id: 'gold-loan-margin-call',
  timeline: timeline as Timeline,
  beats: {
    L01: {C: L01},
    L02: {C: L02, enter: 'iris', origin: [540, 680]},
    L03: {C: L03, enter: 'glide'},
    L04: {C: L04, enter: 'ink', origin: [540, 1400]},
    L05: {C: L05, enter: 'fade'},
    L06: {C: L06, enter: 'iris', origin: [300, 600]},
    L07: {C: L07, enter: 'glide'},
    L08: {C: L08, enter: 'rise'},
    L09: {C: L09, enter: 'zoom'},
    L10: {C: L10, enter: 'ink', origin: [540, 300]},
    L11: {C: L11, enter: 'fade'},
    L12: {C: L12, enter: 'iris', origin: [540, 700]},
    L13: {C: L13, enter: 'glide'},
    L14: {C: L14, enter: 'rise'},
    L15: {C: L15, enter: 'glide'},
    L16: {C: L16, enter: 'iris', origin: [540, 650]},
    L17: {C: L17, enter: 'fade'},
  },
};
