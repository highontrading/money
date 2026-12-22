import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FlowDef} from '../flow/FlowEpisode';
import {FL, Float, NoteRain, Num, Orbit, Panels, Say, Stage, Tile, ease} from '../flow/kit';
import {Timeline, useCues} from '../lib/timeline';
import timeline from '../data/upi-fraud-compensation.json';

const Label: React.FC<{t: string; y: number; mode?: 'paper' | 'night'}> = ({t, y, mode = 'paper'}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: FL.body, fontWeight: 800, fontSize: 30, letterSpacing: 6, color: mode === 'paper' ? FL.inkSoft : 'rgba(255,255,255,0.6)'}}>{t}</div>
);

const PanelFace: React.FC<{bg: string; k: string; v: string; fg?: string}> = ({bg, k, v, fg = '#fff'}) => (
  <AbsoluteFill style={{background: bg, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 60px'}}>
    <div style={{fontFamily: FL.body, fontWeight: 800, fontSize: 32, letterSpacing: 5, color: fg, opacity: 0.75}}>{k}</div>
    <div style={{fontFamily: FL.sans, fontWeight: 900, fontSize: 110, color: fg, letterSpacing: -4, lineHeight: 1.05}}>{v}</div>
  </AbsoluteFill>
);

const Big: React.FC<{t: string; y: number; at: number; color?: string; size?: number}> = ({t, y, at, color = '#F4F2EE', size = 190}) => {
  const frame = useCurrentFrame();
  const p = ease(frame, at, at + 14);
  return <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: FL.sans, fontWeight: 900, fontSize: size, color, letterSpacing: -6, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>{t}</div>;
};

// Two horizontal bars that grow to scale: this year's eight months against all of last year.
const Bars: React.FC<{y: number; rows: {k: string; v: number; txt: string; at: number; color: string; fg: string}[]}> = ({y, rows}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {rows.map((r, i) => {
        const p = ease(frame, r.at, r.at + 26);
        return (
          <div key={r.k} style={{position: 'absolute', left: 90, top: y + i * 230, width: 900, opacity: ease(frame, r.at - 4, r.at + 6)}}>
            <div style={{fontFamily: FL.body, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: FL.inkSoft, marginBottom: 12}}>{r.k}</div>
            <div style={{width: (900 * r.v * p) / 19.45, height: 130, background: r.color, borderRadius: 20, overflow: 'hidden', boxShadow: '0 16px 28px rgba(0,0,0,0.18)'}}>
              <div style={{fontFamily: FL.sans, fontWeight: 900, fontSize: 72, letterSpacing: -2, lineHeight: '130px', paddingLeft: 34, whiteSpace: 'nowrap', color: r.fg}}>{r.txt}</div>
            </div>
          </div>
        );
      })}
    </>
  );
};

const L01: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage mode="night">
      <Float src="phone.jpg" x={240} y={290} w={600} h={420} />
      <Num from={0} to={1701} prefix="₹" suffix=" cr" at={word('L01', '1,701', -14)} dur={30} y={760} size={180} color={FL.coral} />
      <Say line="L01" text="UPI fraud. Sirf _aath mahine_ mein !₹1,701 crore.!" y={1030} size={78} mode="night" />
    </Stage>
  );
};

const L02: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Float src="crowd.jpg" x={170} y={300} w={740} h={400} pos="50% 60%" />
      <Label t="APRIL → NOVEMBER 2026" y={750} />
      <Num from={0} to={19.45} decimals={2} suffix=" lakh" at={word('L02', '19.45', -8)} dur={28} y={800} size={150} color={FL.ink} />
      <Say line="L02" text="April se November tak, *19.45 lakh* _cases._" y={1040} size={76} />
    </Stage>
  );
};

