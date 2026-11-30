import React, {useContext} from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Circle, Hand, Marker, Stamp} from '../../components/paper';
import {clamp, ease} from '../../lib/motion';
import {SceneCtx, useCues, useTL} from '../../lib/timeline';
import {Badge, CutOut, Desk, Device, Full, Heavy, Lines, Mark, Num, Paper, Print, Tag} from '../../v2/layers';
import {SignOffV2} from '../../v2/SignOffV2';
import {clipOr} from '../../v2/stock';
import {V, VF} from '../../v2/theme';

const COIN = (n: 1 | 2 | 5 | 10) => `stock/coin-cost/cut/r${n}.png`;

// Scene-local frame of the i-th word of a line (when a needle would match twice).
const useWordAt = () => {
  const tl = useTL();
  const sc = useContext(SceneCtx);
  return (id: string, i: number, off = 0) => {
    const l = tl.lines.find((x) => x.id === id)!;
    return (l.words[i] ?? l.words[l.words.length - 1]).start - sc.start + off;
  };
};

// b01: ₹1 coin, costs ₹1.11 to make
const B01: React.FC = () => {
  const {word} = useCues();
  return (
    <AbsoluteFill>
      <Desk surface="oak" seed="c1" props={[{kind: 'note', x: -90, y: 300, rot: -16, w: 420}, {kind: 'pen', x: 660, y: 1500, rot: 22, w: 260}, {kind: 'cup', x: 790, y: 300, w: 300}]} />
      <CutOut src={COIN(1)} x={270} y={330} w={540} rot={-8} at={2} />
      <Heavy words={['BANANE', {t: 'MEIN', c: V.yellow}]} at={word('L01', 'banane', -2)} size={110} y={865} color={V.white} />
      <Num text="₹1.11" at={word('L01', '1.11', -2)} size={235} y={975} />
    </AbsoluteFill>
  );
};

// b02: loss on every coin
const B02: React.FC = () => {
  const {word} = useCues();
  const g = word('L02', 'ghaate', -2);
  return (
    <AbsoluteFill>
      <Desk surface="slate" seed="c2" props={[{kind: 'coins', x: 760, y: 1450, w: 260, rot: 10}, {kind: 'clip', x: 80, y: 1480, rot: -30}]} />
      <CutOut src={COIN(1)} x={290} y={330} w={500} rot={6} at={1} />
      <Heavy words={['HAR', 'SIKKE', 'PE']} at={word('L02', 'har', -2)} size={110} color={V.white} y={860} />
      <Heavy words={[{t: 'GHAATA', c: V.red}]} at={g} size={190} y={985} />
      <Marker id="c2arrow" d="M900,430 Q915,620 905,760" at={g} dur={6} width={14} />
      <Marker id="c2head" d="M860,700 L905,770 L950,700" at={g + 6} dur={4} width={14} />
    </AbsoluteFill>
  );
};

