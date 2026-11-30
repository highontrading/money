import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Circle, Cross, Hand} from '../../components/paper';
import {clamp, ease} from '../../lib/motion';
import {useCues} from '../../lib/timeline';
import {Badge, Board, Desk, Device, Full, Heavy, Lines, Mark, Num, Paper, Print, Tag} from '../../v2/layers';
import {SignOffV2} from '../../v2/SignOffV2';
import {clipOr} from '../../v2/stock';
import {V, VF} from '../../v2/theme';
import {Envelope, Jar, Jersey, Paddle, Pie, ScreenPhoto, Ticket} from './props';

const ST = 'stock/ipl-money/';

// b01: reality break. Trophy crossed out, crores in.
const B01: React.FC = () => {
  const {word} = useCues();
  return (
    <Full {...clipOr(ST + 'crowd_video.mp4', ST + 'stadium_night.jpg')} pos="0% 50%">
      <div style={{position: 'absolute', left: 0, right: 0, top: 430, textAlign: 'center'}}>
        <Tag size={30}>IPL TEAM</Tag>
      </div>
      <Heavy words={['TROPHY']} at={4} size={170} color={V.white} y={540} />
      <Cross id="b01x" x={250} y={560} w={580} h={150} at={word('L01', 'jeete', -2)} />
      <Heavy words={[{t: 'CRORON', c: V.yellow}]} at={word('L01', 'croron', -2)} size={190} y={790} />
      <Badge text="KAMAAI ✓" at={word('L01', 'kamaati', -2)} x={540} y={1100} size={80} />
    </Full>
  );
};

// b02: an old TV on the desk showing the match: it's a media business.
const B02: React.FC = () => {
  const f = useCurrentFrame();
  const {word} = useCues();
  const live = Math.floor(f / 15) % 2 === 0;
  return (
    <AbsoluteFill>
      <Desk surface="walnut" seed="ipl2" props={[{kind: 'coins', x: -50, y: 1250, w: 260, rot: 10}, {kind: 'glasses', x: 720, y: 1430, w: 300, rot: -18}, {kind: 'cup', x: 800, y: 240, w: 280}]} />
      <Heavy words={['KAISE?']} at={2} size={110} color={V.white} y={295} />
      <Device kind="tv" x={110} y={420} w={860} rot={-2} at={2}>
        <ScreenPhoto src={ST + 'stadium_night.jpg'} pos="50% 0%" style={{transform: 'scale(1.7)', transformOrigin: '50% 0%'}} />
        <div style={{position: 'absolute', left: 22, top: 22, display: 'flex', gap: 10, alignItems: 'center'}}>
          <div style={{background: V.red, color: V.white, fontFamily: VF.heavy, fontWeight: 900, fontSize: 30, padding: '4px 12px', opacity: live ? 1 : 0.6}}>● LIVE</div>
        </div>
        <div style={{position: 'absolute', left: 22, bottom: 22, background: 'rgba(10,10,10,0.82)', color: V.white, fontFamily: VF.mono, fontWeight: 700, fontSize: 26, padding: '8px 16px', letterSpacing: 2}}>TEAM A vs TEAM B</div>
      </Device>
      <Heavy words={[{t: 'MEDIA', c: V.yellow}, {t: 'RIGHTS', c: V.yellow}]} at={word('L02', 'media', -2)} size={104} y={1100} />
      <Hand x={660} y={1030} at={word('L02', 'cricket', 0)} size={52} rot={-4} color={V.white} w={400}>cricket kam…</Hand>
    </AbsoluteFill>
  );
};

// b03: the rights contract: 2023-2027, ₹48,390 crore.
const B03: React.FC = () => {
  const f = useCurrentFrame();
  const {word} = useCues();
  const num = word('L03', '48', -2);
  return (
    <AbsoluteFill>
      <Desk surface="grid" seed="ipl3" props={[{kind: 'pen', x: 640, y: 1560, rot: 28, w: 280}, {kind: 'clip', x: 840, y: 330, rot: 12}, {kind: 'receipt', x: -90, y: 1300, w: 300, rot: -14}]} />
      <Paper x={130} y={380} w={820} h={800} rot={-2} at={2}>
        <div style={{padding: '34px 44px'}}>
          <Tag size={24}>Media rights agreement</Tag>
          <div style={{fontFamily: VF.type, fontSize: 40, color: V.ink, marginTop: 26}}>
            Term: <Mark at={word('L03', '2023', -2)}>2023</Mark> – {f >= word('L03', '2027', -2) ? <Mark at={word('L03', '2027', -2)}>2027</Mark> : <span style={{opacity: 0}}>2027</span>}
          </div>
          <div style={{fontFamily: VF.type, fontSize: 30, color: V.inkSoft, marginTop: 14}}>TV · Digital · Packages A–D</div>
          <div style={{marginTop: 26}}><Lines n={4} gap={22} /></div>
          <div style={{position: 'absolute', left: 44, right: 44, bottom: 40, display: 'flex', justifyContent: 'space-between', fontFamily: VF.hand, fontWeight: 700, fontSize: 40, color: '#2B3A6B'}}>
            <span style={{borderTop: '2px solid #333', paddingTop: 4}}>~ seller</span>
            <span style={{borderTop: '2px solid #333', paddingTop: 4}}>~ buyers</span>
          </div>
        </div>
      </Paper>
      <Num text="₹48,390" at={num} size={224} y={700} />
      <Heavy words={['CRORE']} at={word('L03', 'crore', -2)} size={110} y={930} />
      <Circle id="b03c" cx={540} cy={820} rx={420} ry={150} at={word('L03', 'mein', -4)} />
    </AbsoluteFill>
  );
};

