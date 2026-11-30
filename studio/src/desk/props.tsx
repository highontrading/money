import React from 'react';
import {AbsoluteFill, interpolate, random, spring, useCurrentFrame} from 'remotion';
import {Sfx} from '../components/paper';
import {clamp, stepped} from '../lib/motion';
import {useCues} from '../lib/timeline';
import {FPS} from '../theme';
import {D, Desk, Footage, Loop, Prop, Tablet, Tone, Type3D, Typed} from './kit';

// Set pieces for Desk episodes: paper card, newspaper, phone, QR stand, receipt,
// coins, charts, plus 3D words that bring their own pop sound.

const shadow = '12px 22px 26px rgba(0,0,0,0.45), 0 2px 3px rgba(0,0,0,0.3)';

// Lands on the desk from slightly above, settling with a small overshoot.
const useLand = (at: number) => {
  const frame = useCurrentFrame();
  const p = spring({frame: stepped(frame) - at, fps: FPS, config: {damping: 13, mass: 0.6}});
  return {visible: frame >= at, style: {transform: `translateY(${(1 - p) * -70}px) scale(${1.06 - 0.06 * p})`, opacity: Math.min(1, p * 1.6)}};
};

export const Words: React.FC<React.ComponentProps<typeof Type3D> & {sfx?: boolean}> = ({sfx = true, ...p}) => (
  <>
    <Type3D {...p} />
    {sfx ? p.at.map((t, i) => <Sfx key={i} at={t} name="pop" volume={0.32} />) : null}
  </>
);

export const Card: React.FC<{x: number; y: number; w: number; h: number; rot?: number; at?: number; bg?: string; children: React.ReactNode}> = ({x, y, w, h, rot = -2, at = 0, bg = '#F3F1EA', children}) => {
  const l = useLand(at);
  if (!l.visible) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`}}>
      <div style={{position: 'absolute', inset: 0, background: bg, boxShadow: shadow, padding: '56px 56px', ...l.style}}>{children}</div>
    </div>
  );
};

// Heavy dark type on a card, typed letter by letter.
export const CardText: React.FC<{lines: string[]; at: number; size?: number; color?: string; cps?: number}> = ({lines, at, size = 104, color = '#34342A', cps = 22}) => {
  let t = at;
  return (
    <div style={{fontFamily: D.font, fontWeight: 900, fontSize: size, lineHeight: 1.02, color, textTransform: 'uppercase'}}>
      {lines.map((ln, i) => {
        const start = t;
        t += Math.ceil((ln.length / cps) * FPS);
        return <div key={i}><Typed text={ln} at={start} cps={cps} /></div>;
      })}
      <Sfx at={at} name="tick" volume={0.25} />
    </div>
  );
};

export const Newspaper: React.FC<{x?: number; y?: number; rot?: number; at?: number; headline: React.ReactNode; kicker?: string; size?: number}> = ({x = 90, y = 470, rot = -3, at = 0, headline, kicker, size = 150}) => {
  const l = useLand(at);
  if (!l.visible) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 900, height: 760, transform: `rotate(${rot}deg)`}}>
      <div style={{position: 'absolute', inset: 0, background: '#ECE7DC', boxShadow: shadow, padding: '34px 44px', ...l.style}}>
        <div style={{fontFamily: "'Special Elite', serif", fontSize: 92, textAlign: 'center', letterSpacing: 2, borderBottom: '5px double #333', paddingBottom: 6}}>THE DAILY PAISA</div>
        <div style={{fontFamily: D.caption, fontWeight: 700, fontSize: 20, letterSpacing: 6, textAlign: 'center', margin: '8px 0 22px', color: '#555'}}>MARKETS · ECONOMY · YOUR MONEY</div>
        {kicker ? <div style={{fontFamily: D.caption, fontWeight: 800, fontSize: 34, color: D.redDeep, textTransform: 'uppercase', marginBottom: 26}}>{kicker}</div> : null}
        <div style={{fontFamily: D.font, fontWeight: 900, fontSize: size, lineHeight: 0.95, color: D.red, textShadow: `3px 4px 0 ${D.redDeep}`, margin: '26px 0 20px', whiteSpace: 'nowrap'}}>{headline}</div>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} style={{height: 14, background: '#B9B2A4', margin: '14px 0', width: `${92 - (i % 3) * 9}%`}} />
        ))}
      </div>
    </div>
  );
};

// A phone lying on the desk with a simple app screen.
export const Phone: React.FC<{x?: number; y?: number; rot?: number; at?: number; w?: number; children: React.ReactNode}> = ({x = 340, y = 370, rot = -4, at = 0, w = 400, children}) => {
  const l = useLand(at);
  if (!l.visible) return null;
  const h = w * 2.05;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`}}>
      <div style={{position: 'absolute', inset: 0, background: '#1C1C1E', borderRadius: 64, padding: 18, boxShadow: shadow, ...l.style}}>
        <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 48, overflow: 'hidden', background: '#FAFAFA'}}>
          <div style={{position: 'absolute', left: '50%', top: 16, width: 120, height: 32, marginLeft: -60, borderRadius: 16, background: '#111'}} />
          {children}
        </div>
      </div>
    </div>
  );
};

