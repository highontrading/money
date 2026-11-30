import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, random, staticFile, useCurrentFrame} from 'remotion';
import {Sfx} from '../components/paper';
import {clamp, ease, stepped} from '../lib/motion';
import {useCues} from '../lib/timeline';
import {GRADE, V, VF} from './theme';

const S = (p: string) => staticFile(p);

// ---------------------------------------------------------------- camera

// Every beat opens with a fast push-in and a small turn that settles, then a
// slow drift, like a camera rig over a desk. Wraps a whole scene.
export const CutCamera: React.FC<{seed: string; children: React.ReactNode; strength?: number}> = ({seed, children, strength = 1}) => {
  const f = useCurrentFrame();
  const r0 = (random(seed + 'r') > 0.5 ? 1 : -1) * (3 + random(seed + 'm') * 6) * strength;
  const e = Easing.bezier(0.16, 1, 0.3, 1);
  const s = interpolate(f, [0, 15], [1 + 0.16 * strength, 1], {...clamp, easing: e}) * (1 + 0.012 * (f / 30));
  const r = interpolate(f, [0, 15], [r0, 0], {...clamp, easing: e});
  const dx = (random(seed + 'x') - 0.5) * 24 * (f / 90);
  const dy = (random(seed + 'y') - 0.5) * 24 * (f / 90);
  return <AbsoluteFill style={{transform: `translate(${dx}px, ${dy}px) scale(${s}) rotate(${r}deg)`, transformOrigin: '50% 45%'}}>{children}</AbsoluteFill>;
};

// ---------------------------------------------------------------- worlds

export type Surface = 'oak' | 'walnut' | 'teak' | 'grid' | 'greenmat' | 'kraft' | 'slate';

const gridLines = (cell: number, line: string, major: string) => ({
  backgroundImage: `linear-gradient(${major} 2px, transparent 2px), linear-gradient(90deg, ${major} 2px, transparent 2px), linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
  backgroundSize: `${cell * 5}px ${cell * 5}px, ${cell * 5}px ${cell * 5}px, ${cell}px ${cell}px, ${cell}px ${cell}px`,
});

// A photographed desk surface (oak/walnut/teak are real wood photos) or a
// printed cutting mat, overscanned so the camera push never shows an edge.
export const Desk: React.FC<{surface?: Surface; props?: PropSpec[]; seed?: string}> = ({surface = 'oak', props = [], seed = 'desk'}) => {
  let base: React.ReactNode;
  if (surface === 'oak' || surface === 'walnut' || surface === 'teak') {
    base = <Img src={S(`img/proc/desk_${surface}.jpg`)} style={{position: 'absolute', left: -120, top: -120, width: 1320, height: 2160, objectFit: 'cover', filter: `${GRADE} brightness(0.9)`}} />;
  } else if (surface === 'grid') {
    base = <div style={{position: 'absolute', inset: -120, background: '#D9D8D3', ...gridLines(44, 'rgba(40,40,40,0.16)', 'rgba(40,40,40,0.30)')}} />;
  } else if (surface === 'greenmat') {
    base = <div style={{position: 'absolute', inset: -120, background: '#2E5E45', ...gridLines(44, 'rgba(255,255,255,0.12)', 'rgba(255,255,255,0.26)')}} />;
  } else if (surface === 'slate') {
    base = <div style={{position: 'absolute', inset: -120, background: 'radial-gradient(ellipse at 40% 30%, #3B4A5A 0%, #1E2731 80%)'}} />;
  } else {
    base = <Img src={S('img/proc/tex_kraft.jpg')} style={{position: 'absolute', inset: -120, width: 1320, height: 2160, objectFit: 'cover', filter: 'sepia(0.5) brightness(0.85)'}} />;
  }
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {base}
      {surface !== 'oak' && surface !== 'walnut' && surface !== 'teak' ? (
        <Img src={S('img/proc/tex_paper.jpg')} style={{position: 'absolute', inset: -120, width: 1320, height: 2160, objectFit: 'cover', mixBlendMode: 'multiply', opacity: 0.6}} />
      ) : null}
      {props.map((p, i) => <DeskProp key={i} spec={p} seed={seed + i} />)}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 70% at 50% 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.45) 100%)'}} />
    </AbsoluteFill>
  );
};

// Concept boards for diagrams and playful cut-outs; drama board for the twist.
export const Board: React.FC<{kind: 'white' | 'sky' | 'drama' | 'dark'}> = ({kind}) => {
  const bg = {
    white: 'radial-gradient(ellipse at 50% 40%, #FFFFFF 0%, #E9E8E4 70%, #CFCDC7 100%)',
    sky: 'linear-gradient(180deg, #3D7FD0 0%, #6EA8E6 55%, #A9CDF2 62%, #6FAE3E 62.2%, #4E8F2A 100%)',
    drama: 'radial-gradient(ellipse at 50% 40%, #8E1512 0%, #4A0807 60%, #1C0303 100%)',
    dark: 'radial-gradient(ellipse at 50% 40%, #3A3A3A 0%, #1A1A1A 70%, #0B0B0B 100%)',
  }[kind];
  return (
    <AbsoluteFill style={{background: bg}}>
      <Img src={S('img/proc/tex_paper.jpg')} style={{position: 'absolute', inset: 0, width: 1080, height: 1920, objectFit: 'cover', mixBlendMode: 'multiply', opacity: kind === 'white' ? 0.5 : 0.25}} />
    </AbsoluteFill>
  );
};

// Full-bleed real imagery: the "reality break". Photos get a slow push; video
// plays muted. Always graded and darkened so type reads on top.
export const Full: React.FC<{src: string; video?: boolean; startSec?: number; rate?: number; pos?: string; dim?: number; zoom?: number; children?: React.ReactNode}> = ({src, video, startSec = 0, rate = 1, pos = '50% 50%', dim = 0.28, zoom = 0.07, children}) => {
  const f = useCurrentFrame();
  const z = 1.04 + zoom * (f / 150);
  const style: React.CSSProperties = {position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, filter: GRADE, transform: `scale(${z})`};
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {video ? <OffthreadVideo src={S(src)} startFrom={Math.round(startSec * 30)} playbackRate={rate} muted style={style} /> : <Img src={S(src)} style={style} />}
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(0,0,0,${dim * 0.6}) 0%, rgba(0,0,0,${dim}) 45%, rgba(0,0,0,${dim * 1.4}) 100%)`}} />
      {children}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- objects

