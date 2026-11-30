import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DeskDef} from '../desk/DeskEpisode';
import {BarChart, Card, CardText, D, Desk, Footage, Loop, Newspaper, Phone, Prop, Receipt, SignOff, Tablet, Words} from '../desk/props';
import {Timeline, useCues} from '../lib/timeline';
import timeline from '../data/best-november.json';

const L01: React.FC = () => {
  const {at, word} = useCues();
  return (
    <Desk surface="dark">
      <Footage src="bse.jpg" pos="50% 35%" />
      <Words words={['+12%']} at={[word('L01', '12%', -4)]} tone="green" size={300} y={620} depth={14} />
      <Words words={['EK', 'MAHINA']} at={[at('L01'), at('L01') + 5]} tone="white" size={110} y={460} />
    </Desk>
  );
};

const L02: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="wood">
      <Newspaper headline="21 SAAL" kicker="Sabse achha November" at={0} />
      <Loop cx={460} cy={790} rx={340} ry={110} at={word('L02', '21', 8)} />
    </Desk>
  );
};

const L03: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="studio">
      <Words words={['NIFTY']} at={[0]} tone="ink" size={110} y={300} depth={4} sfx={false} />
      <BarChart max={28000} y={560} h={560} bars={[
        {label: '28 OCT', value: 22700, at: word('L03', '22,700', -4), tone: 'white', text: '22,700'},
        {label: '30 NOV', value: 26150, at: word('L03', '26,150', -4), tone: 'green', text: '26,150'},
      ]} />
    </Desk>
  );
};

const L04: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="grid">
      <Prop src="dollar.jpg" x={120} y={330} w={840} h={352} rot={-5} />
      <Prop src="note500.jpg" x={560} y={1140} w={540} h={226} rot={12} />
      <Words words={['VIDESHI']} at={[word('L04', 'videshi', -4)]} tone="white" size={150} y={620} />
      <Words words={['WAPAS!']} at={[word('L04', 'wapas', -2)]} tone="yellow" size={190} y={800} />
    </Desk>
  );
};

const L05: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="wood">
      <Prop src="note500.jpg" x={600} y={190} w={540} h={226} rot={16} />
      <Receipt x={190} y={420} title="FII · NOVEMBER 2026" rows={[['Pehle: saal bhar', 'BECHA', word('L05', 'bech', -4)], ['November', 'KHAREEDA', word('L05', 'november', -4)]]} />
      <Words words={['₹1.2', 'LAKH', 'CR+']} at={[word('L05', '1.2', -4), word('L05', 'lakh', -2), word('L05', 'crore', -2)]} tone="green" size={130} y={1020} />
    </Desk>
  );
};

const L06: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="grid">
      <Prop src="dollar.jpg" x={-100} y={240} w={600} h={250} rot={-20} />
      <Prop src="note500.jpg" x={560} y={1150} w={540} h={226} rot={12} />
      <Words words={['₹95', '→', '₹92']} at={[word('L06', '95', -4), word('L06', '95', 2), word('L06', '92', -2)]} tone="white" size={170} y={660} />
      <Words words={['RUPEE', 'SAMBHLA']} at={[word('L06', 'rupee', -2), word('L06', 'sambhla', -2)]} tone="green" size={100} y={890} />
    </Desk>
  );
};

const L07: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="felt">
      <Tablet x={240} y={430} w={600} h={560} rot={-2}><Footage src="tanker.jpg" /></Tablet>
      <Words words={['TRADE', 'DEAL?']} at={[word('L07', 'trade', -4), word('L07', 'deal', -2)]} tone="yellow" size={140} y={1060} />
    </Desk>
  );
};

const L08: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="dark">
      <Card x={150} y={540} w={780} h={440} rot={-3} bg="#F3F1EA"><CardText lines={['SAB BECH', 'DO!']} at={word('L08', 'sab', -6)} size={112} color={D.redDeep} /></Card>
      <Words words={['OCTOBER']} at={[word('L08', 'october', -4)]} tone="white" size={110} y={330} />
    </Desk>
  );
};

const L09: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="studio">
      <BarChart max={28000} y={560} h={560} bars={[
        {label: 'BECH DIYA', value: 22700, at: -1, tone: 'white', text: '22,700'},
        {label: 'RUKE RAHE', value: 26150, at: -1, tone: 'green', text: '26,150'},
      ]} />
      <Words words={['RALLY', 'MISS!']} at={[word('L09', 'rally', -4), word('L09', 'miss', -2)]} tone="red" size={130} y={300} />
    </Desk>
  );
};

const L10: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="felt">
      <Card x={140} y={520} w={800} h={500} rot={2}><CardText lines={['ACHHE DIN', 'BURE DIN KE', 'THIK BAAD']} at={word('L10', 'achhe', -6)} size={92} /></Card>
      <Loop cx={530} cy={895} rx={300} ry={90} at={word('L10', 'baad', -2)} />
    </Desk>
  );
};

const L11: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="dark">
      <Words words={['TIME', 'IN', 'THE', 'MARKET']} at={[word('L11', 'time', -4), word('L11', 'time', 3), word('L11', 'time', 6), word('L11', 'market', -2)]} tone="yellow" size={120} y={470} />
      <Words words={['TIMING', 'NAHI']} at={[word('L11', 'timing', -2), word('L11', 'nahi', -2)]} tone="white" size={110} y={960} />
    </Desk>
  );
};

const L12: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="dark">
      <Footage src="nse.jpg" pos="50% 40%" />
      <Words words={['PROFIT', 'BOOKING?']} at={[word('L12', 'profit', -4), word('L12', 'booking', -2)]} tone="red" size={150} y={640} />
    </Desk>
  );
};

const L13: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="grid">
      <Prop src="note500.jpg" x={-80} y={240} w={540} h={226} rot={-16} />
      <Phone>
        <AbsoluteFill style={{fontFamily: D.caption, textAlign: 'center', background: '#FAFAFA'}}>
          <div style={{height: 200, background: '#1F6F43', color: '#fff', paddingTop: 92, fontWeight: 800, fontSize: 34}}>My SIP</div>
          <div style={{fontFamily: D.font, fontWeight: 900, fontSize: 84, marginTop: 70}}>₹5,000</div>
          <div style={{fontWeight: 700, fontSize: 30, color: '#666'}}>har mahine · index fund</div>
          <div style={{margin: '60px 40px 0', padding: '20px 0', borderRadius: 18, background: '#E8F7EC', color: '#137A13', fontWeight: 800, fontSize: 36}}>ACTIVE ✓</div>
        </AbsoluteFill>
      </Phone>
      <Words words={['SIP', 'CHALNE', 'DO']} at={[word('L13', 'sip', -4), word('L13', 'chalne', -2), word('L13', 'do', -2)]} tone="green" size={110} y={1220} />
    </Desk>
  );
};

const Out: React.FC = () => <SignOff shareLine="L14" logoLine="L15" friend="Dost jisne SIP band ki thi" />;

export const bestNovember: DeskDef = {
  id: 'best-november',
  timeline: timeline as Timeline,
  sets: {L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11, L12, L13, L14: Out},
};
