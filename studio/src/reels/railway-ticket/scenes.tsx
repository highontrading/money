import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Circle, Cross, Hand, Marker, Sfx, Stamp} from '../../components/paper';
import {ease} from '../../lib/motion';
import {useCues} from '../../lib/timeline';
import {Badge, Board, Desk, Device, Full, Heavy, Lines, Mark, Newspaper, Num, Paper, Print, Tag} from '../../v2/layers';
import {SignOffV2} from '../../v2/SignOffV2';
import {clipOr} from '../../v2/stock';
import {GRADE, V, VF} from '../../v2/theme';

const R = 'stock/railway-ticket/';

// Printed journey ticket used in the hook, the question beat and the cover.
export const Ticket: React.FC<{price: React.ReactNode; sub?: string}> = ({price, sub = 'SAFAR KA KHARCHA'}) => (
  <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column'}}>
    <div style={{background: '#1F3B73', color: V.white, fontFamily: VF.mono, fontWeight: 700, fontSize: 22, letterSpacing: 3, padding: '14px 28px', display: 'flex', justifyContent: 'space-between'}}>
      <span>INDIAN RAILWAYS</span><span>JOURNEY TICKET</span>
    </div>
    <div style={{display: 'flex', flex: 1}}>
      <div style={{flex: 1, padding: '20px 28px'}}>
        <div style={{fontFamily: VF.mono, fontSize: 20, letterSpacing: 2, color: V.inkSoft}}>FROM → TO</div>
        <div style={{fontFamily: VF.heavy, fontWeight: 900, fontSize: 40, color: V.ink, marginTop: 4}}>GHAR → MANZIL</div>
        <div style={{fontFamily: VF.mono, fontSize: 20, letterSpacing: 2, color: V.inkSoft, marginTop: 22}}>{sub}</div>
        <div style={{fontFamily: VF.heavy, fontWeight: 900, fontSize: 96, lineHeight: 1, color: V.ink}}>{price}</div>
      </div>
      <div style={{width: 150, borderLeft: '3px dashed rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{transform: 'rotate(-90deg)', fontFamily: VF.mono, fontWeight: 700, fontSize: 20, letterSpacing: 4, color: V.inkSoft, whiteSpace: 'nowrap'}}>COACH S4 · 32</div>
      </div>
    </div>
  </div>
);

// b01: ₹100 ka safar → ticket sirf ₹57
const B01: React.FC = () => {
  const {word} = useCues();
  return (
    <AbsoluteFill>
      <Desk surface="oak" seed="rt1" props={[{kind: 'note', x: -70, y: 250, rot: -14, w: 400}, {kind: 'cup', x: 780, y: 300, w: 280}, {kind: 'pen', x: 600, y: 1560, rot: 22, w: 260}, {kind: 'coins', x: -30, y: 1500, w: 220, rot: 10}]} />
      <Paper x={140} y={400} w={800} h={420} rot={-3} at={2} tint="#F8EFE4">
        <Ticket price={word('L01', '₹100', -2) <= useCurrentFrame() ? '₹100' : '₹ ?'} />
      </Paper>
      <Heavy words={['AAP', 'DETE', 'HO']} at={[word('L01', 'aap', -2), word('L01', 'dete', -2), word('L01', 'ho', -2)]} size={84} color={V.white} y={850} />
      <Num text="₹57" at={word('L01', '₹57', -2)} size={260} y={930} />
    </AbsoluteFill>
  );
};

// b02: reality break, baaki ₹43 sarkar bharti hai
const B02: React.FC = () => {
  const {word} = useCues();
  return (
    <Full src={R + 'crowd_bw.jpg'} dim={0.35}>
      <Heavy words={['BAAKI']} at={2} size={100} color={V.white} y={440} />
      <Num text="₹43" at={word('L02', '₹43', -2)} size={300} y={560} />
      <Heavy words={['SARKAR', {t: 'BHARTI', c: V.yellow}, 'HAI']} at={[word('L02', 'sarkar', -2), word('L02', 'bharti', -2), word('L02', 'hai', -2)]} size={110} color={V.white} y={900} />
    </Full>
  );
};

// b03: newspaper, 2024-25 subsidy ₹60,239 crore
const B03: React.FC = () => {
  const {word} = useCues();
  const n = word('L03', '60,239', -2);
  return (
    <AbsoluteFill>
      <Desk surface="walnut" seed="rt3" props={[{kind: 'glasses', x: 690, y: 250, w: 320, rot: 18}, {kind: 'pen', x: -120, y: 1520, rot: -18, w: 280}, {kind: 'clip', x: 900, y: 1450, rot: 20}]} />
      <Newspaper x={110} y={400} w={860} h={800} rot={-2} at={2} date="2024-25">
        <div style={{fontFamily: VF.heavy, fontWeight: 900, fontSize: 62, lineHeight: 1, color: V.ink, textTransform: 'uppercase', letterSpacing: -1}}>Ticket pe sarkari chhoot</div>
        <div style={{marginTop: 18, display: 'flex', alignItems: 'center', gap: 14}}>
          <Tag size={22}>Passenger subsidy</Tag>
          <Tag size={22} dark={false}>{'2024-25'}</Tag>
        </div>
        <div style={{height: 40}} />
        <Lines n={20} cols={2} gap={24} color="rgba(30,30,30,0.18)" />
      </Newspaper>
      <Num from={0} to={60239} fmt={(v) => '₹' + Math.round(v).toLocaleString('en-IN')} at={n} dur={16} size={170} y={880} />
      <Heavy words={['CRORE']} at={word('L03', 'crore', -2)} size={84} y={1060} />
      <Circle id="rt3c" cx={540} cy={970} rx={420} ry={125} at={word('L03', 'crore', 2)} />
    </AbsoluteFill>
  );
};

// b04: device beat, the minister said it in Parliament
const B04: React.FC = () => {
  const {word} = useCues();
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Desk surface="teak" seed="rt4" props={[{kind: 'notebook', x: -140, y: 1300, w: 330, rot: -12}, {kind: 'cup', x: 800, y: 1420, w: 260}]} />
      <Device kind="tv" x={110} y={420} w={860} rot={-2} at={2}>
        <Img src={staticFile(R + 'parliament.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: GRADE, transform: `scale(${1.05 + f / 2000})`}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, background: 'rgba(170,20,18,0.92)', color: V.white, fontFamily: VF.heavy, fontWeight: 900, fontSize: 34, padding: '10px 22px', textTransform: 'uppercase', opacity: ease(f, word('L04', 'railway', -4), word('L04', 'railway', 2))}}>
          Railway Minister · Parliament reply
        </div>
        <div style={{position: 'absolute', left: 18, top: 16, background: V.red, color: V.white, fontFamily: VF.mono, fontWeight: 700, fontSize: 20, padding: '4px 10px', letterSpacing: 2}}>● LIVE</div>
      </Device>
      <Heavy words={['PARLIAMENT', 'MEIN', {t: 'BATAYA', c: V.yellow}]} at={[word('L04', 'parliament', -2), word('L04', 'mein', -2), word('L04', 'bataya', -2)]} size={84} color={V.white} y={1000} />
    </AbsoluteFill>
  );
};

// b05: reality break, 720 crore+ yatri, har ek ko chhoot
const B05: React.FC = () => {
  const {word} = useCues();
  return (
    <Full {...clipOr(R + 'train_vertical.mp4', R + 'crowd2.jpg')} dim={0.32}>
      <Heavy words={['SAAL', 'MEIN']} at={[2, word('L05', 'mein', -2)]} size={96} color={V.white} y={430} />
      <Num from={0} to={720} fmt={(v) => Math.round(v) + ' CRORE+'} at={word('L05', '720', -2)} dur={18} size={140} y={570} />
      <Heavy words={['YATRI']} at={word('L05', 'yatri', -2)} size={120} color={V.white} y={760} />
      <Badge text="Har ek ko chhoot" at={word('L05', 'chhoot', -4)} x={540} y={1010} size={56} />
    </Full>
  );
};

// b06: reality break, freight: kamaai kahan se? maal gaadi
const B06: React.FC = () => {
  const {word} = useCues();
  return (
    <Full {...clipOr(R + 'freight_video.mp4', R + 'freight_photo.jpg')} pos="50% 55%" dim={0.34}>
      <Heavy words={['KAMAAI', 'KAHAN', 'SE?']} at={[2, word('L06', 'kahan', -2), word('L06', 'se', -2)]} size={100} color={V.white} y={440} />
      <Heavy words={[{t: 'MAAL', c: V.yellow}, {t: 'GAADI', c: V.yellow}]} at={[word('L06', 'maal', -2), word('L06', 'gaadi', -2)]} size={190} color={V.yellow} y={760} lh={0.9} />
    </Full>
  );
};

// b07: desk with cargo prints; most of the earnings come from here
const B07: React.FC = () => {
  const {word} = useCues();
  return (
    <AbsoluteFill>
      <Desk surface="grid" seed="rt7" props={[{kind: 'pen', x: 640, y: 1560, rot: 26, w: 260}, {kind: 'receipt', x: -60, y: 1420, rot: -8, w: 260}]} />
      <Print src={R + 'coal.jpg'} x={70} y={420} w={330} h={300} rot={-5} at={2} caption="Koyla" />
      <Print src={R + 'cement.jpg'} x={380} y={460} w={330} h={300} rot={3} at={word('L07', 'cement', -4)} caption="Cement" pos="50% 40%" />
      <Print src={R + 'grain.jpg'} x={690} y={410} w={320} h={300} rot={-2} at={word('L07', 'anaaj', -4)} caption="Anaaj" />
      <Heavy words={['KAMAAI', 'KA']} at={[word('L07', 'kamaai', -2), word('L07', 'ka', -2)]} size={90} y={850} />
      <Heavy words={[{t: 'BADA', c: V.red}, {t: 'HISSA', c: V.red}]} at={[word('L07', 'bada', -2), word('L07', 'hissa', -2)]} size={120} y={955} />
    </AbsoluteFill>
  );
};

const Block: React.FC<{x: number; y: number; w: number; h: number; at: number; bg: string; title: string; sub: string; color?: string}> = ({x, y, w, h, at, bg, title, sub, color = V.ink}) => {
  const f = useCurrentFrame();
  if (f < at) return <Sfx at={at} name="drop" volume={0.25} />;
  const p = ease(f, at, at + 6);
  return (
    <>
      <Sfx at={at} name="drop" volume={0.25} />
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: bg, border: `5px solid ${V.ink}`, boxShadow: `10px 14px 0 rgba(0,0,0,0.85)`, transform: `scale(${1.12 - 0.12 * p})`, opacity: p, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
        <div style={{fontFamily: VF.heavy, fontWeight: 900, fontSize: 64, lineHeight: 0.95, color, textTransform: 'uppercase'}}>{title}</div>
        <div style={{fontFamily: VF.mono, fontWeight: 700, fontSize: 24, letterSpacing: 2, color, marginTop: 12}}>{sub}</div>
      </div>
    </>
  );
};

// b08: concept board, freight fares cover the passenger loss
const B08: React.FC = () => {
  const {word} = useCues();
  const f = useCurrentFrame();
  const flow = word('L08', 'bharta', -6);
  return (
    <AbsoluteFill>
      <Board kind="white" />
      <Block x={90} y={460} w={400} h={300} at={2} bg={V.yellow} title="Maal gaadi" sub="BHAADA ↑" />
      <Block x={590} y={460} w={400} h={300} at={word('L08', 'yatriyon', -4)} bg={V.card} title="Yatri" sub="GHAATA ↓" />
      <Marker id="rt8a" d="M 500 610 Q 540 560 580 610" at={flow} dur={8} color={V.ink} width={10} />
      <Marker id="rt8b" d="M 560 590 L 582 612 L 556 628" at={flow + 6} dur={4} color={V.ink} width={10} />
      {[0, 1, 2].map((i) => {
        const s = flow + i * 6;
        if (f < s) return null;
        const p = Math.min(1, (f - s) / 18);
        return <div key={i} style={{position: 'absolute', left: 470 + p * 100, top: 700 - Math.sin(p * Math.PI) * 60, width: 50, height: 50, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #F1D27A, #B8902E 60%, #7A5C14)', boxShadow: '2px 4px 6px rgba(0,0,0,0.4)', fontFamily: VF.heavy, fontWeight: 900, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#5A4210', opacity: p < 1 ? 1 : 0}}>₹</div>;
      })}
      <Hand x={250} y={810} at={word('L08', 'ghaata', -2)} size={52} rot={-3}>ghaata yahin se bharta hai ↑</Hand>
      <div style={{position: 'absolute', left: 60, right: 60, top: 980, textAlign: 'center', whiteSpace: 'nowrap', fontFamily: VF.heavy, fontWeight: 900, fontSize: 100, lineHeight: 1, letterSpacing: -2, color: V.ink, opacity: f >= word('L08', 'cross', -2) ? 1 : 0}}>
        <Mark at={word('L08', 'cross', -2)}>CROSS-SUBSIDY</Mark>
      </div>
      <Sfx at={word('L08', 'cross', -2)} name="hit" volume={0.35} />
    </AbsoluteFill>
  );
};

const PriceTag: React.FC<{x: number; y: number; at: number; label: string; rot: number}> = ({x, y, at, label, rot}) => {
  const f = useCurrentFrame();
  if (f < at) return <Sfx at={at} name="pop" volume={0.22} />;
  const swing = Math.sin((f - at) / 5) * 6 * Math.exp(-(f - at) / 20);
  return (
    <>
      <Sfx at={at} name="pop" volume={0.22} />
      <div style={{position: 'absolute', left: x, top: y, transformOrigin: '50% 0%', transform: `rotate(${rot + swing}deg)`, filter: 'drop-shadow(6px 10px 10px rgba(0,0,0,0.45))'}}>
        <div style={{width: 2, height: 60, background: '#333', margin: '0 auto'}} />
        <div style={{width: 230, background: V.card, borderRadius: 10, padding: '18px 14px 16px', textAlign: 'center', clipPath: 'polygon(20% 0, 80% 0, 100% 12%, 100% 100%, 0 100%, 0 12%)'}}>
          <div style={{width: 16, height: 16, borderRadius: '50%', background: '#555', margin: '0 auto 8px'}} />
          <div style={{fontFamily: VF.heavy, fontWeight: 900, fontSize: 40, color: V.ink, textTransform: 'uppercase'}}>{label}</div>
          <div style={{fontFamily: VF.heavy, fontWeight: 900, fontSize: 46, color: V.red}}>₹ ↑</div>
        </div>
      </div>
    </>
  );
};

// b09: freight is pricey, and that cost shows up in what we buy
const B09: React.FC = () => {
  const {word} = useCues();
  return (
    <AbsoluteFill>
      <Desk surface="oak" seed="rt9" props={[{kind: 'coins', x: 820, y: 1480, w: 230, rot: -10}, {kind: 'glasses', x: -80, y: 1450, w: 300, rot: -16}]} />
      <Paper x={120} y={410} w={840} h={300} rot={-2} at={2} lined>
        <div style={{padding: '24px 34px'}}>
          <Tag size={22}>Freight bill</Tag>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 26}}>
            <div style={{fontFamily: VF.heavy, fontWeight: 900, fontSize: 64, color: V.ink, textTransform: 'uppercase'}}>Maal ka bhaada</div>
            <div style={{fontFamily: VF.heavy, fontWeight: 900, fontSize: 80, color: V.red}}>↑↑</div>
          </div>
        </div>
      </Paper>
      <Stamp id="rt9s" text="Mehenga" x={760} y={690} at={word('L09', 'mehenga', -2)} size={70} rot={-8} />
      <PriceTag x={110} y={760} at={word('L09', 'cheezon', -4)} label="Sabun" rot={-4} />
      <PriceTag x={420} y={740} at={word('L09', 'cheezon', 2)} label="Cement" rot={3} />
      <PriceTag x={730} y={770} at={word('L09', 'cheezon', 8)} label="Sabzi" rot={-2} />
      <Heavy words={['DAAM', 'MEIN', {t: 'JUDTA', c: V.yellow}, 'HAI']} at={[word('L09', 'daam', -2), word('L09', 'mein', -2), word('L09', 'judta', -2), word('L09', 'hai', -2)]} size={74} color={V.white} y={1090} />
    </AbsoluteFill>
  );
};

// b10: drama board, is the cheap ticket really cheap?
const B10: React.FC = () => {
  const {word} = useCues();
  return (
    <AbsoluteFill>
      <Board kind="drama" />
      <Paper x={250} y={420} w={580} h={300} rot={-6} at={2} tint="#F8EFE4" sfx="drop">
        <div style={{transform: 'scale(0.72)', transformOrigin: '0 0', width: 800, height: 420, position: 'relative'}}>
          <Ticket price="₹57" sub="AAPNE DIYE" />
        </div>
      </Paper>
      <Heavy words={['SAWAAL:']} at={word('L10', 'sawaal', -2)} size={72} color={V.white} y={760} out={word('L10', 'sasta', -2)} />
      <Heavy words={['SASTA', 'TICKET']} at={[word('L10', 'sasta', -2), word('L10', 'ticket', -2)]} size={100} color={V.white} y={770} />
      <Heavy words={[{t: 'SACH', c: V.yellow}, {t: 'MEIN', c: V.yellow}, {t: 'SASTA?', c: V.yellow}]} at={[word('L10', 'sach', -2), word('L10', 'mein', -2), word('L10', 'hai?', -6)]} size={84} y={880} />
      <Heavy words={['YA', 'KAHIN', 'AUR', 'CHUKA', 'RAHE', 'HAIN?']} at={[word('L10', 'ya', -2), word('L10', 'kahin', -2), word('L10', 'aur', -2), word('L10', 'chuka', -2), word('L10', 'rahe', -2), word('L10', 'hain?', -2)]} size={56} color={V.white} y={990} />
      <Cross id="rt10x" x={430} y={560} w={300} h={110} at={word('L10', 'kahin', 2)} color={V.yellow} />
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => (
  <SignOffV2 share="L11" sign="L12" surface="walnut" who="us dost ko jo kehta hai train mehengi hai →" note="PASSENGER SUBSIDY ₹60,239 CR (2024-25), ~43% · RAILWAY MINISTER, PARLIAMENT" />
);

export const SCENES: Record<string, React.FC> = {b01: B01, b02: B02, b03: B03, b04: B04, b05: B05, b06: B06, b07: B07, b08: B08, b09: B09, b10: B10, outro: Outro};
