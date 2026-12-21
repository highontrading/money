import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame} from 'remotion';
import {Sfx} from '../components/paper';
import {useCues, useTL} from '../lib/timeline';
import {FPS, H, W} from '../theme';

// "Flow" style (Money Theory v3): one continuous, softly moving world. Black-and-white
// photo cut-outs float on paper or night stages, type mixes a serif italic with heavy
// sans, a saffron bar sweeps under key words, and every beat glides into the next
// (iris, ink, glide, zoom-through). No stepping: everything eases at full frame rate.

export const FL = {
  paper: '#EEEBE4',
  paperDeep: '#D9D4CA',
  night: '#131417',
  nightSoft: '#25272C',
  saffron: '#F2B705',
  coral: '#E8503F',
  mint: '#2BB38A',
  ink: '#151515',
  inkSoft: '#6B6B6B',
  sans: "'Montserrat', 'Archivo', sans-serif",
  serif: "'Instrument Serif Italic', 'Instrument Serif', serif",
  body: "'Archivo', sans-serif",
};

export const smooth = Easing.bezier(0.45, 0, 0.2, 1);
export const ease = (f: number, a: number, b: number, from = 0, to = 1) => interpolate(f, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: smooth});
const springIn = (f: number, at: number, damping = 18) => spring({frame: f - at, fps: FPS, config: {damping, mass: 0.7, stiffness: 120}});

export type Mode = 'paper' | 'night';

// Stage: soft spotlight, optional fine grid, film grain.
export const Stage: React.FC<{mode?: Mode; grid?: boolean; children?: React.ReactNode}> = ({mode = 'paper', grid = true, children}) => {
  const frame = useCurrentFrame();
  const g = Math.floor(frame / 2) % 6;
  const paper = mode === 'paper';
  return (
    <AbsoluteFill style={{background: paper ? `radial-gradient(ellipse 80% 60% at 50% 42%, #FBFAF7 0%, ${FL.paper} 55%, ${FL.paperDeep} 100%)` : `radial-gradient(ellipse 80% 60% at 50% 40%, ${FL.nightSoft} 0%, ${FL.night} 70%)`}}>
      {grid ? <AbsoluteFill style={{backgroundImage: `linear-gradient(${paper ? 'rgba(20,20,20,0.06)' : 'rgba(255,255,255,0.05)'} 1.5px, transparent 1.5px), linear-gradient(90deg, ${paper ? 'rgba(20,20,20,0.06)' : 'rgba(255,255,255,0.05)'} 1.5px, transparent 1.5px)`, backgroundSize: '72px 72px', backgroundPosition: '36px 36px'}} /> : null}
      <AbsoluteFill style={{transform: 'translateY(70px)'}}>{children}</AbsoluteFill>
      <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 90% 75% at 50% 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.28) 100%)'}} />
      <Img src={staticFile(`img/proc/grain_${g}.png`)} style={{position: 'absolute', inset: 0, width: W, height: H, mixBlendMode: 'overlay', opacity: 0.12, pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};

// A black-and-white photo cut-out that eases in from blur and then floats.
export const Float: React.FC<{src: string; x: number; y: number; w: number; h: number; at?: number; round?: boolean; rot?: number; pos?: string; color?: boolean; drift?: number}> = ({src, x, y, w, h, at = 0, round, rot = 0, pos = '50% 50%', color, drift = 1}) => {
  const frame = useCurrentFrame();
  const p = springIn(frame, at);
  if (frame < at) return null;
  const t = (frame - at) / FPS;
  const fy = Math.sin(t * 1.3 + x) * 8 * drift;
  const fr = Math.sin(t * 0.9 + y) * 1.2 * drift;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `translateY(${fy + (1 - p) * 60}px) rotate(${rot + fr}deg) scale(${0.9 + 0.1 * p})`, opacity: Math.min(1, p * 1.4), filter: `blur(${(1 - Math.min(1, p)) * 10}px) drop-shadow(0 30px 34px rgba(0,0,0,0.32))`}}>
      <Img src={staticFile('img/' + src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, borderRadius: round ? '50%' : 18, filter: color ? 'saturate(1.05) contrast(1.05)' : 'grayscale(1) contrast(1.12) brightness(1.02)'}} />
    </div>
  );
};