// Generic payment screen for the phone.
export const PayScreen: React.FC<{amount: string; to: string; note?: string; status?: string; statusAt?: number; color?: string}> = ({amount, to, note, status, statusAt = 1e9, color = '#5F259F'}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{fontFamily: D.caption, textAlign: 'center'}}>
      <div style={{height: 210, background: color, color: '#fff', paddingTop: 90, fontWeight: 800, fontSize: 34, letterSpacing: 1}}>Paying {to}</div>
      <div style={{fontFamily: D.font, fontWeight: 900, fontSize: 104, marginTop: 70, color: '#111'}}>{amount}</div>
      {note ? <div style={{fontWeight: 700, fontSize: 30, color: '#666', marginTop: 12}}>{note}</div> : null}
      {status && frame >= statusAt ? (
        <div style={{margin: '60px 40px 0', padding: '22px 0', borderRadius: 18, background: '#E8F7EC', color: '#137A13', fontWeight: 800, fontSize: 36}}>{status}</div>
      ) : null}
    </AbsoluteFill>
  );
};

// "Scan & pay" QR stand with a deterministic fake QR pattern.
export const QRStand: React.FC<{x?: number; y?: number; rot?: number; at?: number; label?: string}> = ({x = 300, y = 430, rot = 3, at = 0, label = 'SCAN & PAY · UPI'}) => {
  const l = useLand(at);
  if (!l.visible) return null;
  const n = 21;
  const cells = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const f = [[0, 0], [0, n - 7], [n - 7, 0]].find(([oi, oj]) => i >= oi && i < oi + 7 && j >= oj && j < oj + 7);
    const r = f ? i - f[0] : 0, c = f ? j - f[1] : 0;
    const on = f ? r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4) : random(`qr${i}-${j}`) > 0.5;
    if (on) cells.push(<div key={`${i}-${j}`} style={{position: 'absolute', left: j * 18, top: i * 18, width: 18, height: 18, background: '#111'}} />);
  }
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 500, height: 680, transform: `rotate(${rot}deg)`}}>
      <div style={{position: 'absolute', inset: 0, background: '#fff', borderRadius: 22, boxShadow: shadow, padding: 36, ...l.style}}>
        <div style={{fontFamily: D.font, fontWeight: 900, fontSize: 40, textAlign: 'center', color: '#222'}}>{label}</div>
        <div style={{position: 'relative', width: n * 18, height: n * 18, margin: '36px auto 0'}}>{cells}</div>
        <div style={{fontFamily: D.caption, fontWeight: 700, fontSize: 28, textAlign: 'center', marginTop: 40, color: '#555'}}>Sharma General Store</div>
      </div>
    </div>
  );
};

// Printed receipt with typed rows.
export const Receipt: React.FC<{x?: number; y?: number; rot?: number; at?: number; title: string; rows: [string, string, number?][]; w?: number}> = ({x = 230, y = 430, rot = -3, at = 0, title, rows, w = 620}) => {
  const frame = useCurrentFrame();
  const l = useLand(at);
  if (!l.visible) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transform: `rotate(${rot}deg)`}}>
      <div style={{background: '#FBFAF5', boxShadow: shadow, padding: '40px 44px 60px', fontFamily: "'Special Elite', monospace", fontSize: 40, color: '#2A2A2A', clipPath: 'polygon(0 0,100% 0,100% 97%,95% 100%,90% 97%,85% 100%,80% 97%,75% 100%,70% 97%,65% 100%,60% 97%,55% 100%,50% 97%,45% 100%,40% 97%,35% 100%,30% 97%,25% 100%,20% 97%,15% 100%,10% 97%,5% 100%,0 97%)', ...l.style}}>
        <div style={{textAlign: 'center', fontSize: 44, borderBottom: '3px dashed #555', paddingBottom: 16, marginBottom: 18}}>{title}</div>
        {rows.map(([k, v, t = 0], i) => (frame >= t ? (
          <div key={i} style={{display: 'flex', justifyContent: 'space-between', padding: '10px 0'}}><span>{k}</span><span>{v}</span></div>
        ) : null))}
      </div>
    </div>
  );
};

// Stack of gold coins drawn in CSS.
export const GoldCoin: React.FC<{x: number; y: number; d?: number; at?: number; label?: string}> = ({x, y, d = 200, at = 0, label = '₹'}) => {
  const l = useLand(at);
  if (!l.visible) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: d, height: d, ...l.style}}>
      <div style={{width: '100%', height: '100%', borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #FFF1A8 0%, #E9B92E 45%, #A87410 100%)', boxShadow: `inset 0 0 0 ${d * 0.06}px #C8961E, inset 0 0 0 ${d * 0.075}px #8C6210, ${shadow}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: D.font, fontWeight: 900, fontSize: d * 0.42, color: '#9A6A0A', textShadow: '1px 2px 0 #FFE38A'}}>{label}</div>
    </div>
  );
};