const L03: React.FC = () => {
  const {at, word} = useCues();
  return (
    <Stage>
      <Label t="UPI FRAUD CASES" y={370} />
      <Bars y={460} rows={[
        {k: '8 MAHINE · APR–NOV 2026', v: 19.45, txt: '19.45 lakh', at: at('L03') + 4, color: FL.coral, fg: '#fff'},
        {k: 'POORA SAAL · FY 2025-26', v: 17.25, txt: '17.25 lakh', at: word('L03', '17.25', -8), color: FL.nightSoft, fg: '#fff'},
      ]} />
      <Say line="L03" text="Pichhle *poore saal* mein 17.25 lakh _the._" y={1000} size={78} />
    </Stage>
  );
};

const L04: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage mode="night">
      <Label t="LOK SABHA · LIKHIT JAWAB" y={430} mode="night" />
      <Big t="21 DEC" y={500} at={word('L04', '21', -8)} color={FL.saffron} size={230} />
      <Label t="VITTA MANTRALAYA · 2026" y={800} mode="night" />
      <Say line="L04" text="Yeh number _sarkar_ ne *21 December* ko Lok Sabha mein diya." y={960} size={72} mode="night" />
    </Stage>
  );
};

const L05: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Label t="CUSTOMER KI LAPARWAHI" y={370} />
      <Tile x={90} y={450} w={430} h={240} at={word('L05', 'OTP', 0)} label="OTP" value="Bata diya" tone="coral" />
      <Tile x={560} y={490} w={430} h={240} at={word('L05', 'PIN', -4)} label="PIN" value="De diya" tone="coral" />
      <Say line="L05" text="OTP bata diya? PIN de diya? Rule mein yeh !aapki laparwahi! _hai._" y={880} size={74} />
    </Stage>
  );
};

const L06: React.FC = () => {
  const {at} = useCues();
  return (
    <Stage>
      <Panels at={at('L06')} top={360} bottom={900} items={[<PanelFace key="a" bg={FL.coral} k="REPORT KARNE TAK" v="AAPKA" />, <PanelFace key="b" bg={FL.mint} k="REPORT KE BAAD" v="BANK KA" />]} />
      <Label t="NUKSAAN KISKA?" y={280} />
      <Say line="L06" text="Tab, report karne tak ka _nuksaan_ !aapka.!" y={980} size={80} />
    </Stage>
  );
};

const L07: React.FC = () => (
  <Stage mode="night">
    <Float src="rbi.jpg" x={250} y={330} w={580} h={420} pos="45% 50%" />
    <Orbit cx={540} cy={540} r={330} at={8} color={FL.mint} />
    <Say line="L07" text="Par *1 January* se RBI ka _naya_ rule aa raha hai." y={960} size={82} mode="night" />
  </Stage>
);

const L08: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Label t="FRAUD ₹50,000 TAK · MUAVZA" y={360} />
      <Num from={0} to={85} suffix="%" at={word('L08', '85', -8)} dur={22} y={400} size={270} color={FL.mint} />
      <Tile x={240} y={740} w={600} h={190} at={word('L08', '25,000', -10)} label="Maximum" value="₹25,000" tone="saffron" />
      <Say line="L08" text="₹50,000 tak ke fraud pe, +85%+ _muavza._ Max *₹25,000.*" y={1000} size={70} />
    </Stage>
  );
};

const L09: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage mode="night">
      <Label t="GALTI AAPKI?" y={460} mode="night" />
      <Big t="TAB BHI" y={530} at={word('L09', 'tab', -6)} color={FL.mint} size={210} />
      <Say line="L09" text="Aur haan, galti _aapki_ ho, +tab bhi.+" y={960} size={90} mode="night" />
    </Stage>
  );
};

const L10: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Label t="EXAMPLE · KUCH RECOVER NA HUA HO" y={370} />
      <Tile x={90} y={450} w={430} h={240} at={word('L10', '20,000', -6)} label="Gaye" value="₹20,000" tone="coral" />
      <Tile x={560} y={490} w={430} h={240} at={word('L10', '17,000', -6)} label="85% muavza" value="₹17,000" tone="mint" />
      <Say line="L10" text="_Example:_ ₹20,000 gaye, toh +₹17,000+ mil sakte hain." y={900} size={76} />
    </Stage>
  );
};