type Place = {x: number; y: number; w: number; h?: number; rot?: number; at?: number; out?: number; z?: number};

// Objects drop onto the desk: slight scale-down and shadow tightening.
const useDrop = (at = 0, out?: number) => {
  const f = useCurrentFrame();
  const p = ease(f, at, at + 7, 0, 1, Easing.bezier(0.2, 1.4, 0.4, 1));
  const o = out !== undefined ? 1 - ease(f, out, out + 5) : 1;
  return {visible: f >= at && (out === undefined || f < out + 5), s: 1.12 - 0.12 * p, lift: 1 - p, o: Math.min(1, p * 3) * o};
};

const shadow = (lift: number, k = 1) => `drop-shadow(0 ${2 * k}px ${2 * k}px rgba(0,0,0,0.35)) drop-shadow(${8 * k * (1 + lift * 2)}px ${16 * k * (1 + lift * 2)}px ${18 * k * (1 + lift)}px ${V.shadow})`;

// A sheet of paper or card lying on the desk (index card, document, receipt).
export const Paper: React.FC<Place & {children?: React.ReactNode; tint?: string; lined?: boolean; grid?: boolean; sfx?: string | null; style?: React.CSSProperties}> = ({x, y, w, h = 400, rot = 0, at = 0, out, z, children, tint = V.card, lined, grid, sfx = 'slide', style}) => {
  const d = useDrop(at, out);
  const audio = sfx ? <Sfx at={at} name={sfx} volume={0.22} /> : null;
  if (!d.visible) return audio;
  return (
    <>
      {audio}
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, zIndex: z, transform: `rotate(${rot}deg) scale(${d.s})`, opacity: d.o, filter: shadow(d.lift)}}>
        <div style={{position: 'absolute', inset: 0, background: tint, overflow: 'hidden', borderRadius: 3}}>
          <Img src={S('img/proc/tex_paper.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply', opacity: 0.55}} />
          {lined ? <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(60,90,160,0.18) 1.5px, transparent 1.5px)', backgroundSize: '100% 42px', backgroundPosition: '0 30px'}} /> : null}
          {grid ? <div style={{position: 'absolute', inset: 0, ...gridLines(30, 'rgba(70,110,150,0.12)', 'rgba(70,110,150,0.2)')}} /> : null}
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.08) 100%)'}} />
          <div style={{position: 'absolute', inset: 0, ...style}}>{children}</div>
        </div>
      </div>
    </>
  );
};

