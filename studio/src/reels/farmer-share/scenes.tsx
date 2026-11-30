import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {Circle, Cross, Hand, Marker, Stamp} from '../../components/paper';
import {ease} from '../../lib/motion';
import {useCues} from '../../lib/timeline';
import {Badge, Board, CutOut, Desk, Device, Full, Heavy, Lines, Num, Paper, Print, Tag} from '../../v2/layers';
import {SignOffV2} from '../../v2/SignOffV2';
import {V, VF} from '../../v2/theme';

const P = (k: string) => `stock/farmer-share/${k}`;

// b01: reality break at the onion market.
const B01: React.FC = () => {
  const {word} = useCues();
  return (
    <Full src={P('onion_market.jpg')} pos="50% 55%">
      <div style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center'}}><Tag size={26}>Aapne kharida</Tag></div>
      <Heavy words={[{t: '₹100', c: V.red, at: word('L01', '100', -2)}, {t: 'KA', at: word('L01', 'ka', -2)}]} at={0} size={190} color={V.white} y={530} />
      <Heavy words={[{t: 'PYAAZ', c: V.yellow, at: word('L01', 'pyaaz', -2)}]} at={0} size={210} color={V.white} y={740} />
    </Full>
  );
};

// b02: the ₹100 strip; two thirds tear away, the farmer keeps ₹36.
const B02: React.FC = () => {
  const {word} = useCues();
  const kis = word('L02', 'kisaan', -3);
  const sirf = word('L02', 'sirf', -2);
  return (
    <AbsoluteFill>
      <Desk surface="teak" seed="fs2" props={[{kind: 'pen', x: 640, y: 1560, rot: 20, w: 260}, {kind: 'coins', x: 820, y: 300, w: 220, rot: 10}, {kind: 'receipt', x: -90, y: 1420, w: 260, rot: -12}]} />
      <Print src={P('farmer_field.jpg')} x={110} y={410} w={430} h={300} rot={-4} at={kis} caption="kisaan" />
      <Heavy words={['KISAAN', 'KO', 'MILE?']} at={kis} size={104} color={V.white} align="left" x={580} y={470} w={420} />
      {/* ₹100 strip: left third stays, the rest is torn off */}
      <Paper x={90} y={790} w={324} h={140} rot={-1} at={2} tint={V.yellow} sfx={null}>
        <div style={{fontFamily: VF.heavy, fontWeight: 900, fontSize: 46, color: V.ink, padding: '44px 0 0 24px'}}>KISAAN</div>
      </Paper>
      <Paper x={414} y={790} w={576} h={140} rot={-1} at={2} out={sirf + 8} tint={V.card}>
        <div style={{fontFamily: VF.heavy, fontWeight: 900, fontSize: 64, color: V.ink, padding: '34px 0 0 30px'}}>BAAKI SAB</div>
      </Paper>
      <Cross id="fs2x" x={440} y={800} w={520} h={120} at={sirf} out={sirf + 8} />
      <Num text="₹36" at={word('L02', '36', -2)} size={250} y={960} x={60} w={380} align="left" />
      <Hand x={470} y={1050} at={word('L02', '36', 4)} size={56} rot={-4} color={V.white}>← sirf ek tihaai</Hand>
    </AbsoluteFill>
  );
};

// b03: tomato ₹33, potato ₹37 as cut-outs on a cutting mat.
const B03: React.FC = () => {
  const {word} = useCues();
  const tam = word('L03', 'tamatar', -3);
  const alu = word('L03', 'aalu', -3);
  return (
    <AbsoluteFill>
      <Desk surface="grid" seed="fs3" props={[{kind: 'clip', x: 900, y: 300, rot: 20}, {kind: 'pen', x: -120, y: 1500, rot: -15, w: 240}]} />
      <Heavy words={['TAMATAR']} at={tam} size={100} color={V.ink} x={40} y={410} w={520} />
      <CutOut src={P('cut/tomato.png')} x={130} y={530} w={330} rot={-6} at={tam} />
      <Num text="₹33" at={word('L03', '33', -2)} size={230} x={20} y={870} w={540} />
      <Heavy words={['AALU']} at={alu} size={100} color={V.ink} x={540} y={410} w={480} />
      <CutOut src={P('cut/potato.png')} x={580} y={560} w={390} rot={8} at={alu} />
      <Num text="₹37" at={word('L03', '37', -2)} size={230} x={500} y={870} w={560} />
    </AbsoluteFill>
  );
};

