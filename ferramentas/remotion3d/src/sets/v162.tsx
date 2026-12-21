import React from 'react';
import * as C from './common';
const {B, V, Box, Sph, Cyl, Cone, Tor, Cap, Plane, G, Swarm, Floor, Glow, Arrow, Water, Finger, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, whipPan, still, mixc, clamp, lerp, sstep, rng} = C;
type SceneDef = C.SceneDef;
const Remote: React.FC<{p?: [number, number, number]; r?: [number, number, number]; s?: number; led?: number}> = ({p, r, s = 1, led = 1}) => <G p={p} r={r} s={s}>
  <Box s={[1.1, 3.6, 0.4]} c="#2a2d36" ro={0.5} />{Array.from({length: 12}).map((_, i) => <Box key={i} p={[((i % 3) - 1) * 0.3, 0.9 - Math.floor(i / 3) * 0.5, 0.22]} s={[0.22, 0.22, 0.05]} c={i === 0 ? '#e23a3a' : '#8a93a3'} />)}
  <Sph p={[0, 1.85, 0]} s={[0.18, 0.18, 0.12]} c="#ff3030" e="#ff0000" ei={led * 3} /></G>;
const Tv: React.FC<{p?: [number, number, number]; s?: number}> = ({p, s = 1}) => <G p={p} s={s}><Box s={[5, 3, 0.3]} c="#15161c" /><Box p={[0, 0, 0.17]} s={[4.7, 2.7, 0.02]} c="#2a6ad0" e="#1a4aa0" ei={0.5} /><Sph p={[2, -1.65, 0.2]} s={0.09} c="#ff3030" e="#ff0000" ei={1} /></G>;
const Waves: React.FC<{t: number; p: [number, number, number]; col?: string; n?: number}> = ({t, p, col = '#ff4a4a', n = 4}) => <G p={p}>{Array.from({length: n}).map((_, i) => { const u = (t * 0.5 + i / n) % 1; return <Tor key={i} p={[0, 0, u * 7]} s={0.3 + u * 1.4} tube={0.04} c={col} e={col} ei={1.2} o={1 - u} />; })}</G>;
const BG: [string, string] = ['#2a3a5a', '#0a0f1e'];
const sc: SceneDef[] = [
 {bg: BG, cam: d => dolly(B(d, 0.3), V(5, 2, 12), V(2, 0.8, 8), V(0, 0, 0), 42), set: (t, d) => <><Floor y={-3} c="#12182a" /><Remote p={[-0.5, -1, 8]} r={[1.4, 0, 0]} s={0.9} led={0.6 + 0.4 * Math.sin(t * 20)} /><Tv p={[0, 1, -2]} /><Waves t={t} p={[-0.5, -0.3, 6.6]} /></>},
 {bg: ['#4a1a1a', '#180808'], cam: d => orbit(B(d, 0.2, 3), V(0, 1.8, 0), 6, 3.5, 0.2, 2.4, 0.5, 1.4, 38), set: (t, d) => <><Floor y={-3} c="#240c0c" /><Remote s={1.4} led={0.6 + 0.4 * Math.sin(t * 25)} /><Waves t={t} p={[0, 2.5, 0.6]} col="#ff6a6a" />
   <Sph p={[3.5, 2.5, 0]} s={0.7} c="#fff" /><Sph p={[3.5, 2.5, 0.55]} s={0.28} c="#6a3a1a" /><Sph p={[3.5, 2.5, 0.7]} s={0.12} c="#000" /><Box p={[3.5, 3.8, 0]} r={[0, 0, 0.5]} s={[0.7, 0.1, 0.1]} c="#ff3030" o={0} /></>},
 {bg: BG, cam: d => truck(B(d, 0.25, 4), V(-5, 1, 6), V(5, 1, 6), V(0, 0, 0), 38), set: (t, d) => <><Floor y={-3} c="#12182a" />
   {Array.from({length: 18}).map((_, i) => { const w = [0.3, 0.8, 0.3, 0.3, 1.2, 0.3, 0.6, 0.3, 0.9, 0.3, 0.3, 1.0, 0.3, 0.7, 0.3, 0.3, 1.1, 0.3][i]; const x = -6 + ((i * 0.9 + t * 1.6) % 14); return <Box key={i} p={[x, 0, 0]} s={[w * 0.7, 1.4, 0.3]} c="#ff4a4a" e="#ff3030" ei={1.5} />; })}</>},
 {bg: ['#1a3a2a', '#08140e'], cam: d => crane(B(d, 0.3, 5), V(5, -2, 8), V(-3, 4, 8), V(0, 0, 0), V(0, 0.4, 0), 40), set: (t, d) => <><Floor y={-3} c="#0c2016" />
   <Box p={[0, 0, 0]} s={[3.5, 2.6, 0.5]} c="#1a1c22" /><Box p={[0, 0, 0.28]} s={[1.6, 1.2, 0.04]} c="#2a8a4a" e="#2ad06a" ei={0.8} />
   <Swarm n={12} t={t} f={(i, tt) => { const u = (tt * 0.7 + i / 12) % 1; return [lerp(-5, -1.4, u), (i % 3 - 1) * 0.3, 0.2, 0.08]; }} c="#ff4a4a" e="#ff3030" /></>},
 {bg: ['#3a2a5a', '#0e0820'], cam: d => tilt(B(d, 0.3, 6), V(4, 0, 8), V(0, -2, 0), V(0, 2, 0), 40), set: (t, d) => <><Floor y={-3} c="#140c2a" />
   <Box p={[0, 0, 0]} s={[3, 5.5, 0.25]} c="#15161c" /><Box p={[0, 0, 0.14]} s={[2.7, 5.0, 0.02]} c="#242638" />
   <Sph p={[0, 1.2, 0.2]} s={0.35 + 0.1 * Math.sin(t * 20)} c="#d9a0ff" e="#b060ff" ei={3} /></>},
 {bg: BG, cam: d => pan(B(d, 0.4, 7), V(0, 1, 11), V(-3.5, 0, 0), V(3.5, 0, 0), 40), set: (t, d) => <><Floor y={-3} c="#12182a" />
   <Tv p={[-3.6, 0.5, 0]} s={0.55} /><Tv p={[3.6, 0.5, 0]} s={0.55} />
   <Remote p={[-3.6, -2, 3]} r={[0.2, 0, 0]} s={0.5} /><Remote p={[3.6, -2, 3]} r={[0.2, 0, 0]} s={0.5} />
   {[0, 1].map(k => <Box key={k} p={[(k ? 3.6 : -3.6) + (k ? 0.6 : -0.6) * 0, -0.6, 2.2]} s={[k ? 1.8 : 0.6, 0.1, 0.1]} c={k ? '#ffcc33' : '#44ddff'} e={k ? '#ffcc33' : '#44ddff'} />)}</>},
 {bg: ['#4a1a1a', '#180808'], cam: d => dutch(B(d, 0.5, 8), V(5, 1.5, 11), V(0, 0, 0), -0.16, 0.12, 42), set: (t, d) => <><Floor y={-3} c="#240c0c" /><Remote p={[-2.5, -1, 6]} r={[1.4, 0, 0.7]} s={0.9} /><Tv p={[2.5, 1, -2]} />
   <Box p={[0.5, 0, 2]} s={[0.5, 3.4, 3]} c="#8a93a3" o={0.7} /><Box p={[-1.3, 0.3, 2.9]} r={[0, 0.8, 0]} s={[0.1, 0.1, 5]} c="#ff4a4a" e="#ff3030" ei={1.5} /></>},
];
export default sc;
