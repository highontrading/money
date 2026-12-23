import React from 'react';
import {Composition, registerRoot, Still} from 'remotion';
import {Cover, CoverProps} from './Cover';
import {Episode, EpisodeDef} from './Episode';
import {ep01} from './episodes/ep01';
import {bonds} from './episodes/bonds';
import {inflation} from './episodes/inflation';
import {sip} from './episodes/sip';
import {price} from './episodes/price';
import {repo} from './episodes/repo';
import {jioMoney} from './episodes/jioMoney';
import {jioListing} from './episodes/jioListing';
import {silver} from './episodes/silver';
import {gold} from './episodes/gold';
import {crude} from './episodes/crude';
import {muhurat} from './episodes/muhurat';
import {rupee} from './episodes/rupee';
import {fd} from './episodes/fd';
import {fiiDii} from './episodes/fiiDii';
import {noCostEmi} from './episodes/noCostEmi';
import {giftTax} from './episodes/giftTax';
import {jioKal} from './episodes/jioKal';
import {jioResult} from './episodes/jioResult';
import {diwaliBonus} from './episodes/diwaliBonus';
import {festiveLoans} from './episodes/festiveLoans';
import {diwaliGames} from './episodes/diwaliGames';
import {binanceHack} from './episodes/binanceHack';
import {DeskStyleTest} from './desk/styleTest';
import {DeskDef, DeskEpisode} from './desk/DeskEpisode';
import {DeskCover, DeskCoverProps} from './desk/cover';
import {rbiDec} from './episodes/rbiDec';
import {bestNovember} from './episodes/bestNovember';
import {upiFee} from './episodes/upiFee';
import {phonepeIpo} from './episodes/phonepeIpo';
import {goldCools} from './episodes/goldCools';
import {FlowDef, FlowEpisode} from './flow/FlowEpisode';
import {FlowCover, FlowCoverProps} from './flow/cover';
import {repo6} from './episodes/repo6';
import {goldLoanMarginCall} from './episodes/goldLoanMarginCall';
import {upiFraudCompensation} from './episodes/upiFraudCompensation';
import {smeIpoOneLakh} from './episodes/smeIpoOneLakh';
import {FPS, H, W} from './theme';
import {LongEpisode} from './longform/LongEpisode';
import {LH, LW} from './longform/frame';
import {ipoJourney} from './longform/ipo';
import {ThumbA, ThumbB} from './longform/ipo/thumbs';

