import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FlowDef} from '../flow/FlowEpisode';
import {Chart, FL, Float, Num, Orbit, Panels, Say, Stage, Tile, ease} from '../flow/kit';
import {Timeline, useCues} from '../lib/timeline';
import timeline from '../data/sme-ipo-one-lakh.json';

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

// The IPO application as four equal lots that pop in one after another.
const Lots: React.FC<{y: number; at: number; step?: number}> = ({y, at, step = 7}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {[0, 1, 2, 3].map((i) => {
        const p = ease(frame, at + i * step, at + i * step + 14);
        return (
          <div key={i} style={{position: 'absolute', left: 90 + (i % 2) * 460, top: y + Math.floor(i / 2) * 190, width: 440, height: 170, borderRadius: 26, background: '#fff', boxShadow: '0 18px 30px rgba(0,0,0,0.15)', opacity: p, transform: `translateY(${(1 - p) * 40}px) scale(${0.92 + 0.08 * p})`, textAlign: 'center'}}>
            <div style={{fontFamily: FL.body, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: FL.inkSoft, marginTop: 24}}>LOT {i + 1}</div>
            <div style={{fontFamily: FL.sans, fontWeight: 900, fontSize: 76, letterSpacing: -3, color: FL.ink, lineHeight: 1.1}}>₹25,000</div>
          </div>
        );
      })}
    </>
  );
};

// One lot as a grid of shares; a single share lifts out of it.
const ShareGrid: React.FC<{y: number; at: number; pick: number}> = ({y, at, pick}) => {
  const frame = useCurrentFrame();
  const q = ease(frame, pick, pick + 18);
  return (
    <>
      {Array.from({length: 40}, (_, i) => {
        const c = i % 8, r = Math.floor(i / 8);
        const p = ease(frame, at + (c + r), at + (c + r) + 10);
        const hot = i === 20;
        return <div key={i} style={{position: 'absolute', left: 156 + c * 98, top: y + r * 98, width: 80, height: 80, borderRadius: 16, background: hot && q > 0 ? FL.mint : FL.ink, opacity: p * (hot ? 1 : 1 - 0.75 * q), zIndex: hot ? 2 : 1, transform: `scale(${hot ? 1 + 0.9 * q : 0.8 + 0.2 * p})`, boxShadow: hot ? `0 ${24 * q}px ${30 * q}px rgba(0,0,0,0.3)` : 'none'}} />;
      })}
    </>
  );
};

const L01: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage mode="night">
      <Float src="bse.jpg" x={240} y={270} w={600} h={440} pos="50% 35%" />
      <Num from={2} to={1} prefix="₹" suffix=" lakh" at={word('L01', '1', -8)} dur={24} y={740} size={190} color={FL.saffron} />
      <Say line="L01" text="SME IPO. Entry ab *aadhi.* ₹2 lakh se _seedha_ *₹1 lakh.*" y={1010} size={78} mode="night" />
    </Stage>
  );
};

const L02: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Float src="sebi.jpg" x={190} y={300} w={700} h={440} />
      <Big t="22 DEC" y={760} at={word('L02', '22', -6)} color={FL.ink} size={180} />
      <Say line="L02" text="*22 December* ko, SEBI board ne _yeh faisla_ liya." y={1020} size={76} />
    </Stage>
  );
};

const L03: React.FC = () => (
  <Stage>
    <Float src="showroom.jpg" x={90} y={330} w={520} h={400} rot={-2} />
    <Float src="chai_kettle.jpg" x={500} y={500} w={490} h={380} at={14} rot={2} />
    <Say line="L03" text="SME IPO _matlab,_ *chhoti* companies ka IPO." y={980} size={84} />
  </Stage>
);

const L04: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Label t="NAYA MINIMUM APPLICATION" y={330} />
      <Lots y={400} at={word('L04', '4', -4)} step={9} />
      <Num from={0} to={100000} prefix="= ₹" at={word('L04', 'Total', -2)} dur={26} y={790} size={130} color={FL.mint} />
      <Say line="L04" text="_Naya hisaab:_ *4 lot,* har lot ₹25,000. Total +₹1 lakh.+" y={1010} size={76} />
    </Stage>
  );
};

