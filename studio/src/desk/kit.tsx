import React from 'react';
import {AbsoluteFill, Img, interpolate, OffthreadVideo, random, spring, staticFile, useCurrentFrame} from 'remotion';
import {clamp, stepped} from '../lib/motion';
import {FPS, H, W} from '../theme';

// "Desk" style (Money Theory v2): top-down photographed desk surfaces with real
// props, colour photos and stock clips, heavy 3D type that pops in word by word,
// a small caption pill, hand-drawn red marker. Motion steps at 15 fps.

export const D = {
  red: '#E3261F',
  redDeep: '#8E120E',
  yellow: '#F6C21A',
  yellowDeep: '#9C6F00',
  green: '#3BD43B',
  greenDeep: '#137A13',
  white: '#F7F5F0',
  whiteDeep: '#8D8A83',
  ink: '#161616',
  pill: 'rgba(52, 52, 52, 0.82)',
  font: "'Montserrat', 'Archivo', sans-serif",
  caption: "'Archivo', sans-serif",
  hand: "'Caveat', cursive",
};

export type Surface = 'grid' | 'wood' | 'felt' | 'mat' | 'studio' | 'dark';

// Desk surfaces. Grid/felt/mat are drawn; wood and paper come from photo textures.
export const Desk: React.FC<{surface: Surface; children?: React.ReactNode}> = ({surface, children}) => {
  const bg: Record<Surface, React.CSSProperties> = {
    grid: {background: '#D6D6D3', backgroundImage: 'linear-gradient(rgba(40,40,40,0.20) 2px, transparent 2px), linear-gradient(90deg, rgba(40,40,40,0.20) 2px, transparent 2px)', backgroundSize: '66px 66px'},
    mat: {background: '#2F6B3E', backgroundImage: 'linear-gradient(rgba(255,255,255,0.16) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.16) 2px, transparent 2px), linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)', backgroundSize: '120px 120px, 120px 120px, 24px 24px, 24px 24px'},
    felt: {background: 'radial-gradient(ellipse at 40% 35%, #2D5FA8 0%, #1D3F78 100%)'},
    wood: {background: '#6B3F1F'},
    studio: {background: 'radial-gradient(ellipse at 50% 40%, #F4F4F2 0%, #C9C9C6 100%)'},
    dark: {background: 'radial-gradient(ellipse at 50% 40%, #3A3A3A 0%, #121212 100%)'},
  };
  return (
    <AbsoluteFill style={bg[surface]}>
      {surface === 'wood' ? <Img src={staticFile('img/proc/tex_wood.jpg')} style={{position: 'absolute', inset: 0, width: W, height: H, objectFit: 'cover'}} /> : null}
      {surface !== 'studio' && surface !== 'dark' ? (
        <Img src={staticFile('img/paper_wrinkled.jpg')} style={{position: 'absolute', inset: 0, width: W, height: H, objectFit: 'cover', mixBlendMode: 'multiply', opacity: surface === 'grid' ? 0.35 : 0.22}} />
      ) : null}
      {children}
    </AbsoluteFill>
  );
};

// Slow push-in on the whole shot, like a top-down rostrum camera.
export const Push: React.FC<{len: number; from?: number; to?: number; children: React.ReactNode}> = ({len, from = 1.0, to = 1.06, children}) => {
  const frame = useCurrentFrame();
  const z = interpolate(frame, [0, len], [from, to], clamp);
  return <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: '50% 45%'}}>{children}</AbsoluteFill>;
};

// A real object lying on the desk: photo with a soft top-left key light shadow.
export const Prop: React.FC<{src: string; x: number; y: number; w: number; h?: number; rot?: number; round?: boolean; pos?: string; at?: number}> = ({src, x, y, w, h, rot = 0, round, pos = '50% 50%', at = 0}) => {
  const frame = useCurrentFrame();
  const p = spring({frame: stepped(frame) - at, fps: FPS, config: {damping: 14, mass: 0.6}});
  if (frame < at) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h ?? w, transform: `rotate(${rot}deg) translateY(${(1 - p) * -60}px)`, opacity: Math.min(1, p * 1.5), filter: 'drop-shadow(10px 18px 14px rgba(0,0,0,0.45)) drop-shadow(0 2px 2px rgba(0,0,0,0.35))'}}>
      <Img src={staticFile('img/' + src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, borderRadius: round ? '50%' : 3}} />
    </div>
  );
};

// Tablet lying on the desk; children render on its screen.
export const Tablet: React.FC<{x: number; y: number; w: number; h: number; rot?: number; children: React.ReactNode}> = ({x, y, w, h, rot = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`, background: '#2B2B2D', borderRadius: 26, padding: 22, boxShadow: '14px 24px 30px rgba(0,0,0,0.5), inset 0 0 0 3px #3E3E41'}}>
    <div style={{position: 'relative', width: '100%', height: '100%', overflow: 'hidden', borderRadius: 6, background: '#000'}}>{children}</div>
  </div>
);

// Colour photo or stock clip with a light grade, filling its box.
export const Footage: React.FC<{src: string; video?: boolean; pos?: string; zoom?: number; len?: number}> = ({src, video, pos = '50% 50%', zoom = 0.08, len = 150}) => {
  const frame = useCurrentFrame();
  const z = 1 + zoom * Math.min(1, frame / len);
  const style: React.CSSProperties = {position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${z})`, filter: 'contrast(1.08) saturate(1.08) sepia(0.06)'};
  return video ? <OffthreadVideo src={staticFile(src)} muted style={style} /> : <Img src={staticFile('img/' + src)} style={style} />;
};

