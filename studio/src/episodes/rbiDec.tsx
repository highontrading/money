import React from 'react';
import {useCurrentFrame} from 'remotion';
import {DeskDef} from '../desk/DeskEpisode';
import {BarChart, Card, CardText, D, Desk, Dots, Footage, GoldCoin, Loop, Newspaper, Prop, Receipt, SignOff, Tablet, Words} from '../desk/props';
import {Timeline, useCues} from '../lib/timeline';
import timeline from '../data/rbi-dec.json';

const L01: React.FC = () => {
  const {at, word} = useCues();
  return (
    <Desk surface="grid">
      <Prop src="note500.jpg" x={-120} y={170} w={560} h={235} rot={-24} />
      <Prop src="note500.jpg" x={640} y={1230} w={520} h={218} rot={12} />
      <Tablet x={250} y={430} w={580} h={640} rot={-2}><Footage src="rbi.jpg" pos="45% 50%" /></Tablet>
      <Words words={['4', 'DECEMBER']} at={[at('L01'), at('L01') + 4]} tone="white" size={120} y={1090} />
      <Words words={['EMI', '↑?']} at={[word('L01', 'emi', -2), word('L01', 'emi', 4)]} tone="red" size={150} y={250} />
    </Desk>
  );
};

const L02: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="wood">
      <Newspaper headline="6.09%" kicker="October · mehngai" at={0} />
      <Loop cx={420} cy={790} rx={330} ry={110} at={word('L02', '6.09', 6)} />
    </Desk>
  );
};

const L03: React.FC = () => {
  const frame = useCurrentFrame();
  const {at, word} = useCues();
  const lineY = 520 + 620 - (6 / 7) * 620;
  return (
    <Desk surface="studio">
      <BarChart max={7} bars={[{label: 'MEHNGAI\nOCT 2026', value: 6.09, at: at('L03'), tone: 'red', text: '6.09%'}]} />
      <div style={{position: 'absolute', left: 80, right: 80, top: lineY, borderTop: `8px dashed ${D.ink}`, opacity: frame >= word('L03', '6%', -2) ? 1 : 0}} />
      <div style={{position: 'absolute', left: 70, top: lineY - 56, fontFamily: D.caption, fontWeight: 800, fontSize: 34, opacity: frame >= word('L03', '6%', -2) ? 1 : 0}}>RBI KI SEEMA · 6%</div>
      <Words words={['LINE', 'PAAR!']} at={[word('L03', 'paar', -4), word('L03', 'paar', 0)]} tone="red" size={130} y={260} />
    </Desk>
  );
};

const L04: React.FC = () => {
  const {at, word} = useCues();
  return (
    <Desk surface="felt">
      <Prop src="dollar.jpg" x={560} y={180} w={600} h={250} rot={16} />
      <Card x={150} y={560} w={780} h={420} rot={-3}><CardText lines={['REPO', 'RATE']} at={word('L04', 'repo', -6)} size={150} /></Card>
      <Words words={['HATHIYAAR']} at={[word('L04', 'hathiyaar', -2)]} tone="yellow" size={130} y={1080} />
    </Desk>
  );
};

const L05: React.FC = () => {
  const {at, word} = useCues();
  return (
    <Desk surface="dark">
      <Footage src="rbi.jpg" pos="40% 50%" />
      <Words words={['5.50%']} at={[word('L05', '5.50', -4)]} tone="white" size={280} y={600} depth={14} />
      <Words words={['7', 'OCT', 'KO', 'BADHA']} at={[word('L05', '7', -2), word('L05', '7', 2), word('L05', '7', 6), word('L05', 'badhaya', -2)]} tone="yellow" size={90} y={930} />
    </Desk>
  );
};

const L06: React.FC = () => {
  const {at, word} = useCues();
  return (
    <Desk surface="studio">
      <Dots total={61} cols={9} y={560} size={62} groups={[{n: 56, color: D.red, at: word('L06', '56', -4)}, {n: 5, color: '#9B9B96', at: word('L06', '56', 10)}]} />
      <Words words={['56', '/', '61']} at={[word('L06', '56', -4), word('L06', '56', -2), word('L06', '56', 0)]} tone="ink" size={120} y={300} depth={4} />
      <Words words={['5.75%?']} at={[word('L06', '5.75', -4)]} tone="red" size={170} y={1160} />
    </Desk>
  );
};

