import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Img, interpolate, random, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Sfx} from '../components/paper';
import {loadFonts} from '../lib/fonts';
import {clamp} from '../lib/motion';
import {Line, SceneCtx, Timeline, TimelineCtx, useTL} from '../lib/timeline';
import {CutCamera} from './layers';
import {V, VF} from './theme';

loadFonts();

// Captions: 2-4 words at a time in a dark translucent box at ~64% height.
type Chunk = {words: Line['words']; start: number; end: number};
const chunkLine = (l: Line): Chunk[] => {
  const out: Chunk[] = [];
  let cur: Line['words'] = [];
  l.words.forEach((w, i) => {
    cur.push(w);
    const brk = /[.,?!:]$/.test(w.text) || cur.length >= 3 || i === l.words.length - 1;
    if (brk) { out.push({words: cur, start: cur[0].start, end: w.end}); cur = []; }
  });
  out.forEach((c, i) => { c.end = i + 1 < out.length ? out[i + 1].start : l.end + 8; });
  return out;
};

const CaptionsV2: React.FC = () => {
  const f = useCurrentFrame();
  const tl = useTL();
  const chunks = useMemo(() => tl.lines.flatMap(chunkLine), [tl]);
  const c = chunks.find((x) => f >= x.start - 2 && f < x.end);
  if (!c) return null;
  const p = interpolate(f - (c.start - 2), [0, 3], [0.85, 1], clamp);
  return (
    <AbsoluteFill style={{zIndex: 850, pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: 90, right: 90, top: 1232, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: 'rgba(12,12,12,0.74)', borderRadius: 14, padding: '10px 24px 12px', transform: `scale(${p})`, fontFamily: VF.sans, fontWeight: 800, fontSize: 46, lineHeight: 1.15, color: V.white, textAlign: 'center', letterSpacing: -0.3, boxShadow: '0 6px 18px rgba(0,0,0,0.35)'}}>
          {c.words.map((w, i) => (
            <span key={i} style={{color: w.hi ? V.yellow : V.white, marginRight: i < c.words.length - 1 ? '0.25em' : 0}}>{w.text}</span>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Grain, vignette and a light flicker over everything.
const GradeV2: React.FC = () => {
  const f = useCurrentFrame();
  const g = Math.floor(f / 2) % 6;
  const flick = (random('fl' + Math.floor(f / 2)) - 0.5) * 0.04;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 900}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 110% 80% at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.42) 100%)'}} />
      <AbsoluteFill style={{background: '#000', opacity: Math.max(0, 0.02 + flick)}} />
      <Img src={staticFile(`img/proc/grain_${g}.png`)} style={{position: 'absolute', inset: 0, width: 1080, height: 1920, mixBlendMode: 'overlay', opacity: 0.22}} />
    </AbsoluteFill>
  );
};

const Brand: React.FC = () => (
  <div style={{position: 'absolute', left: 64, top: 236, zIndex: 800, background: 'rgba(12,12,12,0.78)', color: V.white, fontFamily: VF.display, fontSize: 26, letterSpacing: 2, padding: '6px 12px 4px', borderLeft: `8px solid ${V.yellow}`}}>MONEY THEORY</div>
);

// Music bed sits 7-9 dB under the voice and never drops out.
const bed = (tl: Timeline) => {
  const raw = new Float32Array(tl.duration + 1).fill(1);
  for (const l of tl.lines) for (let f = Math.max(0, l.start - 3); f < Math.min(tl.duration, l.end + 4); f++) raw[f] = 0;
  const out = new Float32Array(raw.length);
  const k = 8;
  for (let i = 0; i < raw.length; i++) {
    let s = 0, n = 0;
    for (let j = i - k; j <= i + k; j++) if (j >= 0 && j < raw.length) { s += raw[j]; n++; }
    out[i] = s / n;
  }
  return out;
};

export const ReelV2: React.FC<{tl: Timeline; scenes: Record<string, React.FC>; brand?: boolean}> = ({tl, scenes, brand = true}) => {
  const duck = useMemo(() => bed(tl), [tl]);
  return (
    <TimelineCtx.Provider value={tl}>
      <AbsoluteFill style={{background: '#111'}}>
        {tl.scenes.map((s) => {
          const Comp = scenes[s.id];
          if (!Comp) return null;
          return (
            <Sequence key={s.id} from={s.start} durationInFrames={s.end - s.start} name={s.id}>
              <SceneCtx.Provider value={s}>
                <CutCamera seed={s.id}><Comp /></CutCamera>
              </SceneCtx.Provider>
            </Sequence>
          );
        })}
        {tl.scenes.slice(1).map((s) => <Sfx key={s.id} at={s.start - 3} name="whoosh" volume={0.32} />)}
        {brand ? <Brand /> : null}
        <CaptionsV2 />
        <GradeV2 />
        <Audio src={staticFile(tl.audio)} />
        <Audio src={staticFile(tl.music)} volume={(f) => 0.24 + 0.12 * duck[Math.min(f, duck.length - 1)]} />
      </AbsoluteFill>
    </TimelineCtx.Provider>
  );
};