// Heavy 3D type: solid extrusion down-right plus a soft cast shadow.
const extrude = (deep: string, depth: number) => {
  const layers = [];
  for (let i = 1; i <= depth; i++) layers.push(`${i * 0.7}px ${i}px 0 ${deep}`);
  layers.push(`${depth * 0.7 + 6}px ${depth + 12}px 18px rgba(0,0,0,0.45)`);
  return layers.join(', ');
};

export type Tone = 'white' | 'red' | 'yellow' | 'green' | 'ink';
const TONES: Record<Tone, [string, string]> = {
  white: [D.white, D.whiteDeep],
  red: [D.red, D.redDeep],
  yellow: [D.yellow, D.yellowDeep],
  green: [D.green, D.greenDeep],
  ink: [D.ink, '#000'],
};

// Words drop in one at a time (slight overshoot) on the given frames.
export const Type3D: React.FC<{words: string[]; at: number[]; size?: number; tone?: Tone; x?: number; y: number; w?: number; align?: 'left' | 'center'; depth?: number; out?: number; lineHeight?: number}> = ({words, at, size = 150, tone = 'white', x = 60, y, w = W - 120, align = 'center', depth = 10, out, lineHeight = 0.95}) => {
  const frame = useCurrentFrame();
  if (out !== undefined && frame >= out) return null;
  const [fill, deep] = TONES[tone];
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: D.font, fontWeight: 900, fontSize: size, lineHeight, color: fill, textTransform: 'uppercase', letterSpacing: -1}}>
      {words.map((word, i) => {
        const t = at[i] ?? at[at.length - 1];
        if (frame < t) return null;
        const s = spring({frame: stepped(frame) - t, fps: FPS, config: {damping: 12, mass: 0.5, stiffness: 180}});
        return (
          <span key={i} style={{display: 'inline-block', marginRight: '0.22em', transform: `scale(${1.35 - 0.35 * s})`, opacity: Math.min(1, s * 2), textShadow: extrude(deep, depth)}}>{word}</span>
        );
      })}
    </div>
  );
};

// Letters appear one by one, like the reference's typing reveals.
export const Typed: React.FC<{text: string; at: number; cps?: number; style?: React.CSSProperties}> = ({text, at, cps = 28, style}) => {
  const frame = useCurrentFrame();
  const n = Math.max(0, Math.floor(((stepped(frame) - at) / FPS) * cps));
  return <span style={style}>{text.slice(0, n)}</span>;
};

// Auto-caption pill: 2–4 words at a time, sentence case.
export const CaptionPill: React.FC<{text: string; y?: number}> = ({text, y = 1360}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', zIndex: 700}}>
    <span style={{background: D.pill, color: '#FFFFFF', fontFamily: D.caption, fontWeight: 700, fontSize: 50, padding: '10px 26px 12px', borderRadius: 14, letterSpacing: -0.5}}>{text}</span>
  </div>
);

// Hand-drawn red marker loop around something.
export const Loop: React.FC<{cx: number; cy: number; rx: number; ry: number; at: number; dur?: number; color?: string}> = ({cx, cy, rx, ry, at, dur = 10, color = D.red}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const p = interpolate(stepped(frame), [at, at + dur], [0, 1], clamp);
  const pts: string[] = [];
  for (let i = 0; i <= 48; i++) {
    const a = -Math.PI * 0.6 + (i / 48) * Math.PI * 2.15;
    const wob = 1 + (random(`loop${i}`) - 0.5) * 0.05;
    pts.push(`${(cx + Math.cos(a) * rx * wob).toFixed(1)},${(cy + Math.sin(a) * ry * wob * (1 + i / 400)).toFixed(1)}`);
  }
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, zIndex: 650, pointerEvents: 'none'}}>
      <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
    </svg>
  );
};

// Film grain + lens vignette over everything.
export const Lens: React.FC = () => {
  const frame = useCurrentFrame();
  const g = Math.floor(frame / 2) % 6;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 900}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 70% at 50% 46%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.42) 100%)'}} />
      <Img src={staticFile(`img/proc/grain_${g}.png`)} style={{position: 'absolute', inset: 0, width: W, height: H, mixBlendMode: 'overlay', opacity: 0.22}} />
    </AbsoluteFill>
  );
};

// Quick whip between shots: the outgoing shot slides out with motion blur.
export const Whip: React.FC<{at: number; dir?: 1 | -1}> = ({at, dir = 1}) => {
  const frame = useCurrentFrame();
  if (frame < at - 3 || frame > at + 3) return null;
  const p = (frame - (at - 3)) / 6;
  return <AbsoluteFill style={{zIndex: 850, backdropFilter: `blur(${Math.sin(p * Math.PI) * 18}px)`, transform: `translateX(${dir * (p - 0.5) * 40}px)`}} />;
};