const L05: React.FC = () => {
  const {at, word} = useCues();
  return (
    <Stage mode="night">
      <Label t="MINIMUM APPLICATION" y={330} mode="night" />
      <Chart pts={[1, 1, 2, 2, 2, 1]} at={at('L05') + 4} y={440} h={360} min={0} max={2.3} color={FL.saffron} mode="night" />
      <Tile x={120} y={860} w={400} h={180} at={word('L05', 'badhai', -6)} label="Pehle" value="₹1 lakh" mode="night" />
      <Tile x={560} y={860} w={400} h={180} at={word('L05', 'March', -4)} label="March 2025" value="₹2 lakh" tone="coral" mode="night" />
      <Say line="L05" text="Par yeh limit _kisne_ badhai thi? *Khud SEBI ne.* March 2025 mein." y={1080} size={70} mode="night" />
    </Stage>
  );
};

const L06: React.FC = () => (
  <Stage mode="night">
    <Float src="crowd.jpg" x={170} y={330} w={740} h={500} pos="50% 60%" />
    <Orbit cx={540} cy={580} r={350} at={8} color={FL.coral} />
    <Say line="L06" text="_Wajah?_ Chhote investor ko !risk! se door rakhna." y={1010} size={80} mode="night" />
  </Stage>
);

const L07: React.FC = () => {
  const {at} = useCues();
  return (
    <Stage>
      <Panels at={at('L07')} top={340} bottom={880} items={[<PanelFace key="a" bg={FL.mint} k="INVESTOR KI ENTRY" v="AASAAN" />, <PanelFace key="b" bg={FL.nightSoft} k="COMPANY KI SHART" v="SAKHT" />]} />
      <Say line="L07" text="Toh ab _kya badla?_ Company pe shart *sakht.*" y={980} size={84} />
    </Stage>
  );
};

const L08: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Label t="AVERAGE OPERATING PROFIT · 3 SAAL" y={350} />
      <Num from={1} to={3} prefix="₹" suffix=" cr" at={word('L08', '₹3', -8)} dur={22} y={400} size={250} color={FL.mint} />
      <Tile x={240} y={740} w={600} h={210} at={word('L08', 'Pehle', -4)} label="Pehle · 3 mein se 2 saal" value="₹1 crore" />
      <Say line="L08" text="Teen saal ka average _operating profit,_ kam se kam *₹3 crore.* Pehle ₹1 crore chalta tha." y={1010} size={64} />
    </Stage>
  );
};

const L09: React.FC = () => {
  const {at, word} = useCues();
  return (
    <Stage>
      <Label t="EK LOT" y={330} />
      <ShareGrid y={410} at={at('L09') - 6} pick={word('L09', 'ek', -6)} />
      <Say line="L09" text="Aur poora lot nahi, +ek share+ bhi _bech_ sakoge." y={990} size={84} />
    </Stage>
  );
};

const L10: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage mode="night">
      <Float src="nse.jpg" x={190} y={300} w={700} h={430} />
      <Big t="TWIST" y={750} at={word('L10', 'twist', -6)} color={FL.saffron} size={170} />
      <Say line="L10" text="Ab twist. *Market maker* rakhna, ab !zaroori nahi.!" y={1000} size={80} mode="night" />
    </Stage>
  );
};

const L11: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage mode="night">
      <Label t="MARKET MAKER" y={360} mode="night" />
      <Tile x={90} y={450} w={430} h={240} at={word('L11', 'khareedne', -6)} label="Aap becho" value="Khareede" tone="mint" mode="night" />
      <Tile x={560} y={490} w={430} h={240} at={word('L11', 'khareedne', 8)} label="Aap khareedo" value="Beche" tone="saffron" mode="night" />
      <Say line="L11" text="Yaani woh, jo _khareedne-bechne_ ko *taiyaar* rehta tha." y={900} size={80} mode="night" />
    </Stage>
  );
};