// Bar chart on a clean studio set; bars grow on their cues.
export const BarChart: React.FC<{bars: {label: string; value: number; at: number; tone?: Tone; text: string}[]; max: number; y?: number; h?: number}> = ({bars, max, y = 520, h = 620}) => {
  const frame = useCurrentFrame();
  const slot = 900 / bars.length;
  const colors: Record<string, string> = {red: D.red, yellow: D.yellow, green: D.green, white: '#E9E7E1', ink: '#333'};
  return (
    <>
      {bars.map((b, i) => {
        const p = interpolate(stepped(frame), [b.at, b.at + 10], [0, 1], clamp);
        const bh = (b.value / max) * h * p;
        const x = 90 + slot * i + slot * 0.18;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: x, top: y + h - bh, width: slot * 0.64, height: bh, background: colors[b.tone ?? 'white'], borderRadius: 10, boxShadow: '8px 14px 18px rgba(0,0,0,0.3)'}} />
            {frame >= b.at + 6 ? <div style={{position: 'absolute', left: x - 40, width: slot * 0.64 + 80, top: y + h - bh - 92, textAlign: 'center', fontFamily: D.font, fontWeight: 900, fontSize: 70, color: '#1d1d1d'}}>{b.text}</div> : null}
            <div style={{position: 'absolute', left: x - 50, width: slot * 0.64 + 100, top: y + h + 18, textAlign: 'center', fontFamily: D.caption, fontWeight: 800, fontSize: 34, color: '#333', whiteSpace: 'pre-line', lineHeight: 1.1}}>{b.label}</div>
            {b.at >= 0 ? <Sfx at={b.at} name="slide" volume={0.2} /> : null}
          </React.Fragment>
        );
      })}
    </>
  );
};

// Simple closing set used by every Desk episode.
export const SignOff: React.FC<{shareLine: string; logoLine: string; friend: string}> = ({shareLine, logoLine, friend}) => {
  const frame = useCurrentFrame();
  const {at, word} = useCues();
  const logo = word(logoLine, 'money', -4);
  return (
    <Desk surface={frame < at(logoLine) ? 'wood' : 'dark'}>
      {frame < at(logoLine) ? (
        <>
          <Prop src="note500.jpg" x={-80} y={240} w={560} h={235} rot={-18} />
          <Phone x={340} y={380} rot={-5} w={400}>
            <AbsoluteFill style={{background: '#F2F2F2', fontFamily: D.caption, padding: '120px 40px 0'}}>
              <div style={{fontWeight: 800, fontSize: 34, color: '#333'}}>Share to</div>
              <div style={{marginTop: 30, background: '#fff', borderRadius: 24, padding: 28, fontWeight: 700, fontSize: 32, boxShadow: '0 4px 12px rgba(0,0,0,0.12)'}}>{friend}</div>
              <div style={{marginTop: 40, background: '#25D366', color: '#fff', borderRadius: 40, padding: '22px 0', textAlign: 'center', fontWeight: 900, fontSize: 38}}>SEND ↗</div>
            </AbsoluteFill>
          </Phone>
          <Words words={['BHEJO']} at={[word(shareLine, 'bhejo', -2)]} tone="yellow" size={150} y={1210} />
        </>
      ) : (
        <>
          <Words words={['PAISA', 'SAMJHO.']} at={[at(logoLine), at(logoLine) + 6]} tone="white" size={130} y={560} sfx={false} />
          <Words words={['MONEY', 'THEORY']} at={[logo, logo + 4]} tone="yellow" size={170} y={820} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 1170, textAlign: 'center', fontFamily: D.caption, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: 'rgba(255,255,255,0.55)', opacity: frame > logo + 12 ? 1 : 0}}>EDUCATIONAL ONLY · NOT FINANCIAL ADVICE</div>
          <Sfx at={logo} name="stamp" volume={0.35} />
        </>
      )}
    </Desk>
  );
};

export {Desk, Footage, Loop, Prop, Tablet, D};

// A grid of dots that fill in colour groups, e.g. 56 of 61 economists.
export const Dots: React.FC<{total: number; groups: {n: number; color: string; at: number}[]; cols?: number; y?: number; size?: number}> = ({total, groups, cols = 10, y = 640, size = 64}) => {
  const frame = useCurrentFrame();
  const gap = size * 0.38;
  const w = cols * size + (cols - 1) * gap;
  const colorOf = (i: number) => {
    let k = 0;
    for (const g of groups) {
      if (i < k + g.n) return frame >= g.at + Math.floor((i - k) / 4) ? g.color : '#CFCFCB';
      k += g.n;
    }
    return '#CFCFCB';
  };
  return (
    <div style={{position: 'absolute', left: (1080 - w) / 2, top: y, width: w, display: 'flex', flexWrap: 'wrap', gap}}>
      {Array.from({length: total}, (_, i) => (
        <div key={i} style={{width: size, height: size, borderRadius: '50%', background: colorOf(i), boxShadow: '3px 5px 6px rgba(0,0,0,0.25)'}} />
      ))}
    </div>
  );
};
