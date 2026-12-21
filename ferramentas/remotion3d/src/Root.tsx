import React from 'react';
import {Composition} from 'remotion';
import {Explainer, Props} from './Explainer';
export const FPS = 24;
export const Root: React.FC = () => (
  <Composition id="Video" component={Explainer as any} width={720} height={1280} fps={FPS} durationInFrames={FPS * 40}
    defaultProps={{id: '152', total: 40, scenes: [], hook: ''} as Props}
    calculateMetadata={({props}) => ({durationInFrames: Math.ceil((props as Props).total * FPS)})} />
);