// b03: the 2018 RTI document; metal has got costlier since
const B03: React.FC = () => {
  const {word} = useCues();
  const f = useCurrentFrame();
  const rti = word('L03', 'rti', -4);
  const y18 = word('L03', '2018', -3);
  return (
    <AbsoluteFill>
      <Desk surface="grid" seed="c3" props={[{kind: 'pen', x: 690, y: 1470, rot: -28, w: 250}, {kind: 'glasses', x: -60, y: 1440, w: 320, rot: 18}]} />
      <Paper x={100} y={440} w={880} h={690} rot={-2} at={2} sfx="slide">
        <div style={{padding: '34px 44px'}}>
          <div style={{fontFamily: VF.type, fontSize: 40, color: V.ink, letterSpacing: 1}}>RIGHT TO INFORMATION</div>
          <div style={{fontFamily: VF.type, fontSize: 28, color: V.inkSoft, marginTop: 8}}>Reply · cost of minting, per coin</div>
          <div style={{height: 4, background: V.ink, margin: '20px 0 26px'}} />
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: VF.type, fontSize: 60, color: V.ink}}>
            <span>₹1 coin</span><span><Mark at={word('L03', 'hisaab', -2)}>₹1.11</Mark></span>
          </div>
          <div style={{marginTop: 26}}><Lines n={3} gap={26} /></div>
          <div style={{position: 'absolute', right: 50, bottom: 40, fontFamily: VF.heavy, fontWeight: 900, fontSize: 150, lineHeight: 1, color: V.ink, letterSpacing: -4, opacity: interpolate(f - y18, [0, 4], [0, 1], clamp)}}>2018</div>
        </div>
      </Paper>
      <Circle id="c3c" cx={735} cy={1035} rx={235} ry={95} at={rti} />
      <Stamp id="c3s" text="RTI" sub="REPLY" x={320} y={1000} at={rti + 4} size={84} rot={-12} />
      <Heavy words={['RTI', {t: 'REPLY', c: V.yellow}]} at={rti} size={100} y={310} x={360} w={620} align="right" color={V.ink} />
      <Hand x={150} y={1150} at={word('L03', 'metal', -2)} size={58} rot={-3} color={V.red}>metal aur mehenga ↑</Hand>
    </AbsoluteFill>
  );
};

// b04: ₹10 coin costs only ₹5.54
const B04: React.FC = () => {
  const {word} = useCues();
  return (
    <AbsoluteFill>
      <Desk surface="walnut" seed="c4" props={[{kind: 'receipt', x: -80, y: 260, rot: 12, w: 320}, {kind: 'coins', x: 770, y: 1460, w: 260, rot: -15}]} />
      <CutOut src={COIN(10)} x={280} y={330} w={520} rot={7} at={word('L04', '₹10', -6)} />
      <Heavy words={[{t: 'SIRF', c: V.yellow}]} at={word('L04', 'sirf', -2)} size={115} y={865} color={V.white} />
      <Num text="₹5.54" at={word('L04', '5.54', -2)} size={235} y={975} />
    </AbsoluteFill>
  );
};

