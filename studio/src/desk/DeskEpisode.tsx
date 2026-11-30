import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Sfx} from '../components/paper';
import {loadFonts} from '../lib/fonts';
import {Line, SceneCtx, Timeline, TimelineCtx, useTL} from '../lib/timeline';
import {CaptionPill, Lens, Push, Whip} from './kit';

loadFonts();

// A Desk-style episode: one set per sentence (keyed by line id). A line with no
// set of its own keeps the previous set on screen.
export type DeskDef = {
  id: string;
  timeline: Timeline;
  sets: Record<string, React.FC>;
};

const LEAD = 4; // sets cut in a few frames before the line is spoken

const duckCurve = (tl: Timeline) => {
  const raw = new Float32Array(tl.duration + 1).fill(1);
  for (const l of tl.lines) for (let f = Math.max(0, l.start - 4); f < Math.min(tl.duration, l.end + 6); f++) raw[f] = 0;
  const out = new Float32Array(raw.length);
  for (let i = 0; i < raw.length; i++) {
    let s = 0, n = 0;
    for (let j = i - 10; j <= i + 10; j++) if (j >= 0 && j < raw.length) { s += raw[j]; n++; }
    out[i] = s / n;
  }
  return out;
};

// Caption pill: the current line in chunks of up to three words, each chunk
// shown from its first word to the next chunk.
const Pill: React.FC = () => {
  const frame = useCurrentFrame();
  const TL = useTL();
  const line: Line | undefined = TL.lines.find((l) => frame >= l.start - 3 && frame < l.end + 4);
  if (!line) return null;
  const chunks: {start: number; text: string}[] = [];
  const n = line.words.length;
  for (let i = 0; i < n; ) {
    const take = n - i === 4 ? 4 : Math.min(3, n - i);
    const ws = line.words.slice(i, i + take);
    chunks.push({start: ws[0].start - 3, text: ws.map((w) => w.text).join(' ')});
    i += take;
  }
  const cur = [...chunks].reverse().find((c) => frame >= c.start) ?? chunks[0];
  return <CaptionPill text={cur.text} />;
};

export const DeskEpisode: React.FC<{def: DeskDef}> = ({def}) => {
  const TL = def.timeline;
  const duck = useMemo(() => duckCurve(TL), [TL]);
  const spans = useMemo(() => {
    const keyed = TL.lines.filter((l) => def.sets[l.id]);
    return keyed.map((l, i) => {
      const start = i === 0 ? 0 : l.start - LEAD;
      const end = i + 1 < keyed.length ? keyed[i + 1].start - LEAD : TL.duration;
      return {id: l.id, start, end};
    });
  }, [TL, def.sets]);
  return (
    <TimelineCtx.Provider value={TL}>
      <AbsoluteFill style={{background: '#111'}}>
        {spans.map((s) => {
          const Comp = def.sets[s.id];
          return (
            <Sequence key={s.id} from={s.start} durationInFrames={s.end - s.start} name={s.id}>
              <SceneCtx.Provider value={s}>
                <Push len={s.end - s.start}>
                  <Comp />
                </Push>
              </SceneCtx.Provider>
            </Sequence>
          );
        })}
        {spans.slice(1).map((s, i) => (
          <React.Fragment key={'w' + s.id}>
            <Whip at={s.start} dir={i % 2 ? -1 : 1} />
            <Sfx at={s.start - 3} name="whoosh" volume={0.3} />
          </React.Fragment>
        ))}
        <Pill />
        <Lens />
        <Audio src={staticFile(TL.audio)} />
        <Audio src={staticFile(TL.music)} volume={(f) => 0.1 + 0.14 * duck[Math.min(f, duck.length - 1)]} />
      </AbsoluteFill>
    </TimelineCtx.Provider>
  );
};