// b04: the source document, with the farmers' share circled.
const B04: React.FC = () => {
  const {word} = useCues();
  const row: React.CSSProperties = {display: 'flex', justifyContent: 'space-between', fontFamily: VF.type, fontSize: 38, color: V.ink, padding: '10px 0', borderBottom: '2px dashed rgba(0,0,0,0.2)'};
  return (
    <AbsoluteFill>
      <Desk surface="walnut" seed="fs4" props={[{kind: 'glasses', x: 640, y: 1430, rot: -12, w: 320}, {kind: 'cup', x: -80, y: 240, w: 300}]} />
      <Paper x={100} y={420} w={880} h={760} rot={2} at={2}>
        <div style={{padding: '40px 48px'}}>
          <Tag size={22}>RBI · Research study · 2024</Tag>
          <div style={{fontFamily: VF.type, fontSize: 40, lineHeight: 1.15, marginTop: 22, color: V.ink}}>Vegetables Inflation in India: Tomato, Onion, Potato</div>
          <div style={{marginTop: 22}}><Lines n={5} gap={22} /></div>
          <div style={{fontFamily: VF.mono, fontWeight: 700, fontSize: 22, letterSpacing: 2, marginTop: 18, color: V.inkSoft}}>FARMERS' SHARE IN THE CONSUMER RUPEE</div>
          <div style={{marginTop: 8, opacity: ease(useCurrentFrame(), 4, 10)}}>
            <div style={row}><span>Tomato</span><span>~33%</span></div>
            <div style={row}><span>Onion</span><span>~36%</span></div>
            <div style={row}><span>Potato</span><span>~37%</span></div>
          </div>
        </div>
      </Paper>
      <Circle id="fs4c" cx={540} cy={905} rx={400} ry={110} at={word('L04', 'hisaab', 4)} />
      <Stamp id="fs4s" text="RBI · 2024" x={740} y={1110} at={word('L04', '2024', -2)} size={64} rot={-10} />
    </AbsoluteFill>
  );
};

// b05: "₹64 kahan gaye?" and the start of the onion's journey.
const B05: React.FC = () => {
  const {word} = useCues();
  const chalo = word('L05', 'chalo', -3);
  return (
    <AbsoluteFill>
      <Desk surface="kraft" seed="fs5" props={[{kind: 'note', x: 700, y: 1450, rot: 14, w: 380}, {kind: 'notebook', x: -150, y: 260, rot: -10, w: 300}]} />
      <Heavy words={[{t: 'TOH', at: 2}, {t: 'BAAKI', at: word('L05', 'baaki', -2)}]} at={0} size={100} color={V.white} y={310} />
      <Num text="₹64" at={word('L05', '64', -2)} size={280} y={430} />
      <Heavy words={['KAHAN', {t: 'GAYE?', c: V.yellow}]} at={[word('L05', 'kahan', -2), word('L05', 'gaye', -2)]} size={118} color={V.white} x={30} w={1020} y={730} />
      <Print src={P('onion_sacks.jpg')} x={140} y={930} w={420} h={280} rot={-5} at={chalo} />
      <Hand x={600} y={1000} at={word('L05', 'pyaaz', -2)} size={64} rot={-6} color={V.white} w={420}>chalo, pyaaz ke saath →</Hand>
    </AbsoluteFill>
  );
};