// Dashed orbit that eases in and slowly turns.
export const Orbit: React.FC<{cx: number; cy: number; r: number; at?: number; color?: string; dash?: number}> = ({cx, cy, r, at = 0, color = FL.saffron, dash = 16}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const p = ease(frame, at, at + 22);
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: p}}>
      <g transform={`rotate(${(frame - at) * 0.3} ${cx} ${cy}) translate(${cx} ${cy}) scale(${0.86 + 0.14 * p}) translate(${-cx} ${-cy})`}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={5} strokeDasharray={`${dash} ${dash}`} strokeLinecap="round" />
      </g>
    </svg>
  );
};

// Kinetic line. Markup per token: _word_ = serif italic, *word* = saffron bar,
// !word! = coral, +word+ = mint. Tokens appear in step with the line's spoken words.
type Tok = {t: string; kind: 'sans' | 'serif' | 'hl' | 'coral' | 'mint'};
const KIND: Record<string, Tok['kind']> = {_: 'serif', '*': 'hl', '!': 'coral', '+': 'mint'};
// Markers may span several words: "*2 se 6%*" highlights all three.
const parse = (text: string): Tok[] => {
  const out: Tok[] = [];
  let open: string | null = null;
  for (const raw of text.split(' ').filter(Boolean)) {
    let w = raw;
    let kind: Tok['kind'] = open ? KIND[open] : 'sans';
    if (!open && KIND[w[0]] && w.length > 1) { open = w[0]; kind = KIND[open]; w = w.slice(1); }
    if (open) {
      const m = w.match(new RegExp(`\\${open}([.,?!:]*)$`));
      if (m) { w = w.slice(0, w.length - m[0].length) + m[1]; open = null; }
    }
    out.push({t: w, kind});
  }
  return out;
};

export const Say: React.FC<{line: string; text: string; y: number; size?: number; x?: number; w?: number; align?: 'left' | 'center'; mode?: Mode; lead?: number; spread?: number}> = ({line, text, y, size = 96, x = 70, w = W - 140, align = 'center', mode = 'paper', lead = 5, spread}) => {
  const frame = useCurrentFrame();
  const TL = useTL();
  const {at} = useCues();
  const L = TL.lines.find((l) => l.id === line);
  const toks = parse(text);
  const base = at(line);
  const offs = L ? L.words.map((wd) => wd.start - L.start) : [];
  const timeOf = (i: number) => {
    if (spread !== undefined) return base + i * spread - lead;
    if (!offs.length) return base + i * 4 - lead;
    const k = Math.min(offs.length - 1, Math.floor((i * offs.length) / toks.length));
    return base + offs[k] - lead;
  };
  const ink = mode === 'paper' ? FL.ink : '#F4F2EE';
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, lineHeight: 1.08}}>
      {toks.map((tk, i) => {
        const t0 = timeOf(i);
        const p = ease(frame, t0, t0 + 12);
        if (frame < t0) return <span key={i} style={{opacity: 0, fontFamily: FL.sans, fontWeight: 800, fontSize: size, marginRight: '0.24em'}}>{tk.t}</span>;
        const serif = tk.kind === 'serif';
        const color = tk.kind === 'coral' ? FL.coral : tk.kind === 'mint' ? FL.mint : ink;
        const bar = ease(frame, t0 + 6, t0 + 18);
        return (
          <span key={i} style={{display: 'inline-block', position: 'relative', marginRight: '0.24em', transform: `translateY(${(1 - p) * 34}px)`, opacity: p, filter: `blur(${(1 - p) * 8}px)`, fontFamily: serif ? FL.serif : FL.sans, fontWeight: serif ? 400 : 800, fontSize: serif ? size * 1.12 : size, color, letterSpacing: serif ? 0 : -1.5, isolation: 'isolate'}}>
            {tk.kind === 'hl' ? <span style={{position: 'absolute', left: '-0.08em', right: '-0.08em', top: '52%', bottom: '4%', background: FL.saffron, zIndex: -1, transform: `scaleX(${bar})`, transformOrigin: 'left center', borderRadius: 4}} /> : null}
            {tk.t}
          </span>
        );
      })}
    </div>
  );
};