const L12: React.FC = () => {
  const {at} = useCues();
  return (
    <Stage mode="night" grid={false}>
      <Label t="KHAREEDAAR" y={440} mode="night" />
      <Big t="0" y={470} at={at('L12') - 2} color={FL.coral} size={330} />
      <Say line="L12" text="Khareedaar _na mila,_ toh aap !phanse.!" y={960} size={92} mode="night" />
    </Stage>
  );
};

const L13: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Label t="EXAMPLE" y={330} />
      <Tile x={90} y={410} w={430} h={230} at={word('L13', '₹1', -4)} label="Lagaya" value="₹1,00,000" />
      <Tile x={560} y={450} w={430} h={230} at={word('L13', '20%', -4)} label="Share gira" value="−20%" tone="coral" />
      <Num from={0} to={20000} prefix="−₹" at={word('L13', '20,000', -8)} dur={22} y={740} size={170} color={FL.coral} />
      <Say line="L13" text="_Socho,_ ₹1 lakh lagaya. Share 20% gira. !₹20,000! gaye." y={1000} size={78} />
    </Stage>
  );
};

const L14: React.FC = () => {
  const {at} = useCues();
  return (
    <Stage>
      <Panels at={at('L14')} top={340} bottom={880} items={[<PanelFace key="a" bg={FL.saffron} fg={FL.ink} k="ENTRY" v="AADHI" />, <PanelFace key="b" bg={FL.coral} k="RISK" v="POORA" />]} />
      <Say line="L14" text="Entry _sasti_ hui hai. !Risk nahi.!" y={990} size={96} />
    </Stage>
  );
};

const L15: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage mode="night">
      <Orbit cx={540} cy={600} r={260} at={4} />
      <Label t="LAGU HONE KI DATE" y={480} mode="night" />
      <Big t="?" y={500} at={word('L15', 'date', -10)} color={FL.saffron} size={230} />
      <Say line="L15" text="Aur _ruko._ Rule lagu hone ki *date* abhi aani baaki hai." y={970} size={80} mode="night" />
    </Stage>
  );
};

const L16: React.FC = () => {
  const {word} = useCues();
  return (
    <Stage>
      <Float src="phone.jpg" x={190} y={280} w={700} h={400} />
      <Tile x={90} y={730} w={430} h={200} at={word('L16', 'profit', -6)} label="Check 1" value="Profit" tone="mint" />
      <Tile x={560} y={760} w={430} h={200} at={word('L16', 'karz', -6)} label="Check 2" value="Karz" tone="coral" />
      <Say line="L16" text="Tab tak, company ka *profit* aur *karz* _padhna seekho._" y={1030} size={76} />
    </Stage>
  );
};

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

export const smeIpoOneLakh: FlowDef = {
  id: 'sme-ipo-one-lakh',
  timeline: timeline as Timeline,
  beats: {
    L01: {C: L01},
    L02: {C: L02, enter: 'iris', origin: [540, 600]},
    L03: {C: L03, enter: 'glide'},
    L04: {C: L04, enter: 'rise'},
    L05: {C: L05, enter: 'ink', origin: [540, 1400]},
    L06: {C: L06, enter: 'glide'},
    L07: {C: L07, enter: 'iris', origin: [540, 600]},
    L08: {C: L08, enter: 'rise'},
    L09: {C: L09, enter: 'glide'},
    L10: {C: L10, enter: 'ink', origin: [540, 500]},
    L11: {C: L11, enter: 'glide'},
    L12: {C: L12, enter: 'zoom'},
    L13: {C: L13, enter: 'iris', origin: [300, 600]},
    L14: {C: L14, enter: 'rise'},
    L15: {C: L15, enter: 'ink', origin: [540, 600]},
    L16: {C: L16, enter: 'glide'},
    L17: {C: L17, enter: 'fade'},
  },
};
