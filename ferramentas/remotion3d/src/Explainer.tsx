import React from 'react';
import {AbsoluteFill, Audio, Sequence, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import TRACKS from '../public/180/tracks.json';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {directCamera, applyPose, Shot} from './camera';
import {SETS} from './sets';
import {Lights} from './lib';
import {sstep, clamp} from './util';

export type Sc = {start: number; end: number; line: string; chip: [string, string] | null; words: [string, number, number][]};
export type Props = {id: string; total: number; hook: string; scenes: Sc[]};
export type Real = {src: string; kind: 'tip' | 'magnet' | 'decl' | 'plain'; track?: string};
export type SceneDef = {real?: Real; set: (t: number, d: number) => React.ReactNode; cam: (d: number) => Shot; bg: [string, string]; fog?: number; amb?: number; key?: string};

const Rig: React.FC<{shot: Shot; t: number}> = ({shot, t}) => {
  const {camera, size} = useThree();
  const p = directCamera([shot], Math.min(t, shot.t1 - 1e-3));
  React.useLayoutEffect(() => applyPose(camera, p, size.width / size.height));
  return null;
};


const CX = 360, CY = 620;
const RealOver: React.FC<{real: Real; f: number}> = ({real, f}) => {
  if (real.kind === 'plain' || !real.track) return null;
  const arr = (TRACKS as any)[real.track] as ([number, number, number] | null)[];
  let p: [number, number, number] | null = null;
  for (let k = Math.min(f, arr.length - 1); k >= 0 && !p; k--) p = arr[k];
  if (!p) return null;
  const vx = p[0] - CX, vy = p[1] - CY, ang = Math.atan2(vx, -vy); const pulse = 1 + 0.12 * Math.sin(f * 0.5);
  const font = '900 34px Impact, "Arial Black", sans-serif';
  const lab = (x: number, y: number, txt: string, c: string) => <g><rect x={x - 6} y={y - 36} width={txt.length * 19 + 12} height={46} rx={10} fill="rgba(0,0,0,.72)" stroke={c} strokeWidth={3} /><text x={x} y={y} fill="#fff" style={{font}}>{txt}</text></g>;
  return <svg width={720} height={1280} style={{position: 'absolute', left: 0, top: 0}}>
    {real.kind === 'tip' && <g>
      <circle cx={p[0]} cy={p[1]} r={46 * pulse} fill="rgba(255,60,60,.25)" stroke="#ff3b3b" strokeWidth={6} />
      <circle cx={p[0]} cy={p[1]} r={14} fill="#ff3b3b" />
      <line x1={p[0]} y1={p[1] + 46} x2={p[0]} y2={p[1] + 120} stroke="#ff3b3b" strokeWidth={5} />
      {lab(Math.min(400, Math.max(20, p[0] - 130)), p[1] + 160, 'PONTA VERMELHA', '#ff3b3b')}</g>}
    {real.kind === 'magnet' && <g strokeLinecap="round">
      <line x1={CX} y1={CY} x2={CX + vx * 1.9} y2={CY + vy * 1.9} stroke="rgba(255,50,50,.65)" strokeWidth={46} />
      <line x1={CX} y1={CY} x2={CX - vx * 1.9} y2={CY - vy * 1.9} stroke="rgba(60,140,255,.65)" strokeWidth={46} />
      <text x={CX + vx * 2.4 - 12} y={CY + vy * 2.4 + 12} fill="#fff" stroke="#000" strokeWidth={4} paintOrder="stroke" style={{font: '900 44px Impact'}}>N</text>
      <text x={CX - vx * 2.4 - 12} y={CY - vy * 2.4 + 12} fill="#fff" stroke="#000" strokeWidth={4} paintOrder="stroke" style={{font: '900 44px Impact'}}>S</text>
      {lab(110, 1010, 'ÍMÃ DENTRO DA AGULHA', '#3b8bff')}</g>}
    {real.kind === 'decl' && (() => { const R = 190; const ex = CX + R * Math.sin(ang), ey = CY - R * Math.cos(ang); const big = Math.abs(ang) > Math.PI ? 1 : 0; const sw = ang >= 0 ? 1 : 0;
      return <g strokeLinecap="round"><line x1={CX} y1={CY} x2={CX} y2={CY - 330} stroke="#fff" strokeWidth={8} />
      <line x1={CX} y1={CY} x2={CX + 330 * Math.sin(ang)} y2={CY - 330 * Math.cos(ang)} stroke="#ff3b3b" strokeWidth={8} />
      <path d={`M ${CX} ${CY - R} A ${R} ${R} 0 ${big} ${sw} ${ex} ${ey}`} fill="none" stroke="#ffe14d" strokeWidth={9} />
      {lab(380, 330, 'NORTE DO MAPA', '#fff')}{lab(60, 1012, 'LINHA VERMELHA: NORTE DA AGULHA', '#ff3b3b')}
      <text x={CX + 24} y={CY - R - 20} fill="#ffe14d" stroke="#000" strokeWidth={5} paintOrder="stroke" style={{font: '900 50px Impact'}}>{Math.round(Math.abs(ang) * 180 / Math.PI)}°</text></g>; })()}
  </svg>;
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
    {def.real ? <><Sequence from={Math.round(sc.start * fps)} durationInFrames={Math.ceil(d * fps) + 2}><OffthreadVideo src={staticFile(`${id}/clips/${def.real.src}`)} muted style={{width: 720, height: 1280}} /></Sequence><RealOver real={def.real} f={Math.floor(t * fps)} /></> : null}
    {!def.real && <ThreeCanvas width={720} height={1280} camera={{fov: 40, position: [0, 3, 10]}} gl={{antialias: true}}>
      <Lights amb={def.amb ?? 0.7} key1={def.key} />
      {def.fog ? <fog attach="fog" args={[def.bg[1], def.fog * 0.6, def.fog * 2.2]} /> : null}
      <Rig shot={shot} t={t} />
      {def.set(t, d)}
    </ThreeCanvas>}
    {i === 0 && <div style={{position: 'absolute', top: 120, left: 0, right: 0, textAlign: 'center', opacity: hookA, transform: `scale(${0.85 + 0.15 * sstep(0, 0.35, T)})`,
      font: '900 70px/1.05 Impact, "Arial Black", sans-serif', color: '#fff', textShadow: '0 4px 0 #000, 0 0 18px rgba(0,0,0,.7)', whiteSpace: 'pre-line', WebkitTextStroke: '3px #000', paintOrder: 'stroke fill'}}>{hook}</div>}
    {sc.chip && <div style={{position: 'absolute', top: i === 0 ? 560 : 150, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: chipA, transform: `scale(${0.8 + 0.2 * chipA})`}}>
      <div style={{background: sc.chip[1], color: '#fff', font: '800 44px "Arial Black", sans-serif', padding: '12px 28px', borderRadius: 18, border: '4px solid #fff', boxShadow: '0 6px 0 rgba(0,0,0,.4)'}}>{sc.chip[0]}</div></div>}
    <div style={{position: 'absolute', bottom: 190, left: 20, right: 20, textAlign: 'center', font: '900 62px/1.1 Impact, "Arial Black", sans-serif', textShadow: '0 3px 0 #000', WebkitTextStroke: '3px #000', paintOrder: 'stroke fill'}}>
      {grp.map((w, k) => <span key={k} style={{color: g0 + k === wi ? '#ffe14d' : '#fff', marginRight: 14}}>{w[0]}</span>)}
    </div>
  </AbsoluteFill>;
};