// Smoothly counting number in heavy sans.
export const Num: React.FC<{from: number; to: number; at: number; dur?: number; y: number; size?: number; decimals?: number; prefix?: string; suffix?: string; color?: string; x?: number; w?: number; sfx?: boolean}> = ({from, to, at, dur = 24, y, size = 260, decimals = 0, prefix = '', suffix = '', color = FL.ink, x = 0, w = W, sfx = true}) => {
  const frame = useCurrentFrame();
  if (frame < at - 2) return null;
  const v = interpolate(frame, [at, at + dur], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: smooth});
  const p = ease(frame, at - 2, at + 10);
  const txt = v.toLocaleString('en-IN', {minimumFractionDigits: decimals, maximumFractionDigits: decimals});
  return (
    <>
      <div style={{position: 'absolute', left: x, width: w, top: y, textAlign: 'center', fontFamily: FL.sans, fontWeight: 900, fontSize: size, color, letterSpacing: -4, opacity: p, transform: `scale(${0.94 + 0.06 * p})`, filter: `blur(${(1 - p) * 6}px)`}}>{prefix}{txt}{suffix}</div>
      {sfx ? <Sfx at={at} name="tick" volume={0.18} /> : null}
    </>
  );
};

// Rounded white UI card that springs in.
export const Tile: React.FC<{x: number; y: number; w: number; h: number; at: number; label: string; value: React.ReactNode; tone?: 'ink' | 'saffron' | 'coral' | 'mint'; mode?: Mode; sub?: string}> = ({x, y, w, h, at, label, value, tone = 'ink', mode = 'paper', sub}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const p = springIn(frame, at, 14);
  const accent = {ink: FL.ink, saffron: FL.saffron, coral: FL.coral, mint: FL.mint}[tone];
  const t = (frame - at) / FPS;
  return (
    <>
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `translateY(${(1 - p) * 40 + Math.sin(t * 1.4 + x) * 4}px) scale(${0.92 + 0.08 * p})`, opacity: Math.min(1, p * 1.5), background: mode === 'paper' ? '#FFFFFF' : '#1E2024', borderRadius: 28, boxShadow: '0 24px 40px rgba(0,0,0,0.16), 0 2px 6px rgba(0,0,0,0.08)', padding: '26px 32px', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 10, background: accent}} />
        <div style={{fontFamily: FL.body, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: FL.inkSoft, textTransform: 'uppercase'}}>{label}</div>
        <div style={{fontFamily: FL.sans, fontWeight: 900, whiteSpace: 'nowrap', fontSize: Math.min(h * 0.36, (w - 80) / (Math.max(4, String(value).length) * 0.62)), color: tone === 'ink' ? (mode === 'paper' ? FL.ink : '#fff') : accent, letterSpacing: -2, lineHeight: 1.1, marginTop: 8}}>{value}</div>
        {sub ? <div style={{fontFamily: FL.body, fontWeight: 600, fontSize: 26, color: FL.inkSoft, marginTop: 4}}>{sub}</div> : null}
      </div>
      <Sfx at={at} name="pop" volume={0.22} />
    </>
  );
};

// Hand-drawn style arrow that draws itself along a path.
export const Arrow: React.FC<{d: string; at: number; color?: string; dur?: number; width?: number}> = ({d, at, color = FL.ink, dur = 16, width = 6}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const p = ease(frame, at, at + dur);
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
    </svg>
  );
};

// Smooth line chart that draws left to right, with an optional threshold line.
export const Chart: React.FC<{pts: number[]; at: number; y?: number; h?: number; min: number; max: number; color?: string; threshold?: {v: number; label: string; at: number}; labels?: string[]; mode?: Mode}> = ({pts, at, y = 560, h = 520, min, max, color = FL.coral, threshold, labels = [], mode = 'paper'}) => {
  const frame = useCurrentFrame();
  const x0 = 110, x1 = W - 110;
  const X = (i: number) => x0 + ((x1 - x0) * i) / (pts.length - 1);
  const Y = (v: number) => y + h - ((v - min) / (max - min)) * h;
  const d = pts.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  const p = ease(frame, at, at + 36);
  const lastI = Math.min(pts.length - 1, Math.floor(p * (pts.length - 1) + 0.0001));
  const ink = mode === 'paper' ? FL.ink : '#EEE';
  return (
    <>
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={x0} y1={y + h} x2={x1} y2={y + h} stroke={ink} strokeOpacity={0.35} strokeWidth={3} />
        {threshold && frame >= threshold.at ? <line x1={x0} x2={x0 + (x1 - x0) * ease(frame, threshold.at, threshold.at + 18)} y1={Y(threshold.v)} y2={Y(threshold.v)} stroke={FL.saffron} strokeWidth={6} strokeDasharray="18 14" /> : null}
        {frame >= at ? <path d={d} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} /> : null}
        {frame >= at ? <circle cx={X(lastI)} cy={Y(pts[lastI])} r={16} fill={color} stroke="#fff" strokeWidth={6} /> : null}
      </svg>
      {threshold && frame >= threshold.at + 10 ? <div style={{position: 'absolute', left: x0, top: Y(threshold.v) - 58, fontFamily: FL.body, fontWeight: 800, fontSize: 34, color: FL.ink, background: FL.saffron, padding: '2px 14px', borderRadius: 8}}>{threshold.label}</div> : null}
      {labels.map((l, i) => <div key={i} style={{position: 'absolute', left: X(i) - 80, width: 160, top: y + h + 18, textAlign: 'center', fontFamily: FL.body, fontWeight: 700, fontSize: 26, color: ink, opacity: 0.7}}>{l}</div>)}
    </>
  );
};

