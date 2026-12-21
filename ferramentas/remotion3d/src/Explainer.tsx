import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {directCamera, applyPose, Shot} from './camera';
import {SETS} from './sets';
import {Lights} from './lib';
import {sstep, clamp} from './util';

export type Sc = {start: number; end: number; line: string; chip: [string, string] | null; words: [string, number, number][]};
export type Props = {id: string; total: number; hook: string; scenes: Sc[]};
export type SceneDef = {set: (t: number, d: number) => React.ReactNode; cam: (d: number) => Shot; bg: [string, string]; fog?: number; amb?: number; key?: string};

const Rig: React.FC<{shot: Shot; t: number}> = ({shot, t}) => {
  const {camera, size} = useThree();
  const p = directCamera([shot], Math.min(t, shot.t1 - 1e-3));
  React.useLayoutEffect(() => applyPose(camera, p, size.width / size.height));
  return null;
};

export const Explainer: React.FC<Props> = ({id, scenes, hook}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const T = frame / fps;
  let i = scenes.findIndex(s => T >= s.start && T < s.end); if (i < 0) i = scenes.length - 1;
  const sc = scenes[i]; const def = SETS[id][i];
  const d = sc.end - sc.start; const t = T - sc.start; const shot = def.cam(d);
  const words = sc.words; let wi = words.findIndex(w => T < w[2]); if (wi < 0) wi = words.length - 1;
  const g0 = Math.floor(wi / 3) * 3; const grp = words.slice(g0, g0 + 3);
  const hookA = i === 0 ? sstep(0, 0.35, T) * (1 - sstep(3.2, 3.8, T)) : 0;
  const chipA = sc.chip ? sstep(0.5, 0.8, t) : 0;
  return <AbsoluteFill style={{background: `linear-gradient(${def.bg[0]}, ${def.bg[1]})`}}>
    <Audio src={staticFile(`${id}/mix.wav`)} />
    <ThreeCanvas width={720} height={1280} camera={{fov: 40, position: [0, 3, 10]}} gl={{antialias: true}}>
      <Lights amb={def.amb ?? 0.7} key1={def.key} />
      {def.fog ? <fog attach="fog" args={[def.bg[1], def.fog * 0.6, def.fog * 2.2]} /> : null}
      <Rig shot={shot} t={t} />
      {def.set(t, d)}
    </ThreeCanvas>
    {i === 0 && <div style={{position: 'absolute', top: 120, left: 0, right: 0, textAlign: 'center', opacity: hookA, transform: `scale(${0.85 + 0.15 * sstep(0, 0.35, T)})`,
      font: '900 70px/1.05 Impact, "Arial Black", sans-serif', color: '#fff', textShadow: '0 4px 0 #000, 0 0 18px rgba(0,0,0,.7)', whiteSpace: 'pre-line', WebkitTextStroke: '3px #000', paintOrder: 'stroke fill'}}>{hook}</div>}
    {sc.chip && <div style={{position: 'absolute', top: i === 0 ? 560 : 150, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: chipA, transform: `scale(${0.8 + 0.2 * chipA})`}}>
      <div style={{background: sc.chip[1], color: '#fff', font: '800 44px "Arial Black", sans-serif', padding: '12px 28px', borderRadius: 18, border: '4px solid #fff', boxShadow: '0 6px 0 rgba(0,0,0,.4)'}}>{sc.chip[0]}</div></div>}
    <div style={{position: 'absolute', bottom: 190, left: 20, right: 20, textAlign: 'center', font: '900 62px/1.1 Impact, "Arial Black", sans-serif', textShadow: '0 3px 0 #000', WebkitTextStroke: '3px #000', paintOrder: 'stroke fill'}}>
      {grp.map((w, k) => <span key={k} style={{color: g0 + k === wi ? '#ffe14d' : '#fff', marginRight: 14}}>{w[0]}</span>)}
    </div>
  </AbsoluteFill>;
};
