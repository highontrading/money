import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DeskDef} from '../desk/DeskEpisode';
import {BarChart, Card, CardText, D, Desk, Dots, Footage, GoldCoin, Loop, Newspaper, PayScreen, Phone, Prop, QRStand, SignOff, Tablet, Words} from '../desk/props';
import {Timeline, useCues} from '../lib/timeline';
import timeline from '../data/phonepe-ipo.json';

const PURPLE = '#5F259F';

const L01: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="grid">
      <Prop src="note500.jpg" x={-90} y={220} w={540} h={226} rot={-18} />
      <QRStand x={660} y={1060} rot={10} at={0} label="SCAN & PAY" />
      <Phone>
        <PayScreen amount="₹120" to="Chai wala" note="UPI · Fees ₹0" color={PURPLE} />
      </Phone>
      <Words words={['FREE?']} at={[word('L01', 'free', -4)]} tone="white" size={140} y={230} />
      <Words words={['KAMAAI', 'KAISE?']} at={[word('L01', 'kamaata', -4), word('L01', 'kamaata', 2)]} tone="yellow" size={110} y={1220} />
    </Desk>
  );
};

const L02: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="wood">
      <Newspaper headline="IPO" kicker="PhonePe · taiyaari" at={0} />
      <Loop cx={330} cy={790} rx={230} ry={110} at={word('L02', 'ipo', 2)} />
    </Desk>
  );
};

const L03: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="studio">
      <Dots total={100} cols={10} y={580} size={46} groups={[{n: 45, color: PURPLE, at: word('L03', '45', -10)}, {n: 32, color: D.green, at: word('L04', '32', -8)}]} />
      <Words words={['45']} at={[word('L03', '45', -4)]} tone="ink" size={170} x={60} w={480} y={300} depth={4} />
      <Words words={['32']} at={[word('L04', '32', -4)]} tone="green" size={170} x={540} w={480} y={300} />
      <div style={{position: 'absolute', left: 60, width: 480, top: 500, textAlign: 'center', fontFamily: D.caption, fontWeight: 800, fontSize: 38, color: PURPLE}}>PHONEPE</div>
      <div style={{position: 'absolute', left: 540, width: 480, top: 500, textAlign: 'center', fontFamily: D.caption, fontWeight: 800, fontSize: 38, color: D.greenDeep, opacity: useCurrentFrame() >= word('L04', '32', -4) ? 1 : 0}}>GOOGLE PAY</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center', fontFamily: D.caption, fontWeight: 700, fontSize: 30, color: '#555'}}>HAR 100 UPI PAYMENTS · OCT 2026</div>
    </Desk>
  );
};

const L05: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="wood">
      <Phone rot={-3}>
        <PayScreen amount="₹200" to="Kirana" note="Aapse kamaai" status="₹0" statusAt={word('L05', 'barabar', -4)} color={PURPLE} />
      </Phone>
      <Words words={['PAISA', 'KAHAN', 'SE?']} at={[word('L05', 'paisa', -4), word('L05', 'kahan', -2), word('L05', 'se', -2)]} tone="yellow" size={110} y={1220} />
    </Desk>
  );
};

const L06: React.FC = () => {
  const {at, word} = useCues();
  return (
    <Desk surface="mat">
      <QRStand x={80} y={460} rot={-5} at={at('L06')} />
      <Card x={600} y={500} w={400} h={460} rot={4} at={word('L06', 'sound', -6)} bg="#2B2B2D">
        <div style={{width: 180, height: 180, borderRadius: '50%', margin: '30px auto 0', background: 'radial-gradient(circle, #555 2px, #2B2B2D 3px)', backgroundSize: '18px 18px', border: '6px solid #444'}} />
        <div style={{fontFamily: D.caption, fontWeight: 800, fontSize: 34, color: '#fff', textAlign: 'center', marginTop: 30}}>"₹500 received"</div>
      </Card>
      <Words words={['DUKAANON', 'SE']} at={[word('L06', 'dukaanon', -4), word('L06', 'dukaanon', 2)]} tone="white" size={110} y={250} />
      <Words words={['KIRAAYA']} at={[word('L06', 'kiraaya', -2)]} tone="yellow" size={120} y={1180} />
    </Desk>
  );
};