// b04: the money goes into BCCI's central pool.
const B04: React.FC = () => {
  const f = useCurrentFrame();
  const {word} = useCues();
  const lab = word('L04', 'central', -2);
  return (
    <AbsoluteFill>
      <Desk surface="slate" seed="ipl4" props={[{kind: 'note', x: -80, y: 1350, w: 380, rot: 16}, {kind: 'pen', x: 700, y: 300, rot: -30, w: 240}]} />
      <Heavy words={['BCCI']} at={2} size={140} color={V.white} y={330} />
      <Jar x={290} y={480} w={500} h={640} fillFrom={4} fillTo={word('L04', 'pool', 4)} at={0}
        label={f >= lab ? (
          <div style={{position: 'absolute', left: 30, right: 30, top: 300, background: V.card, border: `4px solid ${V.ink}`, padding: '14px 10px', textAlign: 'center', transform: `rotate(-4deg) scale(${interpolate(f - lab, [0, 3, 6], [1.3, 0.96, 1], clamp)})`, boxShadow: '6px 10px 14px rgba(0,0,0,0.4)'}}>
            <div style={{fontFamily: VF.mono, fontWeight: 700, fontSize: 22, letterSpacing: 3, color: V.inkSoft}}>BCCI</div>
            <div style={{fontFamily: VF.heavy, fontWeight: 900, fontSize: 62, lineHeight: 1, color: V.ink}}>CENTRAL POOL</div>
          </div>
        ) : null} />
    </AbsoluteFill>
  );
};

// b05: the pool is split into every team's envelope, win or lose.
const B05: React.FC = () => {
  const {word} = useCues();
  const a = 4, b = word('L05', 'baanta', 4);
  const step = (b - a) / 9;
  return (
    <AbsoluteFill>
      <Desk surface="greenmat" seed="ipl5" props={[{kind: 'pen', x: -120, y: 1480, rot: 14, w: 280}, {kind: 'coins', x: 820, y: 1380, w: 230, rot: -8}]} />
      <Jar x={410} y={330} w={260} h={330} fillFrom={-30} fillTo={0} level={0.7} at={0} />
      <Hand x={690} y={420} at={word('L05', 'bada', -2)} size={50} rot={-6} color={V.white} w={300}>bada hissa →</Hand>
      {Array.from({length: 10}).map((_, i) => (
        <Envelope key={i} x={80 + (i % 5) * 186} y={720 + Math.floor(i / 5) * 190} w={168} at={Math.round(a + i * step)} label={`TEAM ${i + 1}`} rot={((i * 37) % 7) - 3} />
      ))}
      <Badge text="JEETO YA HAARO" at={word('L05', 'jeeto', -2)} x={540} y={1130} size={64} />
    </AbsoluteFill>
  );
};

// b06: roughly ₹400 crore a year per team, from this alone.
const B06: React.FC = () => {
  const {word} = useCues();
  return (
    <AbsoluteFill>
      <Desk surface="oak" seed="ipl6" props={[{kind: 'note', x: 700, y: 1380, w: 360, rot: -12}, {kind: 'glasses', x: -60, y: 300, w: 300, rot: 20}, {kind: 'clip', x: 120, y: 1500, rot: -20}]} />
      <Envelope x={280} y={400} w={520} at={2} label="PER TEAM" hi />
      <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center'}}>
        {useCurrentFrame() >= word('L06', 'andaze', -2) ? <Tag size={28} dark={false}>EK ANDAZA</Tag> : null}
      </div>
      <Num text="~₹400" at={word('L06', '400', -2)} size={240} y={850} />
      <Heavy words={['CRORE', '/', 'SAAL']} at={word('L06', 'crore', -2)} size={100} color={V.white} y={1095} />
    </AbsoluteFill>
  );
};

