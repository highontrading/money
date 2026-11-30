import React from 'react';
import {AbsoluteFill} from 'remotion';
import {loadFonts} from '../lib/fonts';
import {D, Desk, Footage, Lens, Prop, Surface, Tablet, Tone, Type3D} from './kit';

loadFonts();

// Desk-style Reel cover: a photo on a tablet on the desk, two lines of 3D type.
export type DeskCoverProps = {top: string; big: string; bigTone?: Tone; bottom?: string; photo: string; pos?: string; surface?: Surface; bigSize?: number};

export const DeskCover: React.FC<DeskCoverProps> = ({top, big, bigTone = 'red', bottom, photo, pos, surface = 'grid', bigSize = 220}) => (
  <AbsoluteFill>
    <Desk surface={surface}>
      <Prop src="note500.jpg" x={-120} y={1380} w={600} h={252} rot={-14} />
      <Prop src="dollar.jpg" x={640} y={1440} w={560} h={235} rot={12} />
      <Tablet x={170} y={760} w={740} h={600} rot={-2}><Footage src={photo} pos={pos} zoom={0} /></Tablet>
      <Type3D words={top.split(' ')} at={[-1]} tone="white" size={110} y={280} />
      <Type3D words={big.split(' ')} at={[-1]} tone={bigTone} size={bigSize} y={430} depth={14} />
      {bottom ? <Type3D words={bottom.split(' ')} at={[-1]} tone="yellow" size={90} y={1440} /> : null}
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', fontFamily: D.caption, fontWeight: 800, fontSize: 30, letterSpacing: 6, color: '#333'}}>MONEY THEORY</div>
    </Desk>
    <Lens />
  </AbsoluteFill>
);
