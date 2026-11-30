import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Circle, Cross, Marker, Sfx, Stamp} from '../../components/paper';
import {clamp, ease} from '../../lib/motion';
import {useCues} from '../../lib/timeline';
import {Badge, Board, CutOut, Desk, Device, Full, Heavy, Num, Paper, Print, Show, Tag} from '../../v2/layers';
import {SignOffV2} from '../../v2/SignOffV2';
import {V, VF} from '../../v2/theme';

const BARS = 'stock/household-gold/cut/gold_bars.png';

// Small bank / vault facade with a gold stack under it.
const Vault: React.FC<{x: number; y: number; w: number; at: number; label?: string; gold?: boolean}> = ({x, y, w, at, label, gold = true}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f - at, [0, 3, 6], [1.3, 0.95, 1], clamp);
  const h = w * 1.05;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${k})`, filter: 'drop-shadow(4px 8px 10px rgba(0,0,0,0.35))'}}>
      <svg width={w} height={w * 0.62} viewBox="0 0 100 62">
        <polygon points="50,2 98,22 2,22" fill={V.ink} />
        <rect x={6} y={24} width={88} height={6} fill={V.ink} />
        {[14, 32, 50, 68, 86].map((cx) => <rect key={cx} x={cx - 4} y={32} width={8} height={22} fill={V.inkSoft} />)}
        <rect x={2} y={55} width={96} height={7} fill={V.ink} />
      </svg>
      {gold ? <Img src={staticFile(BARS)} style={{position: 'absolute', left: w * 0.08, top: w * 0.6, width: w * 0.84}} /> : null}
      {label ? <div style={{position: 'absolute', left: 0, right: 0, top: -30, textAlign: 'center', fontFamily: VF.mono, fontWeight: 700, fontSize: 18, letterSpacing: 2, color: V.inkSoft}}>{label}</div> : null}
    </div>
  );
};

// Simple house icon for map beats.
const House: React.FC<{x: number; y: number; w: number; color?: string}> = ({x, y, w, color = V.ink}) => (
  <svg style={{position: 'absolute', left: x, top: y}} width={w} height={w} viewBox="0 0 100 100">
    <polygon points="50,8 94,46 6,46" fill={color} />
    <rect x={18} y={44} width={64} height={48} fill={color} />
    <rect x={42} y={62} width={16} height={30} fill={V.yellow} />
  </svg>
);

// ---------------------------------------------------------------- b01 ten central banks
const B01: React.FC = () => {
  const {word} = useCues();
  const f = useCurrentFrame();
  const t10 = word('L01', '10', -2);
  const mila = word('L01', 'mila', -2);
  const m = ease(f, mila, mila + 12);
  const vaults = Array.from({length: 10}).map((_, i) => {
    const col = i % 5, row = Math.floor(i / 5);
    const x0 = 95 + col * 182, y0 = 700 + row * 220;
    return {x: x0 + (450 - x0) * m, y: y0 + (800 - y0) * m, o: 1 - m * 0.85, at: t10 + i * 3};
  });
  return (
    <AbsoluteFill>
      <Board kind="white" />
      <Heavy words={['DUNIYA', 'KE']} at={0} size={100} y={330} x={40} w={1000} />
      <Heavy words={['10', 'SABSE', 'BADE']} at={[t10, word('L01', 'sabse', -2), word('L01', 'bade', -2)]} size={104} y={440} x={20} w={1040} />
      <Heavy words={[{t: 'CENTRAL', c: V.yellow}, {t: 'BANKS', c: V.yellow}]} at={word('L01', 'central', -2)} size={104} y={555} x={20} w={1040} />
      {vaults.map((v, i) => (f < v.at ? (
        <div key={'g' + i} style={{opacity: 0.22}}><Vault x={v.x} y={v.y} w={160} at={0} gold={false} /></div>
      ) : null))}
      {vaults.map((v, i) => (
        <div key={i} style={{opacity: v.o}}><Vault x={v.x} y={v.y} w={160} at={v.at} /></div>
      ))}
      <Show from={mila}>
        <CutOut src={BARS} x={280} y={720} w={520} at={mila + 6} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 1090, textAlign: 'center', opacity: ease(f, mila + 10, mila + 16)}}><Tag size={30}>Sab mila ke</Tag></div>
      </Show>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- b02 reality break
const B02: React.FC = () => {
  const {word} = useCues();
  return (
    <Full src="stock/household-gold/bangles_pile.jpg" pos="50% 50%" dim={0.35}>
      <Heavy words={['PHIR', 'BHI,']} at={word('L02', 'phir', -2)} size={100} color={V.white} y={420} />
      <Heavy words={['INDIAN', 'GHARON']} at={[word('L02', 'indian', -2), word('L02', 'gharon', -2)]} size={100} color={V.white} y={570} x={20} w={1040} />
      <Heavy words={['MEIN', {t: 'ZYADA', c: V.yellow}]} at={[word('L02', 'mein', -2), word('L02', 'zyada', -2)]} size={130} color={V.white} y={700} x={30} w={1020} />
      <Heavy words={['SONA']} at={word('L02', 'sona', -2)} size={170} color={V.white} y={860} />
    </Full>
  );
};

// ---------------------------------------------------------------- b03 25,000 tonne
const B03: React.FC = () => {
  const {word} = useCues();
  const n = word('L03', '25,000', -2);
  return (
    <AbsoluteFill>
      <Desk surface="walnut" seed="hg3" props={[{kind: 'pen', x: 640, y: 1540, rot: 18, w: 260}, {kind: 'glasses', x: -60, y: 1420, w: 320, rot: -12}, {kind: 'clip', x: 860, y: 300, rot: 20}]} />
      <Print src="stock/household-gold/bangles_hands.jpg" x={40} y={300} w={330} h={250} rot={-8} at={0} />
      <Paper x={150} y={520} w={780} h={620} rot={2} at={0} grid>
        <div style={{padding: '30px 40px'}}>
          <Tag size={24}>Gharon ka sona · andaza</Tag>
        </div>
      </Paper>
      <Num from={0} to={25000} at={n} dur={16} size={240} y={650} />
      <Heavy words={['TONNE']} at={word('L03', 'tonne', -2)} size={120} y={900} />
      <div style={{position: 'absolute', left: 230, top: 1040, display: 'flex', gap: 24, zIndex: 80}}>
        <Show from={word('L03', 'gharon', -2)}><Tag dark={false} size={30}>Gharon</Tag></Show>
        <Show from={word('L03', 'mandiron', -2)}><Tag dark={false} size={30}>+ Mandiron</Tag></Show>
      </div>
      <Show from={word('L03', 'andaza', 4)}><Stamp id="hg-andaza" text="Andaza" x={800} y={600} at={word('L03', 'andaza', 4)} size={56} rot={10} /></Show>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- b04 RBI 880 tonne
const B04: React.FC = () => {
  const {word} = useCues();
  return (
    <AbsoluteFill>
      <Desk surface="slate" seed="hg4" props={[{kind: 'notebook', x: -120, y: 1380, rot: -10, w: 300}, {kind: 'coins', x: 820, y: 1450, w: 230, rot: 20}]} />
      <Print src="img/rbi_tower.jpg" x={150} y={420} w={780} h={520} rot={-3} at={0} caption="RBI · Mumbai" pos="50% 30%" />
      <Show from={word('L04', 'rbi', -2)}><Badge text="RBI ke paas?" at={word('L04', 'rbi', -2)} x={700} y={450} size={60} color={V.yellow} rot={-4} /></Show>
      <Num text="880" at={word('L04', '880', -2)} size={250} y={890} />
      <Heavy words={['TONNE']} at={word('L04', 'tonne', -2)} size={110} y={1110} color={V.white} />
    </AbsoluteFill>
  );
};

// Steel almirah, right door swings open to show the gold.
const Almirah: React.FC<{x: number; y: number; w: number; h: number; openAt: number}> = ({x, y, w, h, openAt}) => {
  const f = useCurrentFrame();
  const p = ease(f, openAt, openAt + 10);
  const metal = 'linear-gradient(90deg, #8D9399 0%, #C9CED3 18%, #A3A9AF 50%, #D6DADE 80%, #8A9096 100%)';
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, filter: 'drop-shadow(10px 18px 22px rgba(0,0,0,0.5))'}}>
      <div style={{position: 'absolute', inset: 0, background: '#3B3F44', borderRadius: 10}} />
      <div style={{position: 'absolute', left: 18, top: 18, right: 18, bottom: 18, background: 'linear-gradient(180deg, #2A2C30, #17181A)'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: '46%', height: 10, background: '#55595E'}} />
        <Img src={staticFile(BARS)} style={{position: 'absolute', left: '52%', top: '18%', width: '44%'}} />
        <Img src={staticFile(BARS)} style={{position: 'absolute', left: '52%', top: '58%', width: '44%'}} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 0, width: w / 2, height: h, background: metal, borderRadius: '10px 0 0 10px', borderRight: '3px solid #6E747A'}}>
        <div style={{position: 'absolute', right: 18, top: '45%', width: 14, height: 70, borderRadius: 7, background: '#4B5056'}} />
      </div>
      <div style={{position: 'absolute', left: w / 2, top: 0, width: w / 2, height: h, background: metal, borderRadius: '0 10px 10px 0', transformOrigin: '100% 50%', transform: `perspective(1400px) rotateY(${-p * 105}deg)`, borderLeft: '3px solid #6E747A'}}>
        <div style={{position: 'absolute', left: 18, top: '45%', width: 14, height: 70, borderRadius: 7, background: '#4B5056'}} />
        <div style={{position: 'absolute', left: 40, top: '47%', width: 26, height: 26, borderRadius: 13, background: '#B08D2E'}} />
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- b05 almirah = gold reserve
const B05: React.FC = () => {
  const {word} = useCues();
  const f = useCurrentFrame();
  const lab = word('L05', 'gold', -2);
  return (
    <AbsoluteFill>
      <Desk surface="oak" seed="hg5" props={[{kind: 'pen', x: 700, y: 1540, rot: -18, w: 250}, {kind: 'coins', x: -60, y: 1450, w: 240, rot: 8}]} />
      <Heavy words={['DESH', 'KA', 'SABSE', 'BADA']} at={[word('L05', 'desh', -2), word('L05', 'ka', -2), word('L05', 'sabse', -2), word('L05', 'bada', -2)]} size={104} y={370} x={20} w={1040} color={V.white} />
      <Almirah x={190} y={600} w={700} h={560} openAt={word('L05', 'almari', -2)} />
      {f >= lab ? (
        <div style={{position: 'absolute', left: 230, top: 640, transform: `rotate(-6deg) scale(${interpolate(f - lab, [0, 3, 6], [1.3, 0.95, 1], clamp)})`, zIndex: 60, background: V.yellow, padding: '10px 22px', fontFamily: VF.heavy, fontWeight: 900, fontSize: 58, color: V.ink, boxShadow: `5px 10px 14px ${V.shadow}`}}>
          GOLD RESERVE
          <Sfx at={lab} name="stamp" volume={0.3} />
        </div>
      ) : null}
      <Heavy words={['AAPKI', {t: 'ALMARI', c: V.yellow}]} at={[word('L05', 'aapki', -2), word('L05', 'almari', -2)]} size={104} color={V.white} y={1090} x={20} w={1040} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- b06 bharosa: bank far, gold near
const B06: React.FC = () => {
  const {word} = useCues();
  const door = word('L06', 'door', -2);
  const paas = word('L06', 'paas', -2);
  return (
    <AbsoluteFill>
      <Desk surface="teak" seed="hg6" props={[{kind: 'cup', x: -80, y: 1450, w: 300}, {kind: 'pen', x: 700, y: 300, rot: -30, w: 240}]} />
      <Heavy words={['ITNA', 'SONA', 'KYUN?']} at={[word('L06', 'itna', -2), word('L06', 'sona', -2), word('L06', 'kyun', -2)]} size={100} y={385} color={V.white} />
      <Paper x={110} y={600} w={860} h={560} rot={-1.5} at={0} tint="#EFE9D8" grid>
        <svg width={860} height={560} style={{position: 'absolute', inset: 0}}>
          <path d="M150 450 C 300 420, 330 290, 480 260 S 690 150, 730 110" stroke="#8C6B3E" strokeWidth={10} fill="none" strokeDasharray="22 16" />
        </svg>
        <House x={70} y={370} w={150} />
        <div style={{position: 'absolute', left: 640, top: 30}}><Vault x={0} y={0} w={170} at={0} gold={false} /></div>
        <div style={{position: 'absolute', left: 650, top: 230, fontFamily: VF.mono, fontWeight: 700, fontSize: 24, letterSpacing: 2}}>BANK</div>
        <div style={{position: 'absolute', left: 60, top: 520, fontFamily: VF.mono, fontWeight: 700, fontSize: 24, letterSpacing: 2}}>GHAR</div>
        <Show from={door}><div style={{position: 'absolute', left: 430, top: 200, fontFamily: VF.hand, fontWeight: 700, fontSize: 64, color: V.red, transform: 'rotate(-12deg)'}}>bahut door…</div></Show>
      </Paper>
      <CutOut src={BARS} x={330} y={950} w={240} at={paas - 6} />
      <Circle id="hg6c" cx={450} cy={1030} rx={175} ry={110} at={paas} />
      <Show from={word('L06', 'bharosa', -2)}><Badge text="BHAROSA" at={word('L06', 'bharosa', -2)} x={770} y={1120} size={64} color={V.yellow} rot={4} /></Show>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- b07 gehna / girvi / mehngai
const Row: React.FC<{y: number; at: number; title: string; sub: string; children?: React.ReactNode; rot?: number}> = ({y, at, title, sub, children, rot = 0}) => (
  <Paper x={140} y={y} w={800} h={220} rot={rot} at={at}>
    <div style={{display: 'flex', alignItems: 'center', height: '100%', padding: '0 30px', gap: 28}}>
      <div style={{width: 200, height: 170, flexShrink: 0, position: 'relative', overflow: 'hidden', background: '#ddd'}}>{children}</div>
      <div>
        <div style={{fontFamily: VF.heavy, fontWeight: 900, fontSize: 64, lineHeight: 1, color: V.ink, textTransform: 'uppercase'}}>{title}</div>
        <div style={{fontFamily: VF.mono, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: V.inkSoft, marginTop: 10, textTransform: 'uppercase'}}>{sub}</div>
      </div>
    </div>
  </Paper>
);

const B07: React.FC = () => {
  const {word} = useCues();
  return (
    <AbsoluteFill>
      <Desk surface="oak" seed="hg7" props={[{kind: 'note', x: 700, y: 250, rot: 14, w: 380}, {kind: 'glasses', x: -40, y: 1500, w: 300, rot: 10}]} />
      <Row y={430} at={word('L07', 'shaadi', -4)} title="Shaadi" sub="gehna · stridhan" rot={-1.5}>
        <Img src={staticFile('stock/household-gold/bride_hands.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.8)'}} />
      </Row>
      <Row y={680} at={word('L07', 'mushkil', -4)} title="Girvi" sub="mushkil waqt mein" rot={1}>
        <div style={{position: 'absolute', inset: 0, background: '#F4F1EA', padding: 14, fontFamily: VF.type, fontSize: 18, color: V.ink}}>GOLD LOAN<br />RECEIPT<br /><span style={{fontSize: 14}}>WT: ___ g<br />AMT: ₹ ____</span></div>
      </Row>
      <Row y={930} at={word('L07', 'mehngai', -4)} title="Mehngai" sub="se bachaav" rot={-1}>
        <svg width={200} height={170} viewBox="0 0 200 170" style={{background: '#F4F1EA'}}>
          <polyline points="15,150 60,120 100,128 140,80 185,30" fill="none" stroke={V.ink} strokeWidth={8} />
          <polygon points="185,18 196,46 168,40" fill={V.ink} />
        </svg>
      </Row>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- b08 gold sleeps
const B08: React.FC = () => {
  const {word} = useCues();
  const f = useCurrentFrame();
  const byaaj = word('L08', 'byaaj', -4);
  const biz = word('L08', 'business', -4);
  return (
    <AbsoluteFill>
      <Board kind="dark" />
      <Heavy words={['EK', {t: 'DIKKAT', c: V.yellow}]} at={[word('L08', 'ek', -2), word('L08', 'dikkat', -2)]} size={104} color={V.white} y={390} />
      <Print src="stock/household-gold/bangle_dark.jpg" x={110} y={520} w={860} h={400} rot={-2} at={0} caption="almari ka sona" />
      <Show from={word('L08', 'kaam', -2)}>
        <div style={{position: 'absolute', left: 720, top: 520, fontFamily: VF.heavy, fontWeight: 900, fontSize: 80, color: V.white, opacity: 0.9, transform: `translateY(${-((f % 40) / 40) * 20}px)`, zIndex: 60}}>Z<span style={{fontSize: 60}}>z</span><span style={{fontSize: 44}}>z</span></div>
        <Stamp id="hg8s" text="Kaam nahi karta" x={540} y={870} at={word('L08', 'kaam', -2)} size={56} rot={-6} paper />
      </Show>
      <Heavy words={['NA', {t: 'BYAAJ,', c: V.yellow}]} at={[byaaj, byaaj + 4]} size={104} color={V.white} y={985} />
      <Heavy words={['NA', {t: 'BUSINESS', c: V.yellow}]} at={[biz, biz + 4]} size={104} color={V.white} y={1095} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- b09 import, dollar out
const B09: React.FC = () => {
  const {word} = useCues();
  const f = useCurrentFrame();
  const imp = word('L09', 'import', -2);
  const dol = word('L09', 'dollar', -2);
  const plane = ease(f, word('L09', 'zyaadatar', -2), imp + 6);
  // route from VIDESH (top right) to INDIA (bottom left) on the map
  const px = 760 - plane * 520, py = 560 + plane * 360;
  return (
    <AbsoluteFill>
      <Desk surface="slate" seed="hg9" props={[{kind: 'receipt', x: 820, y: 1360, rot: 12, w: 300}]} />
      <Paper x={100} y={420} w={880} h={760} rot={1} at={0} tint="#E8E2D2">
        <svg width={880} height={760} style={{position: 'absolute', inset: 0}}>
          <path d="M120 600 C 120 560, 160 520, 200 540 C 240 500, 250 600, 230 660 C 200 720, 140 700, 120 600 Z" fill="#CBBE9C" />
          <path d="M640 120 C 700 80, 820 110, 840 170 C 860 240, 760 260, 700 230 C 640 210, 600 160, 640 120 Z" fill="#CBBE9C" />
          <path d="M700 200 C 560 300, 360 380, 210 560" stroke="#8C6B3E" strokeWidth={6} fill="none" strokeDasharray="16 12" />
        </svg>
        <div style={{position: 'absolute', left: 100, top: 690, fontFamily: VF.mono, fontWeight: 700, fontSize: 26, letterSpacing: 3}}>INDIA</div>
        <div style={{position: 'absolute', left: 700, top: 270, fontFamily: VF.mono, fontWeight: 700, fontSize: 26, letterSpacing: 3}}>VIDESH</div>
      </Paper>
      <CutOut src={BARS} x={px - 90} y={py - 60} w={180} at={word('L09', 'zyaadatar', -4)} />
      <Show from={dol}>
        {[0, 1, 2, 3, 4].map((i) => {
          const t = Math.max(0, Math.min(1, (f - dol - i * 5) / 24));
          return t > 0 ? <div key={i} style={{position: 'absolute', left: 260 + t * 480, top: 900 - t * 380, fontFamily: VF.heavy, fontWeight: 900, fontSize: 90, color: V.green, textShadow: '4px 4px 0 #0B3D10, 8px 14px 18px rgba(0,0,0,0.5)', opacity: 1 - t * 0.3, zIndex: 70}}>$</div> : null;
        })}
        <div style={{position: 'absolute', left: 520, top: 1080, zIndex: 80}}><Tag size={30}>Dollar mein →</Tag></div>
      </Show>
      <Heavy words={[{t: 'IMPORT', c: V.yellow}]} at={imp} size={150} y={440} color={V.white} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- b10 schemes: home gold to bank
const B10: React.FC = () => {
  const {word} = useCues();
  const bank = word('L10', 'bank', -4);
  return (
    <AbsoluteFill>
      <Desk surface="walnut" seed="hg10" props={[{kind: 'coins', x: -40, y: 1400, w: 240, rot: -8}, {kind: 'pen', x: 640, y: 1560, rot: -15, w: 250}]} />
      <Heavy words={['SARKAR', 'KI', {t: 'SCHEMES', c: V.yellow}]} at={[word('L10', 'sarkar', -2), word('L10', 'sarkar', 2), word('L10', 'schemes', -2)]} size={104} y={390} color={V.white} x={20} w={1040} />
      <Paper x={90} y={600} w={380} h={420} rot={-4} at={0}>
        <House x={90} y={40} w={200} />
        <Img src={staticFile(BARS)} style={{position: 'absolute', left: 70, top: 250, width: 240}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 22, textAlign: 'center', fontFamily: VF.mono, fontWeight: 700, fontSize: 24, letterSpacing: 2}}>GHAR KA SONA</div>
      </Paper>
      <Paper x={610} y={600} w={380} h={420} rot={3} at={word('L10', 'taaki', -4)}>
        <div style={{position: 'absolute', left: 95, top: 60}}><Vault x={0} y={0} w={190} at={0} gold={false} /></div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 22, textAlign: 'center', fontFamily: VF.mono, fontWeight: 700, fontSize: 24, letterSpacing: 2}}>BANK</div>
      </Paper>
      <Marker id="hg10a" d="M440 760 Q 540 680 640 760" at={bank} dur={8} width={10} />
      <Marker id="hg10b" d="M612 742 L 642 762 L 610 784" at={bank + 8} dur={4} width={10} />
      <Show from={word('L10', 'kaam', -2)}><Badge text="Kaam kare ✓" at={word('L10', 'kaam', -2)} x={540} y={1110} size={70} /></Show>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- b11 Gold ETF on a phone
const B11: React.FC = () => {
  const {word} = useCues();
  const f = useCurrentFrame();
  const etf = word('L11', 'etf', -4);
  const fund = word('L11', 'fund', -4);
  const chart = ease(f, etf, etf + 20);
  return (
    <AbsoluteFill>
      <Desk surface="oak" seed="hg11" props={[{kind: 'cup', x: 760, y: 1400, w: 300}, {kind: 'glasses', x: -60, y: 340, w: 300, rot: -20}]} />
      <Device kind="phone" x={340} y={410} w={390} rot={-5} at={0} screen="#F7F7F5">
        <div style={{position: 'absolute', inset: 0, padding: '70px 26px 20px', fontFamily: VF.sans}}>
          <div style={{fontWeight: 800, fontSize: 20, color: '#777', letterSpacing: 2}}>MERA PORTFOLIO</div>
          <div style={{fontWeight: 900, fontSize: 44, color: V.ink, marginTop: 10, opacity: f >= etf ? 1 : 0.15}}>GOLD ETF</div>
          <svg width={330} height={180} viewBox="0 0 330 180" style={{marginTop: 18}}>
            <polyline points="0,150 50,130 90,138 140,100 190,110 240,70 290,60 330,30" fill="none" stroke="#C99A1E" strokeWidth={6} strokeDasharray="600" strokeDashoffset={600 * (1 - chart)} />
          </svg>
          <div style={{marginTop: 18, padding: '14px 16px', borderRadius: 14, background: f >= fund ? '#FFF3C4' : '#EEE', fontWeight: 800, fontSize: 28, color: V.ink}}>+ GOLD FUND</div>
          <div style={{marginTop: 16, padding: '16px', borderRadius: 14, background: V.ink, color: V.white, textAlign: 'center', fontWeight: 900, fontSize: 30}}>INVEST</div>
        </div>
      </Device>
      <Show from={word('L11', 'bina', -2)}><Badge text="Bina almari ✓" at={word('L11', 'bina', -2)} x={540} y={1120} size={72} /></Show>
      <Show from={word('L11', 'almari', -2)}>
        <div style={{position: 'absolute', left: 720, top: 600, transform: 'rotate(8deg)', zIndex: 60}}>
          <div style={{width: 180, height: 220, background: 'linear-gradient(90deg, #8D9399, #D6DADE, #8A9096)', borderRadius: 8, boxShadow: '6px 12px 16px rgba(0,0,0,0.4)'}} />
        </div>
        <Cross id="hg11x" x={720} y={600} w={190} h={230} at={word('L11', 'almari', 2)} />
      </Show>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- b12 question
const B12: React.FC = () => {
  const {word} = useCues();
  const gehna = word('L12', 'gehna', -2);
  const inv = word('L12', 'investment', -2);
  return (
    <AbsoluteFill>
      <Board kind="drama" />
      <Heavy words={['TOH', 'SAWAAL:']} at={word('L12', 'toh', -2)} size={100} color={V.white} y={390} />
      <Print src="stock/household-gold/necklace.jpg" x={90} y={560} w={420} h={420} rot={-5} at={gehna - 4} caption="gehna?" />
      <Paper x={580} y={570} w={410} h={420} rot={4} at={inv - 4}>
        <div style={{padding: 28}}>
          <Tag size={22}>Investment?</Tag>
          <svg width={350} height={260} viewBox="0 0 350 260" style={{marginTop: 18}}>
            <polyline points="10,230 80,190 140,205 210,130 280,110 340,40" fill="none" stroke={V.ink} strokeWidth={8} />
          </svg>
        </div>
      </Paper>
      <Heavy words={[{t: 'GEHNA', c: V.yellow, at: gehna}, {t: 'YA', at: word('L12', 'ya', -2)}, {t: 'INVESTMENT?', c: V.white, at: inv}]} at={gehna} size={100} color={V.white} y={1010} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- outro
const Outro: React.FC = () => (
  <SignOffV2
    share="L13"
    sign="L14"
    surface="teak"
    who="family group mein bhejo →"
    note="GHARON MEIN ~25,000 T: WGC ANDAZA (PURANA) · HSBC / ASSOCHAM 2026 · RBI ~880 T"
  />
);

export const SCENES: Record<string, React.FC> = {b01: B01, b02: B02, b03: B03, b04: B04, b05: B05, b06: B06, b07: B07, b08: B08, b09: B09, b10: B10, b11: B11, b12: B12, outro: Outro};
