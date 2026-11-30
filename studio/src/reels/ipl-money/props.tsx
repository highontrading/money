import React from 'react';
import {Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Sfx} from '../../components/paper';
import {clamp, ease} from '../../lib/motion';
import {GRADE, V, VF} from '../../v2/theme';

const drop = (f: number, at: number) => ({
  o: f >= at ? Math.min(1, (f - at) / 3) : 0,
  s: interpolate(f - at, [0, 3, 7], [1.18, 0.96, 1], clamp),
});

// Glass jar filling with rupee note bundles: the central pool.
export const Jar: React.FC<{x: number; y: number; w: number; h: number; fillFrom: number; fillTo: number; level?: number; at?: number; label?: React.ReactNode}> = ({x, y, w, h, fillFrom, fillTo, level = 0.72, at = 0, label}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const d = drop(f, at);
  const lv = level * ease(f, fillFrom, fillTo);
  const rows = 9;
  const filled = Math.round(rows * lv);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: d.o, transform: `scale(${d.s})`, filter: 'drop-shadow(14px 24px 26px rgba(0,0,0,0.55))'}}>
      {/* lid */}
      <div style={{position: 'absolute', left: w * 0.12, right: w * 0.12, top: 0, height: h * 0.07, borderRadius: 10, background: 'linear-gradient(180deg, #C9CDD2, #7D838A)'}} />
      {/* glass */}
      <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.06, bottom: 0, borderRadius: w * 0.12, background: 'rgba(210,230,240,0.18)', border: '5px solid rgba(235,245,250,0.55)', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${lv * 100}%`}}>
          {Array.from({length: filled}).map((_, r) => (
            <div key={r} style={{position: 'absolute', left: 0, right: 0, bottom: `${(r / rows) * 100 / level}%`, height: `${100 / rows / level}%`, display: 'flex', gap: 6, padding: '0 10px', transform: `rotate(${(r % 2 ? 2 : -2)}deg)`}}>
              {[0, 1, 2].map((c) => (
                <div key={c} style={{flex: 1, margin: '6px 0', borderRadius: 4, background: c % 2 ? '#C9B98A' : '#B7C79A', border: '2px solid rgba(60,60,40,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: VF.heavy, fontWeight: 900, fontSize: 30, color: 'rgba(40,40,20,0.55)'}}>₹</div>
              ))}
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', left: w * 0.08, top: '6%', width: w * 0.08, height: '80%', borderRadius: 99, background: 'linear-gradient(180deg, rgba(255,255,255,0.55), rgba(255,255,255,0))'}} />
      </div>
      {label}
    </div>
  );
};

// Kraft envelope with notes peeking out.
export const Envelope: React.FC<{x: number; y: number; w: number; at: number; label: string; rot?: number; hi?: boolean}> = ({x, y, w, at, label, rot = 0, hi}) => {
  const f = useCurrentFrame();
  const audio = <Sfx at={at} name="drop" volume={0.14} />;
  if (f < at) return audio;
  const d = drop(f, at);
  const h = w * 0.72;
  return (
    <>
      {audio}
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: d.o, transform: `rotate(${rot}deg) scale(${d.s})`, filter: 'drop-shadow(6px 12px 12px rgba(0,0,0,0.5))'}}>
        <div style={{position: 'absolute', left: w * 0.1, right: w * 0.1, top: -h * 0.22, height: h * 0.5, background: '#B9C79C', border: '2px solid rgba(0,0,0,0.2)', borderRadius: 3, display: 'flex', justifyContent: 'center', fontFamily: VF.heavy, fontWeight: 900, fontSize: w * 0.18, color: 'rgba(30,40,20,0.5)'}}>₹</div>
        <div style={{position: 'absolute', inset: 0, background: hi ? V.yellow : '#C29A64', borderRadius: 4}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: h * 0.5, background: hi ? '#E0B400' : '#A98250', clipPath: 'polygon(0 0, 100% 0, 50% 100%)', opacity: 0.9}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: h * 0.1, textAlign: 'center', fontFamily: VF.mono, fontWeight: 700, fontSize: w * 0.12, color: V.ink, letterSpacing: 1}}>{label}</div>
      </div>
    </>
  );
};

// Generic team jersey (no real club colours/logos) with sponsor patches.
export const Jersey: React.FC<{x: number; y: number; w: number; patches: {at: number; text: string; px: number; py: number; pw: number}[]}> = ({x, y, w, patches}) => {
  const f = useCurrentFrame();
  const h = w * 1.05;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, filter: 'drop-shadow(14px 24px 24px rgba(0,0,0,0.55))'}}>
      <svg width={w} height={h} viewBox="0 0 400 420" style={{position: 'absolute', inset: 0}}>
        <defs>
          <linearGradient id="jg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#2F5FB3" /><stop offset="1" stopColor="#173A78" /></linearGradient>
        </defs>
        <path d="M120 20 L160 8 Q200 40 240 8 L280 20 L390 80 L350 170 L310 150 L310 410 L90 410 L90 150 L50 170 L10 80 Z" fill="url(#jg)" stroke="rgba(0,0,0,0.35)" strokeWidth={4} />
        <path d="M160 8 Q200 40 240 8" fill="none" stroke="#F7C600" strokeWidth={8} />
        <path d="M90 150 L90 410 M310 150 L310 410" stroke="rgba(255,255,255,0.12)" strokeWidth={10} />
      </svg>
      {patches.map((p, i) => {
        if (f < p.at) return null;
        const d = drop(f, p.at);
        return (
          <React.Fragment key={i}>
            <Sfx at={p.at} name="pop" volume={0.2} />
            <div style={{position: 'absolute', left: (p.px / 400) * w, top: (p.py / 420) * h, width: (p.pw / 400) * w, opacity: d.o, transform: `scale(${d.s})`, background: V.white, border: `3px solid ${V.ink}`, borderRadius: 6, padding: '6px 4px', textAlign: 'center', fontFamily: VF.heavy, fontWeight: 900, fontSize: w * 0.055, color: V.ink, letterSpacing: 0.5}}>{p.text}</div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

// Match ticket stub.
export const Ticket: React.FC<{x: number; y: number; w: number; at: number; rot?: number; stamp?: number}> = ({x, y, w, at, rot = 0, stamp}) => {
  const f = useCurrentFrame();
  const audio = <Sfx at={at} name="slide" volume={0.18} />;
  if (f < at) return audio;
  const d = drop(f, at);
  const h = w * 0.42;
  return (
    <>
      {audio}
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: d.o, transform: `rotate(${rot}deg) scale(${d.s})`, filter: 'drop-shadow(6px 12px 12px rgba(0,0,0,0.5))'}}>
        <div style={{position: 'absolute', inset: 0, background: '#F3EBD6', borderRadius: 8, display: 'flex'}}>
          <div style={{flex: 3, padding: '14px 18px', borderRight: '3px dashed rgba(0,0,0,0.3)'}}>
            <div style={{fontFamily: VF.mono, fontWeight: 700, fontSize: w * 0.045, letterSpacing: 2, color: V.inkSoft}}>MATCH TICKET · STAND B</div>
            <div style={{fontFamily: VF.heavy, fontWeight: 900, fontSize: w * 0.1, color: V.ink, marginTop: 6}}>HOME MATCH</div>
            <div style={{fontFamily: VF.mono, fontSize: w * 0.04, color: V.inkSoft, marginTop: 6}}>ROW · SEAT · GATE</div>
          </div>
          <div style={{flex: 1, background: V.red, borderRadius: '0 8px 8px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: VF.heavy, fontWeight: 900, fontSize: w * 0.06, color: V.white, writingMode: 'vertical-rl'}}>ADMIT ONE</div>
        </div>
        {stamp !== undefined && f >= stamp ? (
          <div style={{position: 'absolute', right: w * 0.27, top: h * 0.58, border: `5px solid ${V.green}`, color: V.greenDeep, fontFamily: VF.heavy, fontWeight: 900, fontSize: w * 0.06, padding: '4px 10px', transform: `rotate(-10deg) scale(${interpolate(f - stamp, [0, 3, 6], [1.6, 0.95, 1], clamp)})`, background: 'rgba(255,255,255,0.6)'}}>HOME TEAM ₹</div>
        ) : null}
      </div>
    </>
  );
};

// Auction paddle.
export const Paddle: React.FC<{x: number; y: number; w: number; at: number; rot?: number}> = ({x, y, w, at, rot = -12}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const d = drop(f, at);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: w * 2, opacity: d.o, transform: `rotate(${rot}deg) scale(${d.s})`, filter: 'drop-shadow(10px 18px 18px rgba(0,0,0,0.5))'}}>
      <div style={{position: 'absolute', left: w * 0.42, top: w * 0.9, width: w * 0.16, height: w * 1.05, borderRadius: 10, background: 'linear-gradient(90deg, #8A5A2B, #C08A4F, #7A4E24)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: w, borderRadius: '50%', background: V.card, border: `8px solid ${V.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: VF.heavy, fontWeight: 900, fontSize: w * 0.3, color: V.ink}}>BID</div>
    </div>
  );
};