// b07: about three-quarters of a team's income is central money.
const B07: React.FC = () => {
  const {word} = useCues();
  const t = word('L07', 'teen', -2);
  return (
    <AbsoluteFill>
      <Board kind="white" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 340, textAlign: 'center'}}><Tag size={26}>Team ki kamaai · reports</Tag></div>
      <Heavy words={['TEAM', 'KI', 'KAMAAI']} at={2} size={104} y={400} out={t} />
      <Heavy words={[{t: 'TEEN-', c: V.ink}, {t: 'CHAUTHAAI', c: V.ink}]} at={t} size={104} y={390} lh={0.95} />
      <Pie cx={540} cy={910} r={260} from={t} to={t + 14} frac={0.75} />
      <Heavy words={[{t: 'CENTRAL', c: V.ink}, {t: 'PAISA', c: V.ink}]} at={word('L07', 'central', -2)} size={72} x={300} y={940} w={480} depth={2} />
      <div style={{position: 'absolute', left: 370, top: 770, fontFamily: VF.mono, fontWeight: 700, fontSize: 28, color: V.inkSoft, letterSpacing: 2, opacity: ease(useCurrentFrame(), t + 14, t + 20)}}>BAAKI</div>
    </AbsoluteFill>
  );
};

// b08: sponsors: every logo on the jersey is a separate deal.
const B08: React.FC = () => {
  const {word} = useCues();
  const l = word('L08', 'logo', -6);
  return (
    <AbsoluteFill>
      <Desk surface="teak" seed="ipl8" props={[{kind: 'phone', x: 780, y: 1380, w: 300, rot: 18}, {kind: 'pen', x: -100, y: 330, rot: -22, w: 260}]} />
      <Heavy words={['SPONSORS']} at={4} size={130} color={V.white} y={330} />
      <Jersey x={230} y={500} w={620} patches={[
        {at: word('L08', 'jersey', -2), text: 'SPONSOR', px: 120, py: 140, pw: 160},
        {at: l, text: 'LOGO', px: 50, py: 92, pw: 70},
        {at: l + 5, text: 'LOGO', px: 280, py: 92, pw: 70},
        {at: l + 10, text: 'BRAND', px: 135, py: 250, pw: 130},
      ]} />
      <Badge text="1 LOGO = 1 DEAL" at={word('L08', 'deal', -4)} x={540} y={1150} size={62} color={V.yellow} />
    </AbsoluteFill>
  );
};

// b09: tickets: most home-match money goes to the home team.
const B09: React.FC = () => {
  const {word} = useCues();
  return (
    <AbsoluteFill>
      <Desk surface="walnut" seed="ipl9" props={[{kind: 'coins', x: 820, y: 1450, w: 220, rot: 6}]} />
      <Heavy words={['TICKETS']} at={4} size={130} color={V.white} y={320} />
      <Print src={ST + 'fans.jpg'} x={130} y={470} w={820} h={540} rot={-2} at={2} />
      <Ticket x={90} y={960} w={520} at={word('L09', 'home', -4)} rot={-6} />
      <Ticket x={430} y={990} w={500} at={word('L09', 'home', 2)} rot={5} stamp={word('L09', 'team', -2)} />
    </AbsoluteFill>
  );
};