const EPISODES: {def: EpisodeDef; cover: CoverProps}[] = [
  {def: ep01, cover: {big: 'GMP', line1: 'GREY MARKET', line2: 'KA SACH', photo: 'bse.jpg', stamp: '₹1,364 ?'}},
  {def: inflation, cover: {big: 'INFLATION', bigSize: 230, line1: 'PAISA CHUPCHAAP', line2: 'KAISE GHATTA HAI', photo: 'veg.jpg', stamp: '5.54%'}},
  {def: bonds, cover: {big: 'BONDS', line1: 'RATE BADHE TOH', line2: 'BOND KYUN GIRE?', photo: 'rbi.jpg', stamp: '₹1,000 → ₹933'}},
  {def: sip, cover: {big: 'SIP vs LUMP', bigSize: 165, line1: 'KAUN JEET-TA', line2: 'HAI?', photo: 'crowd.jpg', photoPos: '50% 60%', stamp: '₹32,490 CR'}},
  {def: price, cover: {big: 'SHARE PRICE', bigSize: 160, line1: 'DECIDE KAUN', line2: 'KARTA HAI?', photo: 'bse.jpg', stamp: 'BID vs ASK'}},
  {def: repo, cover: {big: 'REPO → EMI', bigSize: 170, line1: 'RATE BADHA,', line2: 'EMI KA KYA?', photo: 'flats.jpg', stamp: '5.25% → 5.50%'}},
  {def: jioMoney, cover: {big: 'JIO IPO', bigSize: 250, line1: 'PAISA JAATA', line2: 'KAHAN HAI?', photo: 'jiosim.jpg', photoPos: '40% 50%', stamp: '₹30,213 CR'}},
  {def: jioListing, cover: {big: 'LISTING DAY', bigSize: 170, line1: 'JIO: 28 OCT KO', line2: 'KYA HOGA?', photo: 'tower.jpg', stamp: '₹1,364 ?'}},
  {def: silver, cover: {big: 'CHANDI ↓', bigSize: 230, line1: 'JUNG MEIN BHI', line2: 'KYUN GIRI?', photo: 'silverbangle.jpg', stamp: '−13%'}},
  {def: gold, cover: {big: 'DHANTERAS', bigSize: 200, line1: '₹1 LAKH KA GEHNA,', line2: '₹84,000 WAPAS?', photo: 'goldbangles.jpg', stamp: 'ETF vs GEHNA'}},
  {def: crude, cover: {big: 'TEL → EMI', bigSize: 210, line1: '$117 KA TEL,', line2: 'AAPKI JEB TAK', photo: 'tanker.jpg', stamp: '$117'}},
  {def: muhurat, cover: {big: 'MUHURAT', bigSize: 220, line1: 'DIWALI KA', line2: 'EK GHANTA', photo: 'diya.jpg', stamp: '8 NOV · 2:20 PM'}},
  {def: rupee, cover: {big: 'RUPEE ₹95', bigSize: 200, line1: 'DOLLAR MEHENGA YA', line2: 'RUPEE SASTA?', photo: 'dollar.jpg', stamp: '₹88 → ₹95'}},
  {def: fd, cover: {big: 'FD RATE?', bigSize: 220, line1: 'REPO BADHA,', line2: 'FD KAB BADHEGI?', photo: 'rbi.jpg', stamp: '5.50%'}},
  {def: fiiDii, cover: {big: 'FII vs DII', bigSize: 200, line1: 'VIDESHI BECH RAHE,', line2: 'KHAREED KAUN RAHA?', photo: 'nse.jpg', stamp: '₹3 LAKH CR'}},
  {def: noCostEmi, cover: {big: 'NO-COST EMI', bigSize: 165, line1: 'COST KAHAN', line2: 'CHHUPI HAI?', photo: 'phone.jpg', stamp: '18% GST'}},
  {def: giftTax, cover: {big: 'GIFT PE TAX?', bigSize: 165, line1: 'DIWALI GIFTS KA', line2: 'TAX RULE', photo: 'diyas.jpg', stamp: '₹50,000'}},
  {def: jioKal, cover: {big: 'JIO: KAL', bigSize: 230, line1: 'AAPKE ₹13,428', line2: 'KA KYA HOGA?', photo: 'tower.jpg', stamp: 'KAL 10:00 AM'}},
  {def: jioResult, cover: {big: 'JIO ₹1,358', bigSize: 200, line1: 'GMP SAHI THA?', line2: 'SIRF ₹8 KA FARK', photo: 'tower.jpg', stamp: '+21%'}},
  {def: diwaliBonus, cover: {big: 'DIWALI BONUS', bigSize: 165, line1: 'IS BAAR', line2: 'ALAG KARO', photo: 'diyas.jpg', stamp: '4 DABBE'}},
  {def: festiveLoans, cover: {big: 'ZERO FEE?', bigSize: 220, line1: 'DIWALI LOAN OFFER', line2: 'KA SACH', photo: 'showroom.jpg', stamp: '₹6,600'}},
  {def: diwaliGames, cover: {big: 'DIWALI DAAV', bigSize: 175, line1: 'JEET-TA', line2: 'KAUN HAI?', photo: 'diyas.jpg', stamp: '−₹5 / ROUND'}},
  {def: binanceHack, cover: {big: 'BINANCE HACK', bigSize: 165, line1: '₹60,000 CRORE,', line2: 'EK LAPTOP SE', photo: 'btclaptop.jpg', stamp: '$6.3 BN'}},
];

// Composition props are serialized to JSON, which would drop the scene
// components, so each episode gets its own wrapper component instead.
const COMPONENTS = Object.fromEntries(EPISODES.map(({def}) => [def.id, () => <Episode def={def} />]));

