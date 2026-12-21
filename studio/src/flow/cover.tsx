import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {loadFonts} from '../lib/fonts';
import {FL, Stage} from './kit';

loadFonts();

// Flow-style Reel cover: B&W photo, serif kicker, heavy title with a saffron bar.
export type FlowCoverProps = {kicker: string; title: string; hl: string; photo: string; pos?: string};

export const FlowCover: React.FC<FlowCoverProps> = ({kicker, title, hl, photo, pos = '50% 50%'}) => (
  <AbsoluteFill>
    <Stage>
      <Img src={staticFile('img/' + photo)} style={{position: 'absolute', left: 140, top: 760, width: 800, height: 600, objectFit: 'cover', objectPosition: pos, borderRadius: 24, filter: 'grayscale(1) contrast(1.12) drop-shadow(0 30px 34px rgba(0,0,0,0.3))'}} />
      <div style={{position: 'absolute', left: 70, right: 70, top: 300, textAlign: 'center', fontFamily: FL.serif, fontSize: 110, color: FL.ink}}>{kicker}</div>
      <div style={{position: 'absolute', left: 50, right: 50, top: 430, textAlign: 'center', fontFamily: FL.sans, fontWeight: 900, fontSize: 150, lineHeight: 1, letterSpacing: -5, color: FL.ink}}>
        {title}{' '}
        <span style={{position: 'relative', isolation: 'isolate', display: 'inline-block'}}>
          <span style={{position: 'absolute', left: -10, right: -10, top: '52%', bottom: '2%', background: FL.saffron, zIndex: -1, borderRadius: 6}} />
          {hl}
        </span>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center', fontFamily: FL.body, fontWeight: 800, fontSize: 28, letterSpacing: 8, color: FL.inkSoft}}>MONEY THEORY</div>
    </Stage>
  </AbsoluteFill>
);