// Generic newspaper front page (our own masthead, never a real paper's).
export const Newspaper: React.FC<Place & {date?: string; children?: React.ReactNode}> = ({date = '', children, ...p}) => (
  <Paper {...p} tint="#E9E5DA">
    <div style={{padding: '22px 30px 0'}}>
      <div style={{fontFamily: "'Playfair Display', 'Abril Fatface', serif", fontWeight: 900, fontSize: p.w * 0.11, lineHeight: 1, textAlign: 'center', color: V.ink, letterSpacing: -1, fontStyle: 'normal'}}>THE DAILY ARTHA</div>
      <div style={{display: 'flex', justifyContent: 'space-between', borderTop: `3px solid ${V.ink}`, borderBottom: `1.5px solid ${V.ink}`, marginTop: 10, padding: '4px 2px', fontFamily: VF.mono, fontSize: 15, letterSpacing: 2, color: V.inkSoft}}>
        <span>NATION · BUSINESS · MONEY</span><span>{date}</span>
      </div>
      <div style={{position: 'relative', marginTop: 14}}>{children}</div>
    </div>
  </Paper>
);

// Body copy placeholder lines for documents and newspapers.
export const Lines: React.FC<{n: number; w?: number; gap?: number; cols?: number; color?: string}> = ({n, w = 100, gap = 16, cols = 1, color = 'rgba(30,30,30,0.28)'}) => (
  <div style={{display: 'flex', gap: 18}}>
    {Array.from({length: cols}).map((_, c) => (
      <div key={c} style={{flex: 1}}>
        {Array.from({length: n}).map((__, i) => <div key={i} style={{height: 7, marginBottom: gap - 7, background: color, width: `${i % 5 === 4 ? 55 : w}%`}} />)}
      </div>
    ))}
  </div>
);

// Phone / tablet / old TV lying on the desk; children render inside the screen.
export const Device: React.FC<Place & {kind?: 'phone' | 'tablet' | 'tv'; children?: React.ReactNode; screen?: string}> = ({kind = 'phone', x, y, w, rot = 0, at = 0, out, z, children, screen = '#0E0F12'}) => {
  const d = useDrop(at, out);
  const audio = <Sfx at={at} name="slide" volume={0.22} />;
  if (!d.visible) return audio;
  const ratio = kind === 'phone' ? 2.05 : kind === 'tablet' ? 1.38 : 0.78;
  const h = w * ratio;
  const bez = kind === 'phone' ? w * 0.045 : kind === 'tablet' ? w * 0.06 : w * 0.07;
  const radius = kind === 'phone' ? w * 0.13 : kind === 'tablet' ? w * 0.06 : w * 0.04;
  return (
    <>
      {audio}
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, zIndex: z, transform: `rotate(${rot}deg) scale(${d.s})`, opacity: d.o, filter: shadow(d.lift, 1.2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: radius, background: kind === 'tv' ? 'linear-gradient(160deg, #3A3530, #1C1A17)' : 'linear-gradient(160deg, #2A2B2E, #0D0D0F)', boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.08), inset 0 -6px 12px rgba(0,0,0,0.6)'}} />
        <div style={{position: 'absolute', left: bez, top: bez, right: bez, bottom: kind === 'tv' ? bez * 2.2 : bez, borderRadius: radius * 0.6, background: screen, overflow: 'hidden'}}>
          {children}
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(120deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 35%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.05) 100%)', pointerEvents: 'none'}} />
        </div>
        {kind === 'phone' ? <div style={{position: 'absolute', top: bez + 10, left: '50%', width: w * 0.22, height: w * 0.05, marginLeft: -w * 0.11, borderRadius: 99, background: '#000'}} /> : null}
        {kind === 'tv' ? <div style={{position: 'absolute', right: bez * 1.5, bottom: bez * 0.6, width: bez * 1.2, height: bez * 1.2, borderRadius: 99, background: '#555', boxShadow: `-${bez * 1.8}px 0 0 #555`}} /> : null}
      </div>
    </>
  );
};