// b10: biggest cost is players, but the auction purse is capped.
const B10: React.FC = () => {
  const f = useCurrentFrame();
  const {word} = useCues();
  const fx = word('L10', 'fixed', -2);
  const fill = ease(f, word('L10', 'auction', -2), fx + 6);
  return (
    <AbsoluteFill>
      <Desk surface="grid" seed="ipl10" props={[{kind: 'notebook', x: -140, y: 1350, w: 320, rot: 12}, {kind: 'cup', x: 820, y: 1420, w: 260}]} />
      <Heavy words={['SABSE', 'BADA', {t: 'KHARCHA?', c: V.red}]} at={2} size={110} y={600} out={word('L10', 'players', -2)} />
      <Heavy words={['PLAYERS']} at={word('L10', 'players', -2)} size={140} y={400} />
      <Paddle x={110} y={620} w={240} at={word('L10', 'auction', -4)} />
      <Paper x={420} y={640} w={520} h={460} rot={2} at={word('L10', 'auction', -2)} sfx="slide">
        <div style={{padding: '26px 30px'}}>
          <Tag size={22}>Team purse</Tag>
          <div style={{position: 'relative', marginTop: 40, height: 280, width: 120, marginLeft: 40, border: `5px solid ${V.ink}`, borderTop: 'none', background: 'rgba(0,0,0,0.04)'}}>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${fill * 92}%`, background: V.yellow, borderTop: `4px solid ${V.ink}`}} />
          </div>
          <div style={{position: 'absolute', left: 30, right: 30, top: 108, borderTop: `5px dashed ${V.red}`}} />
          <div style={{position: 'absolute', left: 200, top: 120, fontFamily: VF.heavy, fontWeight: 900, fontSize: 48, color: V.red, lineHeight: 1, opacity: f >= fx ? 1 : 0}}>LIMIT</div>
          <div style={{position: 'absolute', left: 200, top: 180, fontFamily: VF.hand, fontWeight: 700, fontSize: 40, color: V.ink, opacity: f >= fx ? 1 : 0}}>isse upar nahi</div>
        </div>
      </Paper>
      <Badge text="FIXED PURSE" at={fx} x={540} y={1160} size={66} color={V.yellow} />
    </AbsoluteFill>
  );
};

// b11: drama board: not a cricket club, a media business.
const B11: React.FC = () => {
  const {word} = useCues();
  return (
    <AbsoluteFill>
      <Board kind="drama" />
      <Heavy words={['IPL', 'TEAM', '=']} at={2} size={110} color={V.white} y={380} />
      <Heavy words={['CRICKET', 'CLUB']} at={word('L11', 'cricket', -2)} size={104} color={V.white} y={560} />
      <Cross id="b11x" x={100} y={565} w={880} h={105} at={word('L11', 'kam', -2)} />
      <Heavy words={[{t: 'MEDIA', c: V.yellow}, {t: 'BUSINESS', c: V.yellow}]} at={word('L11', 'media', -2)} size={124} y={720} />
      <Badge text="ZYADA" at={word('L11', 'zyada', -2)} x={540} y={1090} size={90} />
    </AbsoluteFill>
  );
};

// b12: a phone: the real product might be your screen time.
const B12: React.FC = () => {
  const f = useCurrentFrame();
  const {word} = useCues();
  const s = word('L12', 'screen', -2);
  const bars = [0.35, 0.5, 0.42, 0.6, 0.78, 0.95, 1];
  return (
    <AbsoluteFill>
      <Desk surface="slate" seed="ipl12" props={[{kind: 'coins', x: -60, y: 1450, w: 240, rot: -10}]} />
      <Device kind="phone" x={580} y={380} w={380} rot={4} at={2}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: '45%'}}>
          <ScreenPhoto src={ST + 'stadium_night.jpg'} pos="100% 0%" style={{transform: 'scale(1.9)', transformOrigin: '100% 0%'}} />
          <div style={{position: 'absolute', left: 14, top: 64, background: V.red, color: V.white, fontFamily: VF.heavy, fontWeight: 900, fontSize: 22, padding: '2px 8px'}}>● LIVE</div>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: '45%', bottom: 0, background: '#15171B', padding: '22px 22px'}}>
          <div style={{fontFamily: VF.sans, fontWeight: 800, fontSize: 26, color: V.white}}>Screen time</div>
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 10, height: 200, marginTop: 20}}>
            {bars.map((b, i) => <div key={i} style={{flex: 1, height: `${b * 100 * ease(f, s - 10 + i * 2, s + i * 2)}%`, background: i === bars.length - 1 ? V.yellow : '#5A6170', borderRadius: 4}} />)}
          </div>
          <div style={{fontFamily: VF.mono, fontSize: 18, color: '#9AA1AE', marginTop: 10, letterSpacing: 2}}>MATCH DAYS ↑</div>
        </div>
      </Device>
      <Heavy words={['SOCHO:']} at={2} size={110} x={70} y={560} w={500} align="left" color={V.white} out={word('L12', 'asli', -2)} />
      <Heavy words={['ASLI', {t: 'PRODUCT?', c: V.yellow}]} at={word('L12', 'asli', -2)} size={100} x={70} y={420} w={500} align="left" color={V.white} />
      <Heavy words={['CRICKET?']} at={word('L12', 'cricket', -2)} size={100} x={70} y={640} w={500} align="left" color={V.white} />
      <Heavy words={['YA', 'AAPKA', {t: 'SCREEN', c: V.yellow}, {t: 'TIME?', c: V.yellow}]} at={word('L12', 'aapka', -8)} size={100} x={70} y={770} w={500} align="left" color={V.white} lh={0.95} />
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => (
  <SignOffV2 share="L13" sign="L14" surface="greenmat" who="us dost ko jo IPL ke liye raat bhar jaagta hai →"
    note={<>IPL MEDIA RIGHTS 2023–27: ₹48,390 CR · TEAM FIGURES ARE REPORTED ESTIMATES</>} />
);

export const SCENES: Record<string, React.FC> = {
  b01: B01, b02: B02, b03: B03, b04: B04, b05: B05, b06: B06, b07: B07, b08: B08, b09: B09, b10: B10, b11: B11, b12: B12, outro: Outro,
};
