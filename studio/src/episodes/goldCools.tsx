import React from 'react';
import {DeskDef} from '../desk/DeskEpisode';
import {Card, CardText, D, Desk, Footage, GoldCoin, Loop, Prop, Receipt, SignOff, Words} from '../desk/props';
import {Timeline, useCues} from '../lib/timeline';
import timeline from '../data/gold-cools.json';

const L01: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="wood">
      <Prop src="goldbangles.jpg" x={180} y={420} w={720} h={520} rot={-3} />
      <Prop src="diyas.jpg" x={600} y={1080} w={460} h={300} rot={8} at={4} />
      <Words words={['DHANTERAS', 'PE', 'SONA?']} at={[word('L01', 'dhanteras', -4), word('L01', 'sona', -4), word('L01', 'sona', 0)]} tone="yellow" size={120} y={230} />
    </Desk>
  );
};

const L02: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="wood">
      <GoldCoin x={760} y={260} d={200} at={0} />
      <Receipt x={170} y={430} w={720} title="24 CARAT · 10 GRAM" rows={[['Oct end', '~₹1,45,000', word('L02', '1.45', -4)], ['Aaj', '~₹1,28,000', word('L02', '1.28', -4)]]} />
      <Words words={['−₹17,000']} at={[word('L02', '1.28', 10)]} tone="red" size={170} y={1070} />
    </Desk>
  );
};

const L03: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="dark">
      <Footage src="silverbangle.jpg" pos="50% 50%" />
      <Words words={['CHANDI']} at={[word('L03', 'chandi', -4)]} tone="white" size={140} y={500} />
      <Words words={['₹2L', '→', '₹1.6L']} at={[word('L03', '2', -4), word('L03', '1.6', -6), word('L03', '1.6', -2)]} tone="red" size={150} y={700} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 880, textAlign: 'center', fontFamily: D.caption, fontWeight: 800, fontSize: 36, color: '#fff', textShadow: '0 2px 6px rgba(0,0,0,0.6)'}}>PER KG · LAGBHAG</div>
    </Desk>
  );
};

const L04: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="dark">
      <Words words={['TEEN', 'KAARAN']} at={[word('L04', 'teen', -4), word('L04', 'kaaran', -2)]} tone="yellow" size={180} y={680} />
    </Desk>
  );
};

const L05: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="grid">
      <Prop src="dollar.jpg" x={200} y={420} w={680} h={285} rot={-6} />
      <Words words={['01', 'DOLLAR', '↑']} at={[word('L05', 'dollar', -6), word('L05', 'dollar', -4), word('L05', 'mazboot', -2)]} tone="green" size={130} y={800} />
      <Words words={['SONA', '↓']} at={[word('L05', 'dabaav', -6), word('L05', 'dabaav', -2)]} tone="red" size={150} y={1000} />
    </Desk>
  );
};

const L06: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="studio">
      <Words words={['02', 'US', 'RATE', '↑']} at={[word('L06', 'america', -6), word('L06', 'america', -4), word('L06', 'rate', -4), word('L06', 'hike', -2)]} tone="ink" size={130} y={420} depth={4} />
      <Card x={200} y={680} w={680} h={360} rot={-2} at={word('L06', 'bina', -6)}><CardText lines={['SONA =', 'BINA BYAAJ']} at={word('L06', 'bina', -4)} size={80} /></Card>
      <Loop cx={500} cy={830} rx={270} ry={70} at={word('L06', 'aakarshak', -6)} />
    </Desk>
  );
};

const L07: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="felt">
      <Prop src="note500.jpg" x={-60} y={300} w={560} h={235} rot={-14} />
      <Prop src="dollar.jpg" x={540} y={1120} w={560} h={235} rot={10} />
      <Words words={['03']} at={[word('L07', 'rupee', -6)]} tone="white" size={90} y={500} />
      <Words words={['₹95', '→', '₹92']} at={[word('L07', '95', -4), word('L07', '95', 2), word('L07', '92', -2)]} tone="white" size={150} y={640} />
      <Words words={['SONA', 'AUR', 'SASTA']} at={[word('L07', 'sona', -4), word('L07', 'aur', -2), word('L07', 'sasta', -2)]} tone="yellow" size={110} y={880} />
    </Desk>
  );
};

const L08: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="dark">
      <Words words={['KYA', 'KAREIN?']} at={[word('L08', 'kya', -4), word('L08', 'karein', -2)]} tone="white" size={180} y={680} />
    </Desk>
  );
};

const L09: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="dark">
      <Footage src="goldbangles.jpg" pos="50% 50%" />
      <Words words={['GEHNA', '≠', 'TRADE']} at={[word('L09', 'gehna', -4), word('L09', 'trade', -6), word('L09', 'trade', -2)]} tone="yellow" size={150} y={680} />
    </Desk>
  );
};

const L10: React.FC = () => {
  const {at, word} = useCues();
  return (
    <Desk surface="mat">
      {[0, 1, 2, 3].map((i) => <GoldCoin key={i} x={130 + i * 220} y={560 - i * 40} d={190} at={at('L10') + 6 + i * 6} />)}
      <Words words={['THODA', '-THODA']} at={[word('L10', 'thoda', -4), word('L10', 'thoda', 2)]} tone="green" size={150} y={900} />
      <Words words={['EK', 'SAATH', 'NAHI']} at={[word('L10', 'ek', -2), word('L10', 'saath', -2), word('L10', 'nahi', -2)]} tone="white" size={90} y={300} />
    </Desk>
  );
};

const L11: React.FC = () => {
  const {word} = useCues();
  return (
    <Desk surface="felt">
      <Card x={150} y={520} w={780} h={420} rot={-2}><CardText lines={['CHHOTA', 'HISSA']} at={word('L11', 'chhota', -6)} size={140} /></Card>
      <Loop cx={420} cy={690} rx={260} ry={95} at={word('L11', 'hissa', 2)} />
      <Words words={['UPAR', 'BHI', 'TEZ,', 'NEECHE', 'BHI']} at={[word('L11', 'upar', -2), word('L11', 'bhi', -2), word('L11', 'tez', -2), word('L11', 'neeche', -2), word('L11', 'neeche', 4)]} tone="white" size={70} y={1060} />
    </Desk>
  );
};

const Out: React.FC = () => <SignOff shareLine="L12" logoLine="L13" friend="Dost jisne Dhanteras pe sona liya" />;

export const goldCools: DeskDef = {
  id: 'gold-cools-after-diwali',
  timeline: timeline as Timeline,
  sets: {L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11, L12: Out},
};