// Desk-style (v2) Reels.
const DESK: {def: DeskDef; cover: DeskCoverProps}[] = [
  {def: rbiDec, cover: {top: '4 DECEMBER', big: 'EMI ↑?', bottom: 'RBI KA FAISLA', photo: 'rbi.jpg', pos: '45% 50%'}},
  {def: bestNovember, cover: {top: 'BAZAAR', big: '+12%', bigTone: 'green', bottom: '21 SAAL KA BEST NOVEMBER', photo: 'bse.jpg', pos: '50% 35%', bigSize: 260}},
  {def: upiFee, cover: {top: 'UPI AB', big: 'FREE NAHI?', bottom: 'SACH KYA HAI', photo: 'chai_stall.jpg', surface: 'wood', bigSize: 190}},
  {def: phonepeIpo, cover: {top: 'UPI FREE HAI', big: 'PHONEPE', bigTone: 'yellow', bottom: 'KAMAATA KAISE?', photo: 'cardterminal.jpg', surface: 'felt', bigSize: 200}},
  {def: goldCools, cover: {top: 'SONA', big: '−₹17,000', bottom: 'DIWALI KE BAAD SASTA KYUN?', photo: 'goldbangles.jpg', surface: 'wood', bigSize: 200}},
];
const DESK_COMPONENTS = Object.fromEntries(DESK.map(({def}) => [def.id, () => <DeskEpisode def={def} />]));

// Flow-style (v3) Reels: the current house style.
export const FLOW: {def: FlowDef; cover: FlowCoverProps}[] = [
  {def: smeIpoOneLakh, cover: {kicker: 'Entry ab aadhi', title: 'SME IPO', hl: '₹1 LAKH', photo: 'bse.jpg', pos: '50% 35%'}},
  {def: upiFraudCompensation, cover: {kicker: 'Muavza, 1 January se', title: 'UPI FRAUD', hl: '₹25,000', photo: 'phone.jpg'}},
  {def: goldLoanMarginCall, cover: {kicker: 'Gold gira', title: 'MARGIN CALL', hl: '16.8%', photo: 'goldbangles.jpg'}},
  {def: repo6, cover: {kicker: 'Do mahine mein', title: 'REPO', hl: '6%', photo: 'rbi.jpg', pos: '45% 50%'}},
];
const FLOW_COMPONENTS = Object.fromEntries(FLOW.map(({def}) => [def.id, () => <FlowEpisode def={def} />]));

const IpoJourney = () => <LongEpisode def={ipoJourney} />;

const Root: React.FC = () => (
  <>
    {EPISODES.map(({def, cover}) => (
      <React.Fragment key={def.id}>
        <Composition id={def.id} component={COMPONENTS[def.id]} durationInFrames={def.timeline.duration} fps={FPS} width={W} height={H} />
        <Still id={def.id + '-cover'} component={Cover} defaultProps={cover} width={W} height={H} />
      </React.Fragment>
    ))}
    {FLOW.map(({def, cover}) => (
      <React.Fragment key={def.id}>
        <Composition id={def.id} component={FLOW_COMPONENTS[def.id]} durationInFrames={def.timeline.duration} fps={FPS} width={W} height={H} />
        <Still id={def.id + '-cover'} component={FlowCover} defaultProps={cover} width={W} height={H} />
      </React.Fragment>
    ))}
    {DESK.map(({def, cover}) => (
      <React.Fragment key={def.id}>
        <Composition id={def.id} component={DESK_COMPONENTS[def.id]} durationInFrames={def.timeline.duration} fps={FPS} width={W} height={H} />
        <Still id={def.id + '-cover'} component={DeskCover} defaultProps={cover} width={W} height={H} />
      </React.Fragment>
    ))}
    {/* Desk style (v2) sample */}
    <Composition id="desk-style-test" component={DeskStyleTest} durationInFrames={360} fps={FPS} width={W} height={H} />
    {/* YouTube long-form, 16:9 */}
    <Composition id={ipoJourney.id} component={IpoJourney} durationInFrames={ipoJourney.timeline.duration} fps={FPS} width={LW} height={LH} />
    <Still id="ipo-journey-thumb-a" component={ThumbA} width={1280} height={720} />
    <Still id="ipo-journey-thumb-b" component={ThumbB} width={1280} height={720} />
  </>
);

registerRoot(Root);
