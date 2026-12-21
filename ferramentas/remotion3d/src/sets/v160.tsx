import React from 'react';
import * as C from './common';
const {B, V, Box, Sph, Cyl, Cone, Tor, Cap, Plane, G, Swarm, Floor, Glow, Arrow, Water, Finger, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, whipPan, still, mixc, clamp, lerp, sstep, rng} = C;
type SceneDef = C.SceneDef;
const Yeast: React.FC<{p: [number, number, number]; s?: number}> = ({p, s = 1}) => <G p={p} s={s}><Sph s={[0.5, 0.42, 0.42]} c="#d9c08a" ro={0.5} /><Sph p={[0.5, 0.25, 0]} s={0.2} c="#d9c08a" ro={0.5} /><Sph p={[-0.15, 0.1, 0.38]} s={0.11} c="#8a6a3a" /></G>;
const Bubbles: React.FC<{t: number; n?: number; c?: [number, number, number]; r?: number}> = ({t, n = 18, c = [0, 0, 0], r = 1.2}) => <Swarm n={n} t={t} f={(i, tt) => { const q = rng(i + 3); const u = (tt * 0.5 + q()) % 1; return [c[0] + (q() - 0.5) * r * 2, c[1] + u * 3, c[2] + (q() - 0.5) * r, 0.1 + 0.1 * u]; }} c="#ffffff" />;
const BG: [string, string] = ['#7a5230', '#1e130a'];
const sc: SceneDef[] = [
 {bg: BG, cam: d => dolly(B(d, 0.3), V(5, 4, 9), V(2.2, 2.4, 5.5), V(0, 0.8, 0), 42), set: (t, d) => { const g = 1 + 0.6 * sstep(0, d, t); return <><Floor y={0} c="#4a2f1a" />
   <Cyl p={[0, 0.6, 0]} s={[2.6, 1.2, 2.6]} c="#e8e0d0" o={0.9} /><Sph p={[0, 1.0, 0]} s={[2.2 * g * 0.8, 1.1 * g, 2.2 * g * 0.8]} c="#f4e6c8" ro={0.8} /></>; }},
 {bg: ['#5a4a2a', '#18120a'], cam: d => orbit(B(d, 0.2, 3), V(0, 0, 0), 9, 6, 0.2, 2.5, 1, 1.8, 38), set: (t, d) => <><Floor y={-3} c="#2a2010" />
   {Array.from({length: 9}).map((_, i) => { const r = rng(i + 5); return <Yeast key={i} p={[(r() - 0.5) * 6 + Math.sin(t + i) * 0.2, (r() - 0.5) * 4 + Math.cos(t * 0.8 + i) * 0.2, (r() - 0.5) * 3]} s={1.2} />; })}</>},
 {bg: ['#4a3a6a', '#120a2a'], cam: d => truck(B(d, 0.2, 4), V(-6, 1, 7), V(6, 1, 7), V(0, 0.5, 0), 38), set: (t, d) => { const eat = sstep(0.3, d - 0.4, t); return <><Floor y={-3} c="#1a1030" />
   <Yeast p={[0, 0, 0]} s={2.2} /><Box p={[-2.6, 0, 0]} r={[0.4, 0.5, 0]} s={1.1 * (1 - 0.7 * eat)} c="#ffffff" ro={0.3} />
   <Arrow p={[-1.8, 0.1, 0]} dir={[1, 0, 0]} len={1.0} c="#ffcc33" /><Bubbles t={t} c={[1.6, -0.5, 0]} r={0.6} n={14} /></>; }},
 {bg: ['#1a4a5a', '#081420'], cam: d => crane(B(d, 0.3, 5), V(5, -2, 8), V(-3, 4, 8), V(0, 0, 0), V(0, 0.5, 0), 40), set: (t, d) => <><Floor y={-3} c="#0c2430" />
   {[[-1.4, 0.8], [1.2, 1.1], [0, -1.2], [-1.3, -1.4], [1.5, -1.1]].map(([x, y], i) => <Sph key={i} p={[x, y, 0]} s={1.0 + 0.1 * Math.sin(t * 2 + i)} c="#f6e8c8" o={0.4} />)}
   {[0, 1, 2, 3, 4, 5, 6].map(i => <Tor key={i} p={[Math.sin(i * 2.1) * 1.4, Math.cos(i * 1.7) * 1.4, 0]} r={[i * 0.5, i * 0.3, 0]} s={1.5 + (i % 3) * 0.3} tube={0.04} c="#ffd27a" e="#ffaa30" ei={0.6} />)}</>},
 {bg: BG, cam: d => pan(B(d, 0.4, 6), V(0, 2, 9), V(-2.5, 0.5, 0), V(2.5, 0.5, 0), 40), set: (t, d) => { const g = 0.3 + 1.0 * sstep(0.2, d - 0.3, t); return <><Floor y={-3} c="#2a1c0e" />
   <Sph p={[0, 0.3, 0]} s={g * 1.6} c="#ffffff" o={0.45} /><Sph p={[0, 0.3, 0]} s={g * 1.6 + 0.12} c="#ffd27a" o={0.25} />
   {Array.from({length: 8}).map((_, i) => <Tor key={i} p={[0, 0.3, 0]} r={[i * 0.4, i * 0.6, 0]} s={g * 1.65} tube={0.03} c="#ffd27a" />)}</>; }},
 {bg: ['#6a2a12', '#1c0a05'], cam: d => dutch(B(d, 0.4, 7), V(5, 2, 9), V(0, 0.4, 0), -0.18, 0.14, 42), set: (t, d) => { const br = sstep(0.4, d - 0.3, t); return <><Floor y={-1} c="#241008" />
   <Box p={[0, 1.5, -1.6]} s={[5.5, 3.6, 0.4]} c="#3a3a42" /><Glow p={[0, 1.5, 0.4]} c="#ff7a2a" i={5} d={10} />
   <Box p={[0, 0.2, 0]} s={[4, 0.15, 2.6]} c="#8a8a92" /><Sph p={[0, 0.9, 0]} s={[1.6, 0.9 + 0.35 * br, 0.8]} c={mixc('#f4e6c8', '#b5622a', br)} ro={0.75} />
   {[-1.6, 1.6].map((x, i) => <Box key={i} p={[x, 2.4, 0.2]} s={[0.12, 0.12, 2.6]} c="#ff5a1a" e="#ff5a1a" ei={1.8} />)}</>; }},
 {bg: ['#7a5230', '#1e130a'], cam: d => dollyZoom(B(d, 0.1), V(0, 0.5, 0), V(0.3, 0.2, 1), 14, 7, 34), set: (t, d) => <><Floor y={-2} c="#2a1c0e" />
   <Box p={[0, 0.3, 0]} s={[4.2, 3.2, 0.7]} c="#b5622a" ro={0.8} /><Box p={[0, 0.3, 0.37]} s={[3.6, 2.7, 0.04]} c="#f2dfb0" ro={0.9} />
   {Array.from({length: 22}).map((_, i) => { const r = rng(i + 70); return <Sph key={i} p={[(r() - 0.5) * 3.2, 0.3 + (r() - 0.5) * 2.4, 0.4]} s={[0.1 + r() * 0.22, 0.1 + r() * 0.22, 0.05]} c="#8a6a3a" />; })}</>},
];
export default sc;
