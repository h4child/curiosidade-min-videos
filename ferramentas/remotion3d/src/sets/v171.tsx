import React from 'react';
import * as C from './common';
const {B, V, Box, Sph, Cyl, Cone, Tor, Cap, Plane, G, Swarm, Floor, Glow, Arrow, Water, Finger, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, whipPan, still, mixc, clamp, lerp, sstep, rng} = C;
type SceneDef = C.SceneDef;
const Iron: React.FC<{p?: [number, number, number]; hot?: number; r?: [number, number, number]; s?: number}> = ({p, hot = 0, r, s = 1}) => <G p={p} r={r} s={s}>
  <Box p={[0, 0, 0]} s={[3.8, 0.25, 2]} c={mixc('#aab2c0', '#ff7a3a', hot)} e={mixc('#000000', '#ff3a00', hot)} ei={hot} />
  <Box p={[-0.2, 0.75, 0]} s={[2.8, 1.1, 1.6]} c="#3a78c8" ro={0.4} /><Box p={[0.3, 1.5, 0]} s={[1.6, 0.3, 0.5]} c="#2a2d36" /></G>;
const Fabric: React.FC<{wr: number; y?: number}> = ({wr, y = -0.2}) => <G p={[0, y, 0]}>
  {Array.from({length: 14}).map((_, i) => <Box key={i} p={[-2.9 + i * 0.45, 0, Math.sin(i * 2.3) * 0.3 * wr]} r={[0, 0, Math.sin(i * 1.7) * 0.4 * wr]} s={[0.4, 0.1, 4.6]} c={mixc('#c8d8f0', '#8aa8d8', wr * 0.3)} />)}</G>;
const Fibre: React.FC<{p: [number, number, number]; kink: number; flex?: number}> = ({p, kink, flex = 0}) => <G p={p}>
  {Array.from({length: 10}).map((_, i) => <Sph key={i} p={[(i - 5) * 0.34, Math.sin(i * 1.4) * 0.5 * kink, 0]} s={0.17} c={mixc('#6aa0ff', '#ff9a4a', flex)} />)}</G>;
const BG: [string, string] = ['#2a3a6a', '#0a0f22'];
const sc: SceneDef[] = [
 {bg: BG, cam: d => dolly(B(d, 0.3), V(5, 4, 9), V(2, 2.2, 5.5), V(0, 0.2, 0), 42), set: (t, d) => { const x = lerp(-2, 2, (Math.sin(t * 1.6) + 1) / 2); return <><Floor y={-0.5} c="#141a30" /><Box p={[0, -0.4, 0]} s={[8, 0.3, 4.5]} c="#c8a070" /><Fabric wr={1 - sstep(0, d, t)} /><Iron p={[x, 0.2, 0]} hot={0.5} /></>; }},
 {bg: ['#5a2a2a', '#180808'], cam: d => orbit(B(d, 0.2, 3), V(0, 0, 0), 9, 6, 0.3, 2.4, 1, 2, 38), set: (t, d) => <><Floor y={-3} c="#240c0c" />
   {[-1.2, 0, 1.2].map((y, i) => <Fibre key={i} p={[0, y * 1.2, i * 0.3]} kink={1} />)}</>},
 {bg: ['#6a2a1a', '#1c0a05'], cam: d => truck(B(d, 0.25, 4), V(-7, 1, 8), V(7, 1, 8), V(0, 0, 0), 38), set: (t, d) => { const h = sstep(0.3, d - 0.4, t); return <><Floor y={-3} c="#2a1008" />
   <Box p={[0, -2, 0]} s={[8, 0.3, 2]} c={mixc('#aab2c0', '#ff7a3a', h)} e={mixc('#000000', '#ff3a00', h)} ei={h * 1.2} />
   {[-1.2, 0, 1.2].map((y, i) => <Fibre key={i} p={[0, y * 0.9, i * 0.3]} kink={1 - 0.5 * h} flex={h} />)}</>; }},
 {bg: BG, cam: d => crane(B(d, 0.3, 5), V(5, -1, 8), V(-3, 5, 8), V(0, 0, 0), V(0, 0.4, 0), 40), set: (t, d) => { const u = sstep(0.4, d - 0.5, t); return <><Floor y={-3} c="#141a30" />
   {[-1.2, 0, 1.2].map((y, i) => <Fibre key={i} p={[0, y * 0.9, i * 0.3]} kink={1 - u} flex={1 - u * 0.5} />)}<Box p={[0, 2.4 - u * 1.6, 0]} s={[5, 0.9, 1.5]} c="#3a78c8" /></>; }},
 {bg: ['#1a3a6a', '#08101e'], cam: d => tilt(B(d, 0.3, 6), V(5, 1, 8), V(0, -2, 0), V(0, 2, 0), 40), set: (t, d) => { const c = sstep(0.2, d - 0.4, t); return <><Floor y={-3} c="#0a1226" />
   {[-1.2, 0, 1.2].map((y, i) => <Fibre key={i} p={[0, y * 0.9, i * 0.3]} kink={0} flex={1 - c} />)}<Swarm n={16} t={t} f={(i, tt) => { const u = (tt * 0.6 + i / 16) % 1; return [(i % 8 - 4) * 0.4, 1.6 + u * 3, (i % 2) * 0.4, 0.07 * (1 - c)]; }} c="#ff9a4a" e="#ff5a1a" /></>; }},
 {bg: ['#3a2a5a', '#0e0820'], cam: d => dutch(B(d, 0.4, 7), V(6, 2, 10), V(0, 0.5, 0), -0.16, 0.12, 42), set: (t, d) => { const on = (Math.sin(t * 2) > 0) ? 1 : 0; return <><Floor y={-1} c="#140c2a" /><Iron hot={on * 0.8} s={1.3} />
   <Box p={[3.2, 1.2, 0]} s={[0.8, 0.3, 0.3]} c={on ? '#ff5a1a' : '#555'} e={on ? '#ff3a00' : undefined} ei={1} /><Cyl p={[3.2, 0.3, 0]} s={[0.12, 1.6, 0.12]} c="#c8ccd6" /></>; }},
 {bg: BG, cam: d => dollyZoom(B(d, 0.1), V(0, 0, 0), V(0.4, 0.2, 1), 14, 7, 34), set: (t, d) => <><Floor y={-1} c="#141a30" /><Iron p={[0, 0.2, 0]} hot={0.5} s={1.1} />
   <Swarm n={30} t={t} f={(i, tt) => { const u = (tt * 0.7 + i / 30) % 1; return [-1.8 + (i % 6) * 0.7, -0.1 + u * 2.4, (i % 5) * 0.4 - 0.8, 0.22 * (1 - u)]; }} c="#ffffff" /></>},
];
export default sc;