// b05: the mint's bill — ₹5 coin ₹3.69, ₹2 coin ₹1.28
const Row: React.FC<{coin: 1 | 2 | 5 | 10; label: string; value: string; at: number; vAt: number}> = ({coin, label, value, at, vAt}) => {
  const f = useCurrentFrame();
  if (f < at) return <div style={{height: 300}} />;
  const k = interpolate(f - vAt, [0, 3, 6], [1.4, 0.94, 1], clamp);
  return (
    <div style={{display: 'flex', alignItems: 'center', height: 300, borderBottom: '3px dashed rgba(0,0,0,0.25)', gap: 30}}>
      <div style={{width: 230, textAlign: 'center'}}>
        <Img src={staticFile(COIN(coin))} style={{width: 210, filter: 'drop-shadow(4px 8px 8px rgba(0,0,0,0.4))'}} />
        <div style={{fontFamily: VF.type, fontSize: 34, color: V.ink, marginTop: 4}}>{label}</div>
      </div>
      <div style={{flex: 1, textAlign: 'right', fontFamily: VF.heavy, fontWeight: 900, fontSize: 150, letterSpacing: -4, color: V.red, opacity: f >= vAt ? 1 : 0, transform: `scale(${k})`, transformOrigin: '100% 50%', textShadow: `5px 5px 0 ${V.redDeep}`}}>{value}</div>
    </div>
  );
};
const B05: React.FC = () => {
  const {word} = useCues();
  const done = word('L05', '1.28', 6);
  return (
    <AbsoluteFill>
      <Desk surface="kraft" seed="c5" props={[{kind: 'pen', x: 700, y: 1480, rot: 30, w: 250}, {kind: 'clip', x: 880, y: 300, rot: 14}]} />
      <Paper x={110} y={360} w={860} h={830} rot={1.5} at={1}>
        <div style={{padding: '30px 44px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Tag size={30}>Mint ka bill</Tag>
            <span style={{fontFamily: VF.type, fontSize: 32, color: V.inkSoft}}>per sikka</span>
          </div>
          <div style={{marginTop: 14}}>
            <Row coin={5} label="₹5 ka sikka" value="₹3.69" at={word('L05', '₹5', -4)} vAt={word('L05', '3.69', -2)} />
            <Row coin={2} label="₹2 ka sikka" value="₹1.28" at={word('L05', '₹2', -4)} vAt={word('L05', '1.28', -2)} />
          </div>
        </div>
      </Paper>
      <Stamp id="c5s" text="Keemat se kam" x={540} y={1105} at={done} size={70} rot={-6} />
    </AbsoluteFill>
  );
};

// b06: phone calculator 10 − 5.54 → ₹4.46 profit
const B06: React.FC = () => {
  const {word} = useCues();
  const f = useCurrentFrame();
  const r = word('L06', '4.46', -2);
  return (
    <AbsoluteFill>
      <Desk surface="grid" seed="c6" props={[{kind: 'notebook', x: 760, y: 1380, w: 300, rot: 12}, {kind: 'coins', x: -40, y: 1500, w: 250, rot: 8}]} />
      <Heavy words={['₹10', 'KE', 'SIKKE', 'PE']} at={word('L06', '₹10', -2)} size={100} x={20} w={1040} y={330} />
      <Device kind="phone" x={110} y={470} w={360} rot={-5} at={1}>
        <div style={{position: 'absolute', inset: 0, background: '#111', padding: '78px 22px 0', boxSizing: 'border-box', fontFamily: VF.sans}}>
          <div style={{textAlign: 'right', color: '#9A9A9A', fontSize: 40, fontWeight: 600}}>10 − 5.54</div>
          <div style={{textAlign: 'right', color: '#fff', fontSize: 84, fontWeight: 800, marginTop: 12, opacity: f >= r ? 1 : 0}}>4.46</div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginTop: 30}}>
            {['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+'].map((k) => (
              <div key={k} style={{height: 50, borderRadius: 25, background: '÷×−+='.includes(k) ? '#F09A1A' : '#333', color: '#fff', fontSize: 26, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{k}</div>
            ))}
          </div>
        </div>
      </Device>
      <Badge text="FAAYDA" at={word('L06', 'faayda', -2)} x={770} y={680} size={88} rot={4} />
      <Num text="₹4.46" at={r} size={235} y={960} />
    </AbsoluteFill>
  );
};

// b07: seigniorage, defined
const B07: React.FC = () => {
  const {word} = useCues();
  const f = useCurrentFrame();
  const p = word('L07', 'paisa', -2);
  const sg = word('L07', 'seigniorage', -3);
  return (
    <AbsoluteFill>
      <Desk surface="slate" seed="c7" props={[{kind: 'coins', x: 720, y: 1420, w: 300, rot: -10}, {kind: 'pen', x: -40, y: 1540, rot: -12, w: 260}]} />
      <Heavy words={['IS', 'FAAYDE', 'KA', {t: 'NAAM', c: V.yellow}]} at={word('L07', 'faayde', -4)} size={100} y={330} color={V.white} />
      <Paper x={70} y={500} w={940} h={600} rot={-1.5} at={word('L07', 'naam', -6)} grid>
        <div style={{padding: '34px 44px'}}>
          <Tag size={26}>Definition</Tag>
          <div style={{fontFamily: VF.heavy, fontWeight: 900, fontSize: 106, lineHeight: 1, letterSpacing: -3, color: V.ink, marginTop: 34, textTransform: 'uppercase', opacity: f >= sg ? 1 : 0, transform: `scale(${interpolate(f - sg, [0, 3, 6], [1.3, 0.95, 1], clamp)})`, transformOrigin: '0% 50%'}}>Seigniorage</div>
          <div style={{fontFamily: VF.type, fontSize: 38, color: V.inkSoft, marginTop: 10, opacity: f >= sg + 6 ? 1 : 0}}>(sin-yo-rej)</div>
          <div style={{fontFamily: VF.heavy, fontWeight: 900, fontSize: 76, lineHeight: 1.1, color: V.ink, marginTop: 40, textTransform: 'uppercase', opacity: f >= p ? 1 : 0, transform: `scale(${interpolate(f - p, [0, 3, 6], [1.3, 0.95, 1], clamp)})`, transformOrigin: '0% 50%'}}>
            = Paisa banane ka <Mark at={word('L07', 'munafa', -2)}>munafa</Mark>
          </div>
        </div>
      </Paper>
    </AbsoluteFill>
  );
};

// b08: coins — government / mint; notes — printed for RBI
const B08: React.FC = () => {
  const {word} = useCues();
  const n = word('L08', 'note', -4);
  return (
    <AbsoluteFill>
      <Desk surface="oak" seed="c8" props={[{kind: 'cup', x: 800, y: 1450, w: 280}, {kind: 'clip', x: 60, y: 1500, rot: -20}]} />
      <Print src="stock/coin-cost/coin_press_old.jpg" x={70} y={420} w={450} h={560} rot={-4} at={word('L08', 'sikke', -4)} pos="50% 40%" caption="Purana coin press" />
      <Heavy words={['SIKKE', '→', {t: 'SARKAR', c: V.yellow}]} at={word('L08', 'sarkar', -2)} size={52} x={60} w={480} y={1070} color={V.white} />
      <Print src="stock/coin-cost/notes_uv.jpg" x={560} y={470} w={450} h={560} rot={4} at={n} pos="50% 50%" caption="Notes" />
      <Heavy words={['NOTE', '→', {t: 'RBI', c: V.yellow}]} at={word('L08', 'rbi', -2)} size={52} x={540} w={490} y={1120} color={V.white} />
      <Tag size={22} style={{position: 'absolute', left: 130, top: 370, transform: 'rotate(-4deg)'}}>MINT</Tag>
    </AbsoluteFill>
  );
};

// b09: reality break — note printing costs far less than face value
const B09: React.FC = () => {
  const {word} = useCues();
  return (
    <Full {...clipOr('stock/coin-cost/printing_video.mp4', 'stock/coin-cost/notes_uv.jpg')} startSec={40} dim={0.34}>
      <div style={{position: 'absolute', left: 64, top: 330}}><Tag size={24} dark={false}>Note printing</Tag></div>
      <Heavy words={['CHHAPNE', 'KA', 'KHARCHA']} at={word('L09', 'chhapne', -2)} size={92} color={V.white} y={560} />
      <Heavy words={['KAHIN', {t: 'KAM', c: V.yellow}]} at={word('L09', 'kahin', -2)} size={150} color={V.white} y={800} />
      <Hand x={250} y={1010} at={word('L09', 'keemat', -2)} size={56} rot={-3} color={V.white}>...uski keemat se</Hand>
    </Full>
  );
};

// b10: why make ₹1 coins at all? change
const B10: React.FC = () => {
  const {word} = useCues();
  const k = word('L10', 'kyunki', -2);
  return (
    <Full src="stock/coin-cost/coins_hand.jpg" pos="50% 55%" dim={0.32}>
      <Heavy words={['₹1', 'KA', 'SIKKA']} at={word('L10', 'sikka', -4)} size={96} color={V.white} y={480} out={k} />
      <Heavy words={['KYUN', 'BANATE', 'HAIN?']} at={word('L10', 'banate', -2)} size={110} color={V.white} y={600} out={k} />
      <Badge text="KHULLA" at={word('L10', 'khulla', -2)} x={540} y={640} size={130} />
      <Heavy words={[{t: 'ZAROORI', c: V.white}]} at={word('L10', 'zaroori', -2)} size={110} y={800} />
    </Full>
  );
};

// b11: coin lasts years; notes tear
const TornNote: React.FC<{x: number; y: number; w: number; at: number}> = ({x, y, w, at}) => {
  const f = useCurrentFrame();
  const h = w * 0.47;
  const p = ease(f, at, at + 8);
  const half = (side: 'l' | 'r') => (
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, clipPath: side === 'l' ? `polygon(0 0, 52% 0, 47% 18%, 54% 33%, 46% 52%, 53% 70%, 47% 86%, 51% 100%, 0 100%)` : `polygon(52% 0, 100% 0, 100% 100%, 51% 100%, 47% 86%, 53% 70%, 46% 52%, 54% 33%, 47% 18%)`,
      transform: side === 'l' ? `translate(${-40 * p}px, ${10 * p}px) rotate(${-8 * p}deg)` : `translate(${40 * p}px, ${-6 * p}px) rotate(${9 * p}deg)`, transformOrigin: side === 'l' ? '0% 50%' : '100% 50%'}}>
      <Img src={staticFile('img/proc/note500.jpg')} style={{width: w, height: h, objectFit: 'cover', filter: 'saturate(0.8) sepia(0.25)'}} />
    </div>
  );
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, filter: 'drop-shadow(6px 12px 14px rgba(0,0,0,0.5))'}}>{half('l')}{half('r')}</div>;
};
const B11: React.FC = () => {
  const {word} = useCues();
  const ph = word('L11', 'phat', -2);
  return (
    <AbsoluteFill>
      <Desk surface="slate" seed="c11" props={[{kind: 'pen', x: 640, y: 1500, rot: 18, w: 260}]} />
      <CutOut src={COIN(1)} x={70} y={420} w={440} rot={-6} at={1} />
      <Heavy words={['SAALON']} at={word('L11', 'saalon', -2)} size={104} color={V.white} x={50} w={500} y={860} />
      <Heavy words={[{t: 'CHALTA', c: V.green}]} at={word('L11', 'chalta', -2)} size={104} x={50} w={500} y={970} />
      <TornNote x={545} y={540} w={470} at={ph} />
      <Heavy words={['NOTE']} at={word('L11', 'note', -2)} size={104} color={V.white} x={540} w={480} y={860} />
      <Heavy words={[{t: 'PHAT', c: V.red}, {t: 'JAATA', c: V.red}]} at={ph} size={104} x={540} w={480} y={970} />
    </AbsoluteFill>
  );
};

