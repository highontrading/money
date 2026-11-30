import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DeskDef} from '../desk/DeskEpisode';
import {Card, CardText, D, Desk, Dots, Footage, GoldCoin, Loop, PayScreen, Phone, Prop, QRStand, Receipt, SignOff, Words} from '../desk/props';
import {Timeline, useCues} from '../lib/timeline';
import timeline from '../data/upi-fee.json';

const L01: React.FC = () => {
  const {at, word} = useCues();
  return (
    <Desk surface="wood">
      <Prop src="note500.jpg" x={600} y={200} w={540} h={226} rot={16} />
      <Phone at={0}>
        <AbsoluteFill style={{background: '#E6DDD4', fontFamily: D.caption, padding: '110px 26px 0'}}>
          <div style={{fontWeight: 800, fontSize: 30, color: '#075E54', marginBottom: 20}}>Family Group</div>
          <div style={{background: '#fff', borderRadius: 18, padding: '18px 22px', boxShadow: '0 2px 4px rgba(0,0,0,0.15)'}}>
            <div style={{fontSize: 22, color: '#888', fontStyle: 'italic'}}>↪↪ Forwarded many times</div>
            <div style={{fontWeight: 700, fontSize: 32, marginTop: 10, lineHeight: 1.25}}>UPI ab FREE NAHI!! Har payment pe charge lagega 😱 Sabko forward karo</div>
          </div>
        </AbsoluteFill>
      </Phone>
      <Words words={['FREE', 'NAHI?']} at={[word('L01', 'free', -4), word('L01', 'nahi', -2)]} tone="red" size={130} y={1220} />
      {at('L01') > 1e9 ? null : null}
    </Desk>
  );
};

const L02: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="grid">
      <Card x={170} y={520} w={740} h={420} rot={-2}><CardText lines={['15', 'OCTOBER']} at={word('L02', '15', -6)} size={140} /></Card>
      <Words words={['NAYA', 'NIYAM']} at={[word('L02', 'naya', -2), word('L02', 'niyam', -2)]} tone="white" size={120} y={1050} />
    </Desk>
  );
};

const L03: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="wood">
      <QRStand x={60} y={470} rot={-6} at={0} />
      <Phone x={560} y={520} rot={6} w={420} at={word('L03', 'payment', -6)}>
        <PayScreen amount="₹2,500" to="Sharma Store" note="UPI · dukaan ko" />
      </Phone>
      <Words words={['₹2,000+']} at={[word('L03', '2,000', -4)]} tone="red" size={160} y={250} />
    </Desk>
  );
};

const L04: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="studio">
      <Words words={['0.4%']} at={[word('L04', '0.4', -4)]} tone="red" size={300} y={330} depth={14} />
      <Receipt x={230} y={740} title="EXAMPLE" rows={[['Payment', '₹10,000', word('L04', '10,000', -4)], ['Fees 0.4%', '₹40', word('L04', '40', -4)]]} />
    </Desk>
  );
};

const L05: React.FC = () => {
  const {at, word} = useCues();
  return (
    <Desk surface="felt">
      <GoldCoin x={110} y={320} d={210} at={at('L05')} />
      <GoldCoin x={760} y={1140} d={190} at={at('L05') + 4} />
      <Words words={['MAX']} at={[word('L05', 'zyada', -4)]} tone="white" size={130} y={560} />
      <Words words={['₹300']} at={[word('L05', '300', -4)]} tone="yellow" size={260} y={720} depth={14} />
    </Desk>
  );
};

const L06: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="dark">
      <Footage src="chai_stall.jpg" pos="50% 50%" />
      <Words words={['AAP', 'NAHI']} at={[word('L06', 'aap', -4), word('L06', 'nahi', -2)]} tone="white" size={150} y={560} />
      <Words words={['DUKAANDAAR']} at={[word('L06', 'dukaandaar', -4)]} tone="yellow" size={112} y={760} />
    </Desk>
  );
};

const L07: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="grid">
      <Card x={130} y={540} w={820} h={460} rot={2}><CardText lines={['FEES AAP PE', 'NAHI DAAL', 'SAKTA']} at={word('L07', 'niyam', -6)} size={88} /></Card>
      <Loop cx={300} cy={740} rx={150} ry={62} at={word('L07', 'daal', -2)} />
    </Desk>
  );
};

const L08: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="wood">
      <Phone rot={-3}>
        <PayScreen amount="₹5,000" to="Rahul (dost)" note="Person to person" status="Fees: ₹0 ✓" statusAt={word('L08', 'fees', -4)} color="#1F6F43" />
      </Phone>
      <Words words={['FREE']} at={[word('L08', 'koi', -2)]} tone="green" size={150} y={1210} />
    </Desk>
  );
};

const L09: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="studio">
      <Dots total={100} cols={10} y={520} size={46} groups={[{n: 96, color: D.green, at: word('L09', '96', -8)}, {n: 4, color: D.red, at: word('L09', '96', 14)}]} />
      <Words words={['96%']} at={[word('L09', '96', -4)]} tone="green" size={190} y={300} />
      <Words words={['KOI', 'FEES', 'NAHI']} at={[word('L09', 'koi', -2), word('L09', 'fees', -2), word('L09', 'nahi', -2)]} tone="ink" size={70} y={1190} depth={3} />
    </Desk>
  );
};

const L10: React.FC = () => {
  const {at, word} = useCues();
  const items = ['RAILWAY', 'RECHARGE', 'PETROL', 'INSURANCE'];
  return (
    <Desk surface="mat">
      {items.map((t, i) => (
        <Card key={t} x={i % 2 ? 560 : 100} y={430 + Math.floor(i / 2) * 260} w={420} h={200} rot={[-3, 2, 2, -2][i]} at={at('L10') + i * 5}>
          <div style={{fontFamily: D.font, fontWeight: 900, fontSize: 56, color: '#333', textAlign: 'center', marginTop: 12}}>{t}</div>
        </Card>
      ))}
      <Words words={['SIRF', '₹5', 'FLAT']} at={[word('L10', 'sirf', -2), word('L10', '5', -2), word('L10', 'flat', -2)]} tone="yellow" size={150} y={1000} />
    </Desk>
  );
};

const L11: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="dark">
      <Footage src="cardterminal.jpg" pos="50% 50%" />
      <Words words={['FEES', 'KYUN?']} at={[word('L11', 'fees', -4), word('L11', 'kyun', -2)]} tone="white" size={150} y={540} />
      <Words words={['KHARCHA']} at={[word('L11', 'kharcha', -2)]} tone="yellow" size={150} y={740} />
    </Desk>
  );
};

const L12: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="felt">
      <Card x={140} y={520} w={800} h={460} rot={-2}><CardText lines={['"UPI CHARGE"?', 'NIYAM KE', 'KHILAAF']} at={word('L12', 'charge', -6)} size={96} color={D.redDeep} /></Card>
      <Loop cx={530} cy={880} rx={330} ry={90} at={word('L12', 'khilaaf', -2)} />
    </Desk>
  );
};

const Out: React.FC = () => <SignOff shareLine="L13" logoLine="L14" friend="Dost jo kehta hai UPI pe tax lagega" />;

export const upiFee: DeskDef = {
  id: 'upi-fee-sach',
  timeline: timeline as Timeline,
  sets: {L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11, L12, L13: Out},
};