// Pie with an animated 3/4 sweep.
export const Pie: React.FC<{cx: number; cy: number; r: number; from: number; to: number; frac: number}> = ({cx, cy, r, from, to, frac}) => {
  const f = useCurrentFrame();
  const p = frac * ease(f, from, to);
  const a = p * Math.PI * 2;
  const x = Math.sin(a) * r, y = -Math.cos(a) * r;
  const large = p > 0.5 ? 1 : 0;
  return (
    <svg width={r * 2 + 40} height={r * 2 + 40} style={{position: 'absolute', left: cx - r - 20, top: cy - r - 20, filter: 'drop-shadow(10px 18px 18px rgba(0,0,0,0.35))'}}>
      <g transform={`translate(${r + 20}, ${r + 20})`}>
        <circle r={r} fill="#C9C6BE" stroke={V.ink} strokeWidth={6} />
        {p > 0.001 ? <path d={`M0 0 L0 ${-r} A${r} ${r} 0 ${large} 1 ${x} ${y} Z`} fill={V.yellow} stroke={V.ink} strokeWidth={6} /> : null}
      </g>
    </svg>
  );
};

// A graded photo inside a screen (cover crop).
export const ScreenPhoto: React.FC<{src: string; pos?: string; style?: React.CSSProperties}> = ({src, pos = '50% 50%', style}) => (
  <Img src={staticFile(src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, filter: GRADE, ...style}} />
);