// b12: remember — a ₹1 coin is worth more than ₹1
const B12: React.FC = () => {
  const {word} = useCues();
  const wAt = useWordAt();
  const z = word('L12', 'zyada', -2);
  return (
    <AbsoluteFill>
      <Desk surface="oak" seed="c12" props={[{kind: 'note', x: 700, y: 1470, rot: 14, w: 400}, {kind: 'glasses', x: -70, y: 300, w: 320, rot: -18}]} />
      <CutOut src={COIN(1)} x={270} y={430} w={540} rot={4} at={1} />
      <Heavy words={['YAAD', {t: 'RAKHNA', c: V.yellow}]} at={word('L12', 'yaad', -2)} size={104} y={320} color={V.white} />
      <Heavy words={[{t: '₹1', c: V.red}, 'SE', {t: 'ZYADA', c: V.yellow}, 'KA']} at={[wAt('L12', 10, -2), word('L12', 'se', -2), z, word('L12', 'ka', -2) > z ? word('L12', 'ka', -2) : z + 6]} size={120} y={960} color={V.white} />
      <Circle id="c12c" cx={540} cy={700} rx={315} ry={300} at={z} />
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => (
  <SignOffV2 share="L13" sign="L14" surface="walnut" who="us dost ko jo khulle ke liye ladta hai →"
    note={<>₹1 COIN ₹1.11 · ₹10 COIN ₹5.54 · RBI REPLY TO AN RTI, 2018 (HYDERABAD MINT AVERAGES) · CURRENT COSTS NOT PUBLIC</>} />
);

export const SCENES: Record<string, React.FC> = {b01: B01, b02: B02, b03: B03, b04: B04, b05: B05, b06: B06, b07: B07, b08: B08, b09: B09, b10: B10, b11: B11, b12: B12, outro: Outro};

