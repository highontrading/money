import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Sfx} from '../components/paper';
import {loadFonts} from '../lib/fonts';
import {SceneCtx, Timeline, TimelineCtx} from '../lib/timeline';
import {FL, ease} from './kit';

loadFonts();

// A Flow episode: one beat per spoken line (keyed by line id), each gliding into the
// next with a soft transition. Lines without a beat keep the previous one on screen.
export type Enter = 'iris' | 'ink' | 'glide' | 'rise' | 'zoom' | 'fade' | 'cut';
export type Beat = {C: React.FC; enter?: Enter; origin?: [number, number]};
export type FlowDef = {id: string; timeline: Timeline; beats: Record<string, Beat>; handle?: string};

const LEAD = 6; // the picture arrives just before the word (eye before ear)
const T = 18; // transition length in frames

const duckCurve = (tl: Timeline) => {
  const raw = new Float32Array(tl.duration + 1).fill(1);
  for (const l of tl.lines) for (let f = Math.max(0, l.start - 4); f < Math.min(tl.duration, l.end + 6); f++) raw[f] = 0;
  const out = new Float32Array(raw.length);
  for (let i = 0; i < raw.length; i++) {
    let s = 0, n = 0;
    for (let j = i - 12; j <= i + 12; j++) if (j >= 0 && j < raw.length) { s += raw[j]; n++; }
    out[i] = s / n;
  }
  return out;
};

// Organic blob outline used by the ink transition.
const blob = (cx: number, cy: number, r: number, seed: number) => {
  const pts: string[] = [];
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    const k = 1 + 0.16 * Math.sin(5 * a + seed) + 0.08 * Math.sin(9 * a + seed * 2) + 0.05 * Math.sin(13 * a + seed * 3);
    pts.push(`${(cx + Math.cos(a) * r * k).toFixed(1)}px ${(cy + Math.sin(a) * r * k).toFixed(1)}px`);
  }
  return `polygon(${pts.join(', ')})`;
};

const BeatFrame: React.FC<{enter: Enter; origin: [number, number]; exit?: Enter; len: number; seed: number; children: React.ReactNode}> = ({enter, origin, exit, len, seed, children}) => {
  const f = useCurrentFrame();
  const p = ease(f, 0, T);
  const q = ease(f, len - T, len); // exit progress
  let style: React.CSSProperties = {};
  if (enter === 'iris') style.clipPath = `circle(${p * 2300}px at ${origin[0]}px ${origin[1]}px)`;
  if (enter === 'ink') style.clipPath = blob(origin[0], origin[1], p * 2400, seed);
  const tf: string[] = [];
  let blur = 0, op = 1;
  if (enter === 'glide') tf.push(`translateX(${(1 - p) * 100}%)`);
  if (enter === 'rise') tf.push(`translateY(${(1 - p) * 100}%)`);
  if (enter === 'zoom') { tf.push(`scale(${1.25 - 0.25 * p})`); blur += (1 - p) * 16; op *= p; }
  if (enter === 'fade') { blur += (1 - p) * 10; op *= p; }
  // the outgoing beat moves out of the way in the same direction
  if (exit === 'glide') tf.push(`translateX(${-q * 38}%)`);
  if (exit === 'rise') tf.push(`translateY(${-q * 38}%)`);
  if (exit === 'zoom') { tf.push(`scale(${1 + q * 0.6})`); blur += q * 14; op *= 1 - q * 0.9; }
  if (exit && exit !== 'cut') style.filter = `brightness(${1 - q * 0.25})`;
  if (blur) style.filter = `${style.filter ?? ''} blur(${blur}px)`;
  style = {...style, transform: tf.join(' ') || undefined, opacity: op};
  return <AbsoluteFill style={style}>{children}</AbsoluteFill>;
};

export const FlowEpisode: React.FC<{def: FlowDef}> = ({def}) => {
  const TL = def.timeline;
  const duck = useMemo(() => duckCurve(TL), [TL]);
  const spans = useMemo(() => {
    const keyed = TL.lines.filter((l) => def.beats[l.id]);
    return keyed.map((l, i) => {
      const start = i === 0 ? 0 : l.start - LEAD - T;
      const end = i + 1 < keyed.length ? keyed[i + 1].start - LEAD : TL.duration;
      const next = keyed[i + 1] ? def.beats[keyed[i + 1].id].enter ?? 'glide' : undefined;
      return {id: l.id, start, end, enter: i === 0 ? 'cut' : def.beats[l.id].enter ?? 'glide', exit: next};
    });
  }, [TL, def.beats]);
  return (
    <TimelineCtx.Provider value={TL}>
      <AbsoluteFill style={{background: FL.night}}>
        {spans.map((s, i) => {
          const b = def.beats[s.id];
          return (
            <Sequence key={s.id} from={s.start} durationInFrames={s.end - s.start} name={s.id}>
              <SceneCtx.Provider value={s}>
                <BeatFrame enter={s.enter as Enter} exit={s.exit as Enter | undefined} origin={b.origin ?? [540, 900]} len={s.end - s.start} seed={i * 1.7}>
                  <b.C />
                </BeatFrame>
              </SceneCtx.Provider>
            </Sequence>
          );
        })}
        {spans.slice(1).map((s) => <Sfx key={'w' + s.id} at={s.start} name="whoosh" volume={0.16} />)}
        <AbsoluteFill style={{pointerEvents: 'none'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 1450, textAlign: 'center', fontFamily: FL.body, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: 'rgba(120,120,120,0.55)'}}>{def.handle ?? '@moneytheory.co'}</div>
        </AbsoluteFill>
        <Audio src={staticFile(TL.audio)} />
        <Audio src={staticFile(TL.music)} volume={(f) => 0.08 + 0.12 * duck[Math.min(f, duck.length - 1)]} />
      </AbsoluteFill>
    </TimelineCtx.Provider>
  );
};