// Route on a green cutting mat: two stops (prints) joined by a marker arrow.
const Stop: React.FC<{src: string; label: string; x: number; y: number; at: number; rot: number}> = ({src, label, x, y, at, rot}) => (
  <Print src={P(src)} x={x} y={y} w={470} h={330} rot={rot} at={at} caption={label} />
);

// b06: khet -> mandi, and the first deductions.
const B06: React.FC = () => {
  const {word} = useCues();
  const mandi = word('L06', 'mandi', -3);
  const chips: [string, number][] = [['TRANSPORT', word('L06', 'transport', -3)], ['MANDI FEE', word('L06', 'fee', -3)], ['COMMISSION', word('L06', 'commission', -3)]];
  return (
    <AbsoluteFill>
      <Desk surface="greenmat" seed="fs6" props={[{kind: 'pen', x: 680, y: 1560, rot: 25, w: 250}]} />
      <Stop src="farmer_field.jpg" label="khet" x={80} y={410} at={2} rot={-3} />
      <Marker id="fs6a" d="M 400 760 Q 520 860 620 760" at={mandi - 6} dur={8} color={V.yellow} width={10} />
      <Stop src="mandi_baskets.jpg" label="mandi" x={540} y={480} at={mandi} rot={3} />
      {chips.map(([t, a], i) => (
        <Paper key={t} x={110 + i * 40} y={880 + i * 112} w={560} h={96} rot={[-2, 1.5, -1][i]} at={a} tint={V.card}>
          <div style={{display: 'flex', alignItems: 'center', height: '100%', padding: '0 26px', gap: 18, fontFamily: VF.heavy, fontWeight: 900, fontSize: 54, color: V.ink}}>
            <span style={{color: V.red}}>−</span>{t}
          </div>
        </Paper>
      ))}
    </AbsoluteFill>
  );
};