const L07: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="felt">
      <Card x={150} y={520} w={780} h={420} rot={-2}><CardText lines={['LOAN +', 'INSURANCE']} at={word('L07', 'loan', -6)} size={120} /></Card>
      <Words words={['COMMISSION']} at={[word('L07', 'commission', -4)]} tone="green" size={120} y={1040} />
    </Desk>
  );
};

const L08: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="grid">
      <Tablet x={250} y={440} w={580} h={560} rot={-2}><Footage src="nse.jpg" /></Tablet>
      <Words words={['SHARE', 'MARKET']} at={[word('L08', 'share', -4), word('L08', 'market', -2)]} tone="white" size={110} y={250} />
      <Words words={['+', 'APP', 'STORE']} at={[word('L08', 'app', -4), word('L08', 'app', -2), word('L08', 'store', -2)]} tone="yellow" size={110} y={1060} />
    </Desk>
  );
};

const L09: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="studio">
      <Words words={['FY26', '·', '₹', 'CRORE']} at={[0, 0, 0, 0]} tone="ink" size={70} y={300} depth={3} sfx={false} />
      <BarChart max={9000} y={520} h={600} bars={[
        {label: 'KAMAAI', value: 7920, at: word('L09', 'kamaai', -4), tone: 'green', text: '7,920'},
        {label: 'NUKSAAN', value: 2792, at: word('L09', 'nuksaan', -4), tone: 'red', text: '−2,792'},
      ]} />
    </Desk>
  );
};

const L10: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="dark">
      <Words words={['BADI', 'COMPANY']} at={[word('L10', 'badi', -4), word('L10', 'badi', 2)]} tone="white" size={110} y={500} />
      <Words words={['MUNAFA', 'NAHI']} at={[word('L10', 'munafa', -2), word('L10', 'nahi', -2)]} tone="red" size={140} y={820} />
    </Desk>
  );
};

const L11: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="wood">
      <Newspaper headline="$12–15 BN" kicker="IPO · 2027 ki shuruaat" at={0} size={118} />
      <Loop cx={470} cy={790} rx={360} ry={110} at={word('L11', 'valuation', 0)} />
    </Desk>
  );
};

const L12: React.FC = () => {
  const frame = useCurrentFrame();
  const {word} = useCues();
  const cap = 520 + 600 - (30 / 50) * 600;
  return (
    <Desk surface="studio">
      <BarChart max={50} y={520} h={600} bars={[{label: 'PHONEPE\nUPI SHARE', value: 45, at: 0, tone: 'white', text: '45%'}]} />
      <div style={{position: 'absolute', left: 80, right: 80, top: cap, borderTop: `8px dashed ${D.red}`, opacity: frame >= word('L12', '30%', -2) ? 1 : 0}} />
      <div style={{position: 'absolute', right: 90, top: cap - 60, fontFamily: D.caption, fontWeight: 800, fontSize: 40, color: D.red, opacity: frame >= word('L12', '30%', -2) ? 1 : 0}}>CAP · 30%</div>
      <Words words={['TALWAAR']} at={[word('L12', 'talwaar', -4)]} tone="red" size={140} y={280} />
    </Desk>
  );
};

const L13: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="felt">
      <GoldCoin x={80} y={320} d={180} at={0} />
      <Card x={130} y={520} w={820} h={480} rot={2}><CardText lines={['KAMAAI KAHAN SE?', 'MUNAFA KAB?']} at={word('L13', 'kamaai', -6)} size={84} /></Card>
      <Loop cx={650} cy={800} rx={140} ry={60} at={word('L13', 'kab', -2)} />
    </Desk>
  );
};

const Out: React.FC = () => <SignOff shareLine="L14" logoLine="L15" friend="Dost jo PhonePe IPO ka wait kar raha hai" />;

export const phonepeIpo: DeskDef = {
  id: 'phonepe-ipo',
  timeline: timeline as Timeline,
  sets: {L01, L02, L03, L05, L06, L07, L08, L09, L10, L11, L12, L13, L14: Out},
};
