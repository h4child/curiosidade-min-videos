import React from 'react';
import * as C from './common';
const {B, V, Box, Sph, Cyl, Cone, Tor, Cap, Plane, G, Swarm, Floor, Glow, Arrow, Water, Finger, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, whipPan, still, clamp, lerp, sstep, rng} = C;
type SceneDef = C.SceneDef;
const Fan: React.FC<{p?: [number, number, number]; spin: number; r?: [number, number, number]; s?: number}> = ({p, spin, r, s = 1}) => <G p={p} r={r} s={s}>
  <Cyl p={[0, -2.2, 0]} s={[1.0, 0.2, 1.0]} c="#2a2f3a" /><Cyl p={[0, -0.9, 0]} s={[0.12, 2.6, 0.12]} c="#8a93a3" />
  <Cyl p={[0, 0.5, 0]} r={[Math.PI / 2, 0, 0]} s={[0.55, 0.9, 0.55]} c="#3a78c8" />
  <G p={[0, 0.5, 0.55]} r={[0, 0, spin]}><Cyl r={[Math.PI / 2, 0, 0]} s={[0.22, 0.2, 0.22]} c="#e8ecf4" />{[0, 1, 2].map(k => <G key={k} r={[0, 0, k * 2.094]}><Box p={[0, 0.9, 0]} r={[0.55, 0, 0]} s={[0.7, 1.5, 0.06]} c="#e8ecf4" ro={0.3} /></G>)}</G>
  <Tor p={[0, 0.5, 0.75]} s={1.9} tube={0.035} c="#c8ccd6" />
</G>;
const Wind: React.FC<{t: number; n?: number; z0?: number}> = ({t, n = 30, z0 = 1}) => <Swarm n={n} t={t} f={(i, tt) => { const r = rng(i + 1); const u = (tt * 0.8 + r()) % 1; const a = r() * 6.28, rr = r() * 1.6; return [Math.cos(a) * rr, 0.5 + Math.sin(a) * rr, z0 + u * 9, 0.05]; }} c="#dff0ff" e="#9fd0ff" />;
const BG: [string, string] = ['#2a5a7a', '#0a1a2a'];
const sc: SceneDef[] = [
 {bg: BG, cam: d => dolly(B(d, 0.3), V(4, 1.5, 13), V(1, 0.8, 8), V(0, 0.4, 0), 42), set: (t, d) => <><Floor y={-2.4} c="#12283a" /><Fan spin={-t * 14} /><Wind t={t} /></>},
 {bg: ['#3a4a7a', '#0e1226'], cam: d => orbit(B(d, 0.15, 3), V(0, 0.5, 0.5), 6, 3.8, 1.0, -0.3, 0.3, 1.2, 38), set: (t, d) => <><Floor y={-2.4} c="#12283a" /><Fan spin={-t * 3} /></>},
 {bg: BG, cam: d => truck(B(d, 0.2, 4), V(-8, 1.5, 6), V(8, 1.5, 6), V(0, 0.5, 4), 38), set: (t, d) => <><Floor y={-2.4} c="#12283a" /><Fan spin={-t * 10} r={[0, 1.57, 0]} p={[-4, 0, 3]} />
   <Swarm n={40} t={t} f={(i, tt) => { const r = rng(i + 1); const u = (tt * 0.7 + r()) % 1; return [-3 + u * 8, 0.3 + (r() - 0.5) * 2.4, 3 + (r() - 0.5) * 1.4, 0.06]; }} c="#dff0ff" e="#9fd0ff" /></>},
 {bg: ['#3a5a8a', '#0e1830'], cam: d => crane(B(d, 0.3, 5), V(5, -1, 9), V(-3, 4, 9), V(0, 0.5, 0), V(0, 1, 0), 40), set: (t, d) => <><Floor y={-2.4} c="#12283a" />
   <Sph p={[0, 2.0, 0]} s={0.7} c="#e8b48f" /><Cap p={[0, 0.3, 0]} s={[1.5, 1.6, 0.8]} c="#4a78c8" />
   <Swarm n={16} t={t} f={(i, tt) => { const r = rng(i + 9); const u = (tt * 0.45 + r()) % 1; return [(r() - 0.5) * 1.4 + u * 5, 0.3 + (r() - 0.5) * 2.4 + u, 0.8 + (r() - 0.5) * 0.4, 0.11 * (1 - u * 0.5)]; }} c="#ff8a3a" e="#ff5a1a" />
   <Wind t={t} n={18} z0={-3} /></>},
 {bg: ['#4a3a2a', '#150e08'], cam: d => tilt(B(d, 0.25, 6), V(3, 0.5, 6), V(0, -1.5, 0), V(0, 1.5, 0), 40), set: (t, d) => <><Floor y={-2.4} c="#1c1208" />
   <Box p={[0, 0, 0]} s={[3, 3, 0.5]} c="#e8b48f" ro={0.7} />
   {Array.from({length: 12}).map((_, i) => { const r = rng(i + 2); const u = clamp(((t * 0.35 + r() * 0.6) % 1.3)); return <Sph key={i} p={[(r() - 0.5) * 2.6, (r() - 0.5) * 2.6 + u * 0.8, 0.35 + u * 1.5]} s={0.16 * (1 - u * 0.7)} c="#8fd0ff" o={1 - u * 0.5} />; })}
   <Swarm n={22} t={t} f={(i, tt) => { const r = rng(i + 14); const u = (tt * 0.9 + r()) % 1; return [lerp(-4, 4, u), (r() - 0.5) * 3, 0.6 + (r() - 0.5), 0.05]; }} c="#dff0ff" e="#9fd0ff" /></>},
 {bg: ['#5a3a1a', '#1a0f08'], cam: d => dutch(B(d, 0.5, 8), V(5, 1.5, 8), V(0, 0.2, 0), -0.18, 0.14, 42), set: (t, d) => { const heat = sstep(0.3, d, t); return <><Floor y={-2.4} c="#2a1a10" />
   <Fan spin={-t * 14} p={[-1.2, 0, 0]} s={0.9} /><Glow p={[-1.2, 0.5, 0.5]} c="#ff7a2a" i={heat * 4} d={7} />
   <Cyl p={[2.5, 0, 0]} s={[0.25, 3.5, 0.25]} c="#fff" o={0.5} /><Cyl p={[2.5, -1.75 + 1.75 * heat * 0.6, 0]} s={[0.18, 0.2 + 3.5 * heat * 0.6 * 0.5 + 0.1, 0.18]} c="#e23a3a" e="#e23a3a" /></>; }},
 {bg: BG, cam: d => dollyZoom(B(d, 0.1), V(0, 0.5, 0), V(0.4, 0.2, 1), 16, 8, 34), set: (t, d) => { const sp = -Math.max(0, 1 - sstep(0.8, d, t)) * t * 14; return <><Floor y={-2.4} c="#12283a" /><Fan spin={sp} /></>; }},
];
export default sc;