// The consumer's ₹100 as a bar; each middle hand takes a slice, the farmer keeps the first third.
const SplitBar: React.FC<{at: number; cuts: number[]}> = ({at, cuts}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const segs: [string, number, string][] = [['KISAAN', 36, V.yellow], ['MANDI', 18, '#E8E3D6'], ['WHOLESALER', 22, '#D9D2C1'], ['RETAILER', 24, '#C9C0AB']];
  return (
    <div style={{position: 'absolute', left: 80, top: 850, width: 920, height: 104, display: 'flex', border: `4px solid ${V.ink}`, background: '#fff', boxShadow: `8px 14px 18px ${V.shadow}`}}>
      {segs.map(([t, w, c], i) => {
        const on = i === 0 || f >= cuts[i - 1];
        return (
          <div key={t} style={{width: `${w}%`, background: on ? c : '#fff', borderLeft: i ? `3px dashed ${V.ink}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: VF.heavy, fontWeight: 900, fontSize: i === 0 ? 34 : 24, color: V.ink, opacity: on ? 1 : 0.25}}>{on ? t : ''}</div>
        );
      })}
    </div>
  );
};

// b07: wholesaler -> retailer; every hand takes a share.
const B07: React.FC = () => {
  const {word} = useCues();
  const ret = word('L07', 'retailer', -3);
  return (
    <AbsoluteFill>
      <Desk surface="greenmat" seed="fs7" props={[{kind: 'coins', x: 820, y: 1500, w: 240, rot: -8}]} />
      <Stop src="truck_loading.jpg" label="wholesaler" x={80} y={410} at={2} rot={-2} />
      <Marker id="fs7a" d="M 400 760 Q 520 860 620 760" at={ret - 6} dur={8} color={V.yellow} width={10} />
      <Stop src="vendor.jpg" label="retailer" x={540} y={480} at={ret} rot={3} />
      <SplitBar at={2} cuts={[word('L07', 'mandi', -2), word('L07', 'wholesaler', -2), word('L07', 'retailer', -2)]} />
      <Heavy words={[{t: 'HAR', at: word('L07', 'har', -2)}, {t: 'HAATH,', at: word('L07', 'haath', -2)}]} at={0} size={104} color={V.white} y={985} />
      <Heavy words={[{t: 'APNA', at: word('L07', 'apna', -2)}, {t: 'HISSA', c: V.yellow, at: word('L07', 'hissa', -2)}]} at={0} size={104} color={V.white} y={1090} />
    </AbsoluteFill>
  );
};

// b08: reality break: stock that spoils on the way adds to the price.
const B08: React.FC = () => {
  const {word} = useCues();
  return (
    <Full src={P('onion_field.jpg')} pos="50% 50%" dim={0.35}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 370, textAlign: 'center'}}><Tag size={26}>Raste mein</Tag></div>
      <Heavy words={[{t: 'KUCH', at: 4}, {t: 'MAAL', at: word('L08', 'maal', -2)}]} at={0} size={120} color={V.white} x={30} w={1020} y={440} />
      <Heavy words={[{t: 'SAD', c: V.red, at: word('L08', 'sad', -2)}, {t: 'JAATA', at: word('L08', 'jaata', -2)}, {t: 'HAI', at: word('L08', 'hai', -2)}]} at={0} size={120} color={V.white} x={30} w={1020} y={580} />
      <Badge text="Nuksaan bhi daam mein" at={word('L08', 'nuksaan', -2)} x={540} y={900} size={64} color={V.red} textColor={V.white} rot={-3} />
    </Full>
  );
};

// b09: reality break at a milk co-operative: farmers get about ₹70.
const B09: React.FC = () => {
  const {word} = useCues();
  return (
    <Full src={P('milk_coop.jpg')} pos="50% 50%">
      <Heavy words={[{t: 'AB', at: word('L09', 'ab', -2)}, {t: 'DOODH', c: V.yellow, at: word('L09', 'doodh', -2)}]} at={0} size={150} color={V.white} y={430} />
      <Heavy words={['KISAAN', 'KO']} at={word('L09', 'kisaan', -2)} size={110} color={V.white} y={630} />
      <Num text="₹70" at={word('L09', '70', -2)} size={300} y={770} />
    </Full>
  );
};

// b10: why milk works: a strong chain. Bars compare the two shares.
const Bar: React.FC<{label: string; value: string; frac: number; color: string; y: number; at: number}> = ({label, value, frac, color, y, at}) => {
  const f = useCurrentFrame();
  const p = ease(f, at, at + 12);
  return (
    <div style={{position: 'absolute', left: 120, top: y, width: 840, opacity: f >= at ? 1 : 0}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: VF.heavy, fontWeight: 900, fontSize: 46, color: V.ink, textTransform: 'uppercase'}}><span>{label}</span><span>{value}</span></div>
      <div style={{marginTop: 8, height: 64, background: 'rgba(0,0,0,0.08)', border: `3px solid ${V.ink}`}}>
        <div style={{width: `${frac * 100 * p}%`, height: '100%', background: color}} />
      </div>
    </div>
  );
};

const B10: React.FC = () => {
  const {word} = useCues();
  const fark = word('L10', 'fark', -3);
  const badges: [string, number, number][] = [['Collection', word('L10', 'collection', -3), 1000], ['Cold storage', word('L10', 'cold', -3), 1095], ['Co-operatives', word('L10', 'co-operatives', -3), 1190]];
  return (
    <AbsoluteFill>
      <Board kind="white" />
      <Bar label="Doodh · kisaan ka hissa" value="~₹70" frac={0.7} color={V.green} y={400} at={fark} />
      <Bar label="Sabzi · kisaan ka hissa" value="~₹36" frac={0.36} color={V.red} y={540} at={fark + 6} />
      <Heavy words={[{t: 'CHAIN', at: word('L10', 'chain', -2)}, {t: 'MAJBOOT', c: V.greenDeep, at: word('L10', 'majboot', -2)}]} at={0} size={104} y={665} />
      {badges.map(([t, a, y], i) => <Badge key={t} text={t} at={a} x={[400, 640, 460][i]} y={y - 20} size={50} rot={[-3, 2, -2][i]} />)}
    </AbsoluteFill>
  );
};

// b11: what the study recommends.
const B11: React.FC = () => {
  const {word} = useCues();
  const kis = word('L11', 'kisaan', -3);
  return (
    <AbsoluteFill>
      <Desk surface="teak" seed="fs11" props={[{kind: 'glasses', x: -60, y: 1440, rot: 10, w: 320}, {kind: 'pen', x: 700, y: 300, rot: -30, w: 240}]} />
      <Paper x={130} y={400} w={820} h={330} rot={-2} at={2} lined>
        <div style={{padding: '34px 44px'}}>
          <Tag size={22}>Study kehti hai</Tag>
          <div style={{fontFamily: VF.hand, fontWeight: 700, fontSize: 64, marginTop: 20, color: V.ink}}>Marketing reform, storage, processing…</div>
        </div>
      </Paper>
      <Badge text="Storage + processing" at={word('L11', 'storage', -3)} x={540} y={830} size={74} rot={-2} />
      <Heavy words={['KISAAN', 'KA', {t: 'HISSA', c: V.yellow}, {t: '↑', c: V.green, at: word('L11', 'badhega', -2)}]} at={[kis, kis + 3, word('L11', 'hissa', -2), word('L11', 'badhega', -2)]} size={110} color={V.white} y={960} />
    </AbsoluteFill>
  );
};

// b12: the closing question, with a grocery app showing pricey onions.
const B12: React.FC = () => {
  const {word} = useCues();
  const meh = word('L12', 'mehenga', -3);
  return (
    <AbsoluteFill>
      <Board kind="white" />
      <Device kind="phone" x={70} y={420} w={330} rot={-6} at={2}>
        <div style={{position: 'absolute', inset: 0, background: '#F4F4F2', padding: '70px 22px 0', boxSizing: 'border-box', fontFamily: VF.sans}}>
          <div style={{fontWeight: 800, fontSize: 26, color: '#222'}}>Sabzi · Order</div>
          <div style={{marginTop: 18, background: '#fff', borderRadius: 14, overflow: 'hidden', boxShadow: '0 2px 6px rgba(0,0,0,0.12)'}}>
            <div style={{height: 150, backgroundImage: `url(${staticFile(P('onion_sacks.jpg'))})`, backgroundSize: 'cover', backgroundPosition: 'center'}} />
            <div style={{padding: '14px 16px', fontWeight: 800, fontSize: 30, color: '#111'}}>Pyaaz · 1 kg</div>
          </div>
          <div style={{marginTop: 16, fontWeight: 700, fontSize: 22, color: '#666'}}>Add to cart →</div>
        </div>
      </Device>
      <Badge text="Mehenga?" at={meh} x={330} y={500} size={60} color={V.red} textColor={V.white} rot={8} />
      <Heavy words={[{t: 'PAISA', at: word('L12', 'paisa', -2)}, {t: 'JAA', at: word('L12', 'jaa', -2)}, {t: 'KAHAN', c: V.red, at: word('L12', 'kahan', -2)}, {t: 'RAHA', at: word('L12', 'raha', -2)}, {t: 'HAI?', at: word('L12', 'hai', -2)}]} at={0} size={112} align="left" x={450} w={590} y={560} />
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => (
  <SignOffV2 share="L13" sign="L14" surface="walnut" who="us dost ko jo sabzi wale se bhaav karta hai →" note="SOURCE: RBI WORKING PAPER 08/2024 · FARMERS' SHARE ~33–37% (TOP) · DAIRY ~70%" />
);

export const SCENES: Record<string, React.FC> = {b01: B01, b02: B02, b03: B03, b04: B04, b05: B05, b06: B06, b07: B07, b08: B08, b09: B09, b10: B10, b11: B11, b12: B12, outro: Outro};
