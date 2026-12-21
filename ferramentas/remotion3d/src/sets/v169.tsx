import React from 'react';
import * as C from './common';
const {B, V, Box, Sph, Cyl, Cone, Tor, Cap, Plane, G, Swarm, Floor, Glow, Arrow, Water, Finger, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, whipPan, still, mixc, clamp, lerp, sstep, rng} = C;
type SceneDef = C.SceneDef;
const Hook: React.FC<{p: [number, number, number]; s?: number; r?: [number, number, number]; c?: string}> = ({p, s = 1, r, c = '#e8c040'}) => <G p={p} s={s} r={r}><Cyl p={[0, 0.5, 0]} s={[0.04, 1, 0.04]} c={c} /><Tor p={[0.2, 1.05, 0]} s={0.25} tube={0.04} c={c} /></G>;
const Loop: React.FC<{p: [number, number, number]; s?: number}> = ({p, s = 1}) => <G p={p} s={s}><Tor r={[Math.PI / 2, 0, 0]} s={[0.4, 0.4, 0.8]} tube={0.04} c="#d84a3a" /></G>;
const BG: [string, string] = ['#3a4a2a', '#0c1408'];
const sc: SceneDef[] = [
 {bg: BG, cam: d => dolly(B(d, 0.3), V(4, 2, 9), V(1.2, 0.6, 5.5), V(0, 0, 0), 42), set: (t, d) => <><Floor y={-2} c="#1c2a12" /><Sph p={[0, 0.2, 0]} s={[2.2, 1.0, 1.4]} c="#c89a5a" ro={0.9} />
   {Array.from({length: 14}).map((_, i) => { const r = rng(i + 3); return <Sph key={i} p={[(r() - 0.5) * 3.6, 0.6 + r() * 0.6, (r() - 0.5) * 1.8]} s={0.28} c="#7a8a2a" ro={0.8} />; })}</>},
 {bg: ['#3a5a2a', '#0c1808'], cam: d => orbit(B(d, 0.2, 3), V(0, 0, 0), 9, 5.5, 0.3, 2.4, 1, 1.6, 38), set: (t, d) => <><Floor y={-3} c="#142a0c" />
   <Sph s={1.4} c="#7a8a2a" />{Array.from({length: 40}).map((_, i) => { const a = i * 2.4, b = Math.acos(1 - 2 * (i + 0.5) / 40); const x = Math.sin(b) * Math.cos(a), y = Math.cos(b), z = Math.sin(b) * Math.sin(a); return <Hook key={i} p={[x * 1.4, y * 1.4, z * 1.4]} r={[Math.atan2(z, y), 0, -Math.atan2(x, y)]} s={0.9} />; })}</>},
 {bg: ['#2a3a6a', '#0a0f22'], cam: d => truck(B(d, 0.25, 4), V(-6, 1, 7), V(6, 1, 7), V(0, 0, 0), 38), set: (t, d) => <><Floor y={-3} c="#0a1226" />
   <Box p={[-2.4, 0, 0]} s={[3.6, 3.2, 0.2]} c="#e8c040" />{Array.from({length: 24}).map((_, i) => <Hook key={i} p={[-3.8 + (i % 6) * 0.55, -1.4 + Math.floor(i / 6) * 0.7, 0.1]} s={0.4} r={[0, 0, 0]} />)}
   <Box p={[2.4, 0, 0]} s={[3.6, 3.2, 0.2]} c="#d84a3a" />{Array.from({length: 24}).map((_, i) => <Loop key={i} p={[1.0 + (i % 6) * 0.55, -1.4 + Math.floor(i / 6) * 0.7, 0.2]} s={0.6} />)}</>},
 {bg: BG, cam: d => crane(B(d, 0.3, 5), V(5, -2, 8), V(-3, 4, 8), V(0, 0, 0), V(0, 0.4, 0), 40), set: (t, d) => { const u = sstep(0.3, d - 0.5, t); return <><Floor y={-3} c="#142a0c" />
   <Box p={[0, -1.6 - 0.8 * (1 - u), 0]} s={[4, 0.2, 2]} c="#d84a3a" /><Box p={[0, 1.6 + 1.2 * (1 - u) * 1.2 + 0.0, 0]} s={[4, 0.2, 2]} c="#e8c040" />
   {Array.from({length: 12}).map((_, i) => <G key={i} p={[-1.6 + (i % 6) * 0.65, 0, (i % 2 - 0.5) * 0.8]}><Cyl p={[0, 1.6 + 1.2 * (1 - u) - 0.5 - (1.2 * u * 0 ), 0]} s={[0.03, 0.8, 0.03]} c="#e8c040" /></G>)}</>; }},
 {bg: ['#4a3a1a', '#160f05'], cam: d => tilt(B(d, 0.3, 6), V(5, 1, 8), V(0, -2, 0), V(0, 2, 0), 40), set: (t, d) => <><Floor y={-3} c="#241808" />
   {Array.from({length: 90}).map((_, i) => { const r = rng(i + 5); return <Hook key={i} p={[(r() - 0.5) * 5, -3 + r() * 6, (r() - 0.5) * 3]} s={0.5} r={[0, 0, r() * 6]} />; })}</>},
 {bg: ['#4a2a2a', '#180808'], cam: d => dutch(B(d, 0.5, 8), V(5, 2, 9), V(0, 0, 0), -0.16, 0.12, 42), set: (t, d) => { const u = sstep(0.4, d - 0.4, t); return <><Floor y={-3} c="#240c0c" />
   <Box p={[0, -1.6, 0]} s={[5, 0.2, 2]} c="#d84a3a" /><Box p={[0, 1.4 + u * 1.2, 0]} r={[0, 0, u * 0.5]} s={[5, 0.2, 2]} c="#e8c040" /><Arrow p={[2.8, 0.2, 0]} dir={[0, 1, 0]} len={1.6} /></>; }},
 {bg: ['#3a3a3a', '#101010'], cam: d => dollyZoom(B(d, 0.1), V(0, 0, 0), V(0.4, 0.2, 1), 14, 7, 34), set: (t, d) => <><Floor y={-3} c="#1a1a1a" />
   <Box s={[5, 1.0, 0.2]} c="#d84a3a" />{Array.from({length: 18}).map((_, i) => { const r = rng(i + 80); return <Loop key={i} p={[-2.2 + (i % 9) * 0.55, (i < 9 ? 0.1 : -0.1), 0.15]} s={0.6} />; })}
   {Array.from({length: 24}).map((_, i) => { const r = rng(i + 90); return <Sph key={i} p={[(r() - 0.5) * 4.4, (r() - 0.5) * 0.8, 0.3]} s={0.06} c="#555" />; })}</>},
];
export default sc;