// A real stock photo as a print taped to the desk (white border) or bare.
export const Print: React.FC<Place & {src: string; pos?: string; border?: boolean; caption?: string; tape?: boolean}> = ({src, pos = '50% 50%', border = true, caption, tape = true, ...p}) => {
  const f = useCurrentFrame();
  const h = p.h ?? p.w * 0.75;
  const pad = border ? Math.round(p.w * 0.035) : 0;
  return (
    <>
      <Paper {...p} h={h + (caption ? pad * 2.6 : 0)} tint={border ? '#F6F4EF' : 'transparent'} sfx="drop">
        <div style={{position: 'absolute', left: pad, top: pad, right: pad, height: h - pad * 2, overflow: 'hidden', background: '#222'}}>
          <Img src={S(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, filter: GRADE}} />
        </div>
        {caption ? <div style={{position: 'absolute', left: pad, right: pad, bottom: pad * 0.7, fontFamily: VF.hand, fontWeight: 700, fontSize: p.w * 0.06, color: V.ink}}>{caption}</div> : null}
      </Paper>
      {tape && f >= (p.at ?? 0) && (p.out === undefined || f < p.out) ? (
        <div style={{position: 'absolute', left: p.x + p.w * 0.36, top: p.y - 18, width: p.w * 0.28, height: 40, background: 'rgba(235,228,205,0.85)', transform: `rotate(${(p.rot ?? 0) - 4}deg)`, zIndex: (p.z ?? 0) + 1, boxShadow: '0 2px 4px rgba(0,0,0,0.15)'}} />
      ) : null}
    </>
  );
};

// Background-removed photo (transparent PNG) with a contact shadow.
export const CutOut: React.FC<Place & {src: string}> = ({src, x, y, w, rot = 0, at = 0, out, z}) => {
  const d = useDrop(at, out);
  const audio = <Sfx at={at} name="pop" volume={0.25} />;
  if (!d.visible) return audio;
  return (
    <>
      {audio}
      <Img src={S(src)} style={{position: 'absolute', left: x, top: y, width: w, zIndex: z, transform: `rotate(${rot}deg) scale(${d.s})`, opacity: d.o, filter: `${GRADE} ${shadow(d.lift, 1.1)}`}} />
    </>
  );
};

// ---------------------------------------------------------------- desk props

export type PropSpec = {kind: 'note' | 'coins' | 'pen' | 'clip' | 'receipt' | 'notebook' | 'phone' | 'cup' | 'glasses' | 'img'; x: number; y: number; rot?: number; w?: number; src?: string};

