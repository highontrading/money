import React from 'react';
import {AbsoluteFill} from 'remotion';
import {loadFonts} from '../../lib/fonts';
import {Desk} from '../../v2/layers';

loadFonts();

export const Cover: React.FC = () => (
  <AbsoluteFill>
    <Desk surface="oak" />
  </AbsoluteFill>
);