const L07: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="mat">
      <Card x={180} y={560} w={720} h={420} rot={3}><CardText lines={['0.50%', 'BHI?']} at={word('L07', '0.50', -6)} size={160} /></Card>
      <Loop cx={500} cy={700} rx={290} ry={110} at={word('L07', 'hike', -2)} />
    </Desk>
  );
};

const L08: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="dark">
      <Footage src="flats.jpg" pos="50% 40%" />
      <Words words={['LOAN', '↑']} at={[word('L08', 'mehenge', -6), word('L08', 'mehenge', -2)]} tone="white" size={170} y={560} />
      <Words words={['EMI', '↑']} at={[word('L08', 'emi', -4), word('L08', 'emi', 0)]} tone="red" size={210} y={790} />
    </Desk>
  );
};

const L09: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="wood">
      <Prop src="note500.jpg" x={600} y={200} w={540} h={226} rot={18} />
      <Receipt x={200} y={460} title="HOME LOAN · EXAMPLE" rows={[['Loan', '₹50,00,000', word('L09', '50', -4)], ['Tenure', '20 saal', word('L09', 'saal', -4)], ['Rate', '8.25% → 8.5%', word('L09', '8.25', -4)]]} />
    </Desk>
  );
};

const L10: React.FC = () => {
  const {at, word} = useCues();
  return (
    <Desk surface="grid">
      <GoldCoin x={90} y={330} d={190} at={at('L10')} />
      <GoldCoin x={800} y={1150} d={170} at={at('L10') + 4} />
      <Words words={['+₹790']} at={[word('L10', '790', -4)]} tone="red" size={260} y={640} depth={14} />
      <Words words={['HAR', 'MAHINE']} at={[word('L10', 'har', -2), word('L10', 'mahine', -2)]} tone="white" size={120} y={950} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1110, textAlign: 'center', fontFamily: D.caption, fontWeight: 700, fontSize: 30, color: '#444'}}>₹42,603 → ₹43,391</div>
    </Desk>
  );
};

const L11: React.FC = () => {
  const {at, word} = useCues();
  return (
    <Desk surface="mat">
      <Card x={90} y={470} w={430} h={360} rot={-3} at={at('L11')}><CardText lines={['EMI', 'WAHI']} at={at('L11') + 2} size={96} /></Card>
      <Card x={560} y={500} w={430} h={360} rot={3} at={word('L11', 'par', -6)}><CardText lines={['LOAN', 'LAMBA']} at={word('L11', 'par', -4)} size={82} color={D.redDeep} /></Card>
      <Loop cx={775} cy={760} rx={190} ry={80} at={word('L11', 'lamba', 4)} />
    </Desk>
  );
};

const L12: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="felt">
      <Prop src="note500.jpg" x={-60} y={300} w={540} h={226} rot={-12} />
      <Prop src="note500.jpg" x={560} y={1150} w={520} h={218} rot={10} />
      <Words words={['FD', 'RATES↑']} at={[word('L12', 'fd', -4), word('L12', 'rates', -4)]} tone="green" size={160} y={620} />
      <Words words={['ACHHI', 'KHABAR']} at={[word('L12', 'achhi', -2), word('L12', 'khabar', -2)]} tone="white" size={100} y={900} />
    </Desk>
  );
};

const L13: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="dark">
      <Words words={['BUDGET']} at={[word('L13', 'budget', -4)]} tone="yellow" size={200} y={620} />
      <Words words={['TAIYAAR', 'HAI?']} at={[word('L13', 'taiyaar', -2), word('L13', 'hai', -2)]} tone="white" size={120} y={850} />
    </Desk>
  );
};

const Out: React.FC = () => <SignOff shareLine="L14" logoLine="L15" friend="Home loan wala dost" />;

export const rbiDec: DeskDef = {
  id: 'rbi-december-emi',
  timeline: timeline as Timeline,
  sets: {L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11, L12, L13, L14: Out},
};