// Set dressing around the frame edges so every beat reads as the same desk.
const DeskProp: React.FC<{spec: PropSpec; seed: string}> = ({spec}) => {
  const {kind, x, y, rot = 0, w = 300} = spec;
  const base: React.CSSProperties = {position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg)`, filter: shadow(0, 0.9)};
  switch (kind) {
    case 'note':
      return <Img src={S('img/proc/note500.jpg')} style={{...base, width: w, height: w * 0.45, objectFit: 'cover', filter: `${GRADE} ${shadow(0, 0.8)}`}} />;
    case 'img':
      return <Img src={S(spec.src!)} style={{...base, width: w, filter: `${GRADE} ${shadow(0, 0.9)}`}} />;
    case 'coins':
      return (
        <div style={{...base, width: w, height: w * 0.6}}>
          {[0, 1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: (i % 2) * w * 0.42 + (i > 1 ? w * 0.18 : 0), top: (i > 1 ? w * 0.26 : 0), width: w * 0.38, height: w * 0.38, borderRadius: '50%', background: i === 3 ? 'radial-gradient(circle at 35% 30%, #F1D27A, #B8902E 60%, #7A5C14)' : 'radial-gradient(circle at 35% 30%, #F2F2F0, #A9A9A6 60%, #6B6B68)', boxShadow: 'inset 0 0 0 4px rgba(0,0,0,0.12), 2px 3px 4px rgba(0,0,0,0.4)'}} />)}
        </div>
      );
    case 'pen':
      return (
        <div style={{...base, width: w * 1.6, height: 26}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 13, background: 'linear-gradient(180deg, #2B2B2B 0%, #5A5A5A 35%, #1A1A1A 100%)'}} />
          <div style={{position: 'absolute', right: -30, top: 4, width: 0, height: 0, borderTop: '9px solid transparent', borderBottom: '9px solid transparent', borderLeft: '34px solid #C9A64A'}} />
          <div style={{position: 'absolute', left: 60, top: -6, width: w * 0.5, height: 8, borderRadius: 4, background: '#B9B9B9'}} />
        </div>
      );
    case 'clip':
      return <svg style={{...base}} width={60} height={150} viewBox="0 0 60 150"><path d="M15 140 V25 a15 15 0 0 1 30 0 V120 a9 9 0 0 1 -18 0 V35" fill="none" stroke="#9AA1A8" strokeWidth={6} strokeLinecap="round" /></svg>;
    case 'receipt':
      return (
        <div style={{...base, width: w * 0.7, height: w * 1.3, background: '#F7F6F2', padding: 18, boxSizing: 'border-box'}}>
          <div style={{fontFamily: VF.mono, fontWeight: 700, fontSize: 16, textAlign: 'center', color: '#333'}}>** RECEIPT **</div>
          <div style={{marginTop: 14}}><Lines n={12} gap={20} color="rgba(40,40,40,0.25)" /></div>
        </div>
      );
    case 'notebook':
      return (
        <div style={{...base, width: w, height: w * 1.3, background: '#22344F', borderRadius: 8, boxShadow: 'inset -10px 0 0 rgba(0,0,0,0.15)'}}>
          <div style={{position: 'absolute', left: 24, top: 30, right: 24, height: 70, background: '#F2EEE3', borderRadius: 4}} />
        </div>
      );
    case 'phone':
      return <div style={{...base, width: w * 0.55, height: w * 1.12, borderRadius: w * 0.07, background: 'linear-gradient(160deg, #2A2B2E, #0D0D0F)', boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.08)'}} />;
    case 'cup':
      return (
        <div style={{...base, width: w * 0.62, height: w * 0.62, borderRadius: '50%', background: 'radial-gradient(circle at 50% 50%, #6B3E1F 0%, #8A5530 52%, #EDEAE4 54%, #D8D3CA 100%)'}} />
      );
    case 'glasses':
      return <svg style={base} width={w} height={w * 0.36} viewBox="0 0 300 108"><g fill="rgba(200,220,235,0.25)" stroke="#1A1A1A" strokeWidth={8}><ellipse cx={70} cy={56} rx={58} ry={44} /><ellipse cx={230} cy={56} rx={58} ry={44} /></g><path d="M128 50 Q150 34 172 50" stroke="#1A1A1A" strokeWidth={8} fill="none" /></svg>;
    default:
      return null;
  }
};

// ---------------------------------------------------------------- type

const extrude = (depth: number, color: string, soft = true) => {
  const layers = Array.from({length: depth}, (_, i) => `${i + 1}px ${i + 1}px 0 ${color}`);
  if (soft) layers.push(`${depth + 6}px ${depth + 14}px 22px rgba(0,0,0,0.5)`);
  return layers.join(', ');
};

export type Word = string | {t: string; c?: string; at?: number};

// Heavy extruded headline; each word pops in on its cue (scene-local frames).
export const Heavy: React.FC<{words: Word[]; at: number | number[]; size?: number; color?: string; extrudeColor?: string; depth?: number; align?: 'left' | 'center' | 'right'; x?: number; y?: number; w?: number; out?: number; lh?: number; z?: number; font?: 'heavy' | 'display'}> = ({words, at, size = 120, color = V.ink, extrudeColor = '#000', depth, align = 'center', x = 70, y = 600, w = 940, out, lh = 0.98, z = 70, font = 'heavy'}) => {
  const f = useCurrentFrame();
  if (out !== undefined && f >= out) return null;
  const dp = depth ?? Math.max(3, Math.round(size / 28));
  const starts = words.map((wd, i) => (typeof wd === 'object' && wd.at !== undefined ? wd.at : Array.isArray(at) ? at[i] ?? at[at.length - 1] : at + i * 4));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, zIndex: z, fontFamily: font === 'heavy' ? VF.heavy : VF.display, fontWeight: 900, fontSize: size, lineHeight: lh, textTransform: 'uppercase', letterSpacing: font === 'heavy' ? -1.5 : 1}}>
      {words.map((wd, i) => {
        const t = typeof wd === 'string' ? wd : wd.t;
        const c = typeof wd === 'object' && wd.c ? wd.c : color;
        const s = starts[i];
        if (f < s) return <span key={i} style={{opacity: 0}}>{t} </span>;
        const k = interpolate(f - s, [0, 3, 6], [1.35, 0.94, 1], clamp);
        const ex = c === V.red ? V.redDeep : c === V.yellow ? '#7A5A00' : c === V.white ? 'rgba(0,0,0,0.85)' : extrudeColor;
        return (
          <React.Fragment key={i}>
            <Sfx at={s} name="pop" volume={0.18} />
            <span style={{display: 'inline-block', color: c, transform: `scale(${k})`, textShadow: extrude(dp, ex), marginRight: '0.22em'}}>{t}</span>
          </React.Fragment>
        );
      })}
    </div>
  );
};

// The beat's number: red, extruded, optionally counting up, lands with a hit.
export const Num: React.FC<{text?: string; from?: number; to?: number; fmt?: (n: number) => string; at: number; dur?: number; size?: number; x?: number; y?: number; w?: number; align?: 'left' | 'center' | 'right'; color?: string; out?: number; z?: number}> = ({text, from, to, fmt = (n) => Math.round(n).toLocaleString('en-IN'), at, dur = 14, size = 260, x = 40, y = 700, w = 1000, align = 'center', color = V.red, out, z = 75}) => {
  const f = useCurrentFrame();
  const audio = <Sfx at={at} name="hit" volume={0.4} />;
  if (f < at || (out !== undefined && f >= out)) return audio;
  const k = interpolate(f - at, [0, 3, 7], [1.5, 0.93, 1], clamp);
  const val = text ?? fmt(interpolate(stepped(f, 1), [at, at + dur], [from ?? 0, to ?? 0], clamp));
  return (
    <>
      {audio}
      <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, zIndex: z, fontFamily: VF.heavy, fontWeight: 900, fontSize: size, lineHeight: 1, letterSpacing: -4, color, transform: `scale(${k})`, transformOrigin: align === 'left' ? '0% 50%' : align === 'right' ? '100% 50%' : '50% 50%', textShadow: extrude(Math.round(size / 26), color === V.red ? V.redDeep : '#000'), WebkitTextStroke: `${Math.max(2, size / 90)}px rgba(255,255,255,0.0)`}}>{val}</div>
    </>
  );
};

// Green "positive" badge with a dashed inner border (or any colour).
export const Badge: React.FC<{text: string; at: number; x: number; y: number; size?: number; rot?: number; color?: string; textColor?: string; out?: number; z?: number}> = ({text, at, x, y, size = 90, rot = -3, color = V.green, textColor = V.ink, out, z = 72}) => {
  const f = useCurrentFrame();
  const audio = <Sfx at={at} name="stamp" volume={0.3} />;
  if (f < at || (out !== undefined && f >= out)) return audio;
  const k = interpolate(f - at, [0, 3, 6], [1.4, 0.95, 1], clamp);
  return (
    <>
      {audio}
      <div style={{position: 'absolute', left: x, top: y, zIndex: z, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${k})`, background: color, padding: `${size * 0.22}px ${size * 0.4}px`, borderRadius: size * 0.12, boxShadow: `6px 12px 18px ${V.shadow}`}}>
        <div style={{border: `${Math.max(3, size * 0.04)}px dashed rgba(255,255,255,0.85)`, borderRadius: size * 0.08, padding: `${size * 0.08}px ${size * 0.22}px`, fontFamily: VF.heavy, fontWeight: 900, fontSize: size, lineHeight: 1, color: textColor, textTransform: 'uppercase', whiteSpace: 'nowrap', letterSpacing: -1}}>{text}</div>
      </div>
    </>
  );
};