// Notes drifting down with motion blur (money rain).
export const NoteRain: React.FC<{at: number; n?: number; src?: string; dur?: number}> = ({at, n = 14, src = 'note500.jpg', dur = 80}) => {
  const frame = useCurrentFrame();
  if (frame < at || frame > at + dur + 40) return null;
  return (
    <>
      {Array.from({length: n}, (_, i) => {
        const delay = random(`nd${i}`) * 30;
        const t = (frame - at - delay) / FPS;
        if (t < 0) return null;
        const x = random(`nx${i}`) * (W + 200) - 100;
        const sp = 520 + random(`ns${i}`) * 520;
        const y = -260 + t * sp;
        const rot = random(`nr${i}`) * 360 + t * (random(`nrr${i}`) - 0.5) * 240;
        const s = 0.5 + random(`nsz${i}`) * 0.6;
        return <Img key={i} src={staticFile('img/' + src)} style={{position: 'absolute', left: x, top: y, width: 300 * s, height: 126 * s, transform: `rotate(${rot}deg) rotateX(${t * 160}deg)`, filter: `grayscale(1) blur(${(sp / 1040) * 2.5}px) drop-shadow(0 12px 14px rgba(0,0,0,0.25))`, opacity: 0.92}} />;
      })}
    </>
  );
};

// Two or three stacked panels, each sliding in from alternate sides.
export const Panels: React.FC<{at: number; items: React.ReactNode[]; mode?: Mode; top?: number; bottom?: number; gap?: number}> = ({at, items, top = 330, bottom = 1240, gap = 24}) => {
  const frame = useCurrentFrame();
  const n = items.length;
  const h = (bottom - top - gap * (n - 1)) / n;
  return (
    <>
      {items.map((it, i) => {
        const t0 = at + i * 6;
        if (frame < t0) return null;
        const p = ease(frame, t0, t0 + 18);
        const dir = i % 2 ? 1 : -1;
        return (
          <div key={i} style={{position: 'absolute', left: 40, right: 40, top: top + i * (h + gap), height: h, borderRadius: 32, overflow: 'hidden', transform: `translateX(${(1 - p) * dir * 120}%)`, boxShadow: '0 20px 36px rgba(0,0,0,0.22)'}}>{it}</div>
        );
      })}
    </>
  );
};

export const Pin: React.FC<{x: number; y: number; at: number; color?: string; label?: string}> = ({x, y, at, color = FL.saffron, label}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const p = springIn(frame, at, 10);
  return (
    <div style={{position: 'absolute', left: x - 40, top: y - 100, width: 80, transform: `translateY(${(1 - p) * -60}px)`, opacity: Math.min(1, p * 2), textAlign: 'center'}}>
      <svg width={80} height={100} viewBox="0 0 80 100"><path d="M40 98 C40 98 6 58 6 36 a34 34 0 0 1 68 0 c0 22 -34 62 -34 62z" fill={color} /><circle cx={40} cy={36} r={13} fill="#fff" /></svg>
      {label ? <div style={{marginTop: 6, background: '#fff', borderRadius: 10, padding: '4px 10px', fontFamily: FL.body, fontWeight: 800, fontSize: 24, whiteSpace: 'nowrap', boxShadow: '0 6px 12px rgba(0,0,0,0.15)', marginLeft: -60, marginRight: -60}}>{label}</div> : null}
    </div>
  );
};