const L11: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Label t="85% = ₹34,000 · PAR CAP ₹25,000" y={370} />
      <Tile x={90} y={450} w={430} h={240} at={word('L11', '40,000', -2)} label="Gaye" value="₹40,000" tone="coral" />
      <Tile x={560} y={490} w={430} h={240} at={word('L11', '25,000', -6)} label="Muavza (cap)" value="₹25,000" tone="saffron" />
      <Say line="L11" text="₹40,000 gaye, toh _sirf_ *₹25,000.*" y={900} size={86} />
    </Stage>
  );
};

const L12: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage mode="night" grid={false}>
      <NoteRain at={0} n={12} />
      <Label t="₹50,000 SE UPAR · IS SCHEME MEIN" y={460} mode="night" />
      <Big t="₹0" y={510} at={word('L12', 'muavza', -8)} color={FL.coral} size={290} />
      <Say line="L12" text="₹50,000 se _upar?_ Toh yeh muavza !nahi.!" y={960} size={82} mode="night" />
    </Stage>
  );
};

const L13: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Label t="SHART" y={300} />
      <Big t="5 DIN" y={330} at={word('L13', '5', -6)} color={FL.ink} size={230} />
      <Tile x={90} y={660} w={430} h={220} at={word('L13', 'bank', -6)} label="Report 1" value="Bank" tone="saffron" />
      <Tile x={560} y={690} w={430} h={220} at={word('L13', '1930', -6)} label="Report 2" value="1930" tone="saffron" sub="cyber helpline" />
      <Say line="L13" text="_Shart:_ *5 din* ke andar report. Bank ko bhi, aur *1930* pe bhi." y={980} size={70} />
    </Stage>
  );
};

const L14: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage mode="night">
      <Orbit cx={540} cy={610} r={230} at={4} />
      <Big t="1×" y={490} at={word('L14', 'ek', -8)} color={FL.saffron} size={210} />
      <Say line="L14" text="Aur yeh _zindagi_ mein sirf *ek baar* milega." y={960} size={82} mode="night" />
    </Stage>
  );
};

const L15: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Float src="phone.jpg" x={190} y={300} w={700} h={420} />
      <Big t="1930" y={740} at={word('L15', '1930', -6)} color={FL.ink} size={220} />
      <Say line="L15" text="Toh 1930 _abhi_ phone mein *save* karo." y={1040} size={78} />
    </Stage>
  );
};

const L16: React.FC = () => (
  <Stage>
    <Float src="chai_stall.jpg" x={140} y={360} w={800} h={520} />
    <Say line="L16" text="Aur _ghar mein_ sabko *bhejo.*" y={980} size={92} />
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

export const upiFraudCompensation: FlowDef = {
  id: 'upi-fraud-compensation',
  timeline: timeline as Timeline,
  beats: {
    L01: {C: L01},
    L02: {C: L02, enter: 'iris', origin: [540, 680]},
    L03: {C: L03, enter: 'glide'},
    L04: {C: L04, enter: 'rise'},
    L05: {C: L05, enter: 'ink', origin: [540, 1400]},
    L06: {C: L06, enter: 'glide'},
    L07: {C: L07, enter: 'iris', origin: [540, 600]},
    L08: {C: L08, enter: 'rise'},
    L09: {C: L09, enter: 'zoom'},
    L10: {C: L10, enter: 'ink', origin: [300, 600]},
    L11: {C: L11, enter: 'glide'},
    L12: {C: L12, enter: 'fade'},
    L13: {C: L13, enter: 'iris', origin: [540, 500]},
    L14: {C: L14, enter: 'rise'},
    L15: {C: L15, enter: 'glide'},
    L16: {C: L16, enter: 'ink', origin: [540, 300]},
    L17: {C: L17, enter: 'fade'},
  },
};