// Yellow highlighter bar behind a phrase (kept from v1, flatter).
export const Mark: React.FC<{at: number; children: React.ReactNode; color?: string}> = ({at, children, color = V.yellow}) => {
  const f = useCurrentFrame();
  const p = ease(f, at, at + 6);
  return (
    <span style={{position: 'relative', display: 'inline-block', isolation: 'isolate'}}>
      <span style={{position: 'absolute', left: '-0.06em', right: '-0.06em', top: '12%', bottom: '4%', background: color, zIndex: -1, transform: `scaleX(${p}) skewX(-6deg)`, transformOrigin: 'left center'}} />
      {children}
    </span>
  );
};

// Small typewritten label chip.
export const Tag: React.FC<{children: React.ReactNode; dark?: boolean; size?: number; style?: React.CSSProperties}> = ({children, dark = true, size = 24, style}) => (
  <span style={{display: 'inline-block', background: dark ? V.ink : V.yellow, color: dark ? V.white : V.ink, fontFamily: VF.mono, fontWeight: 700, fontSize: size, letterSpacing: size * 0.12, padding: `${size * 0.25}px ${size * 0.45}px`, textTransform: 'uppercase', ...style}}>{children}</span>
);

// Show children only within [from, until) of the scene.
export const Show: React.FC<{from?: number; until?: number; children: React.ReactNode}> = ({from = 0, until, children}) => {
  const f = useCurrentFrame();
  if (f < from || (until !== undefined && f >= until)) return null;
  return <>{children}</>;
};

export {useCues};
