import React from 'react';
import * as C from './common';
const {B, V, Box, Sph, Cyl, Cone, Tor, Cap, Plane, G, Swarm, Floor, Glow, Arrow, Water, Finger, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, whipPan, still, clamp, lerp, sstep, rng} = C;
type SceneDef = C.SceneDef;
const Kernel: React.FC<{p?: [number, number, number]; s?: number; r?: [number, number, number]}> = ({p, s = 1, r}) => <G p={p} s={s} r={r}><Sph s={[0.5, 0.45, 0.5]} c="#f3c637" ro={0.35} /><Cone p={[0, -0.42, 0]} r={[Math.PI, 0, 0]} s={[0.3, 0.35, 0.3]} c="#d9a21b" /></G>;
const Popped: React.FC<{p?: [number, number, number]; s?: number; r?: [number, number, number]}> = ({p, s = 1, r}) => <G p={p} s={s} r={r}>
  <Sph p={[0, 0, 0]} s={0.55} c="#fffaf0" ro={0.8} /><Sph p={[0.4, 0.1, 0.1]} s={0.4} c="#fff6e0" ro={0.8} /><Sph p={[-0.35, 0.15, 0.05]} s={0.42} c="#fffaf0" ro={0.8} /><Sph p={[0.05, 0.35, -0.2]} s={0.38} c="#fff2d8" ro={0.8} /><Sph p={[0, -0.1, 0.35]} s={0.35} c="#f3c637" ro={0.8} /></G>;
const BG: [string, string] = ['#6a3a12', '#1c0f08'];
const sc: SceneDef[] = [
 {bg: BG, cam: d => dolly(B(d, 0.3), V(4, 5, 9), V(1.5, 3, 5.5), V(0, 0.5, 0), 42), set: (t, d) => <><Floor y={-0.1} c="#3a2418" />
   <Cyl p={[0, 0.7, 0]} s={[2.6, 1.4, 2.6]} c="#2a2a30" ro={0.5} />
   {Array.from({length: 14}).map((_, i) => { const r = rng(i + 3); const u = (t * 0.9 + r() * 4) % 2; const pop = u > 1.7; return <Kernel key={i} p={[(r() - 0.5) * 2, 1.45 + (u < 1.7 ? 0 : 0), (r() - 0.5) * 2]} s={0.5} />; })}
   <Swarm n={10} t={t} f={(i, tt) => { const r = rng(i + 20); const u = (tt * 0.7 + r()) % 1; return [(r() - 0.5) * 2.2 * (1 + u), 1.5 + 4 * u * (1 - u) * 2, (r() - 0.5) * 2.2, 0.35]; }} c="#fffaf0" /></>},
 {bg: ['#5a2a12', '#190c08'], cam: d => orbit(B(d, 0.15, 3), V(0, 0, 0), 11, 7.5, 0.3, 2.6, 1.2, 2.0, 38), set: (t, d) => <><Floor y={-3} c="#2a160c" />
   <Sph s={[1.8, 1.7, 1.8]} c="#f3c637" o={0.3} ro={0.2} /><Sph s={[1.5, 1.4, 1.5]} c="#fff3b0" o={0.9} ro={0.6} />
   <Sph p={[0.2, 0.1, 0.2]} s={0.45} c="#3ab0ff" e="#2a90e0" ei={0.6} o={0.95} /></>},
 {bg: ['#5a2a12', '#190c08'], cam: d => crane(B(d, 0.3, 4), V(5, -1, 8), V(-4, 4, 8), V(0, 0, 0), V(0, 0.5, 0), 40), set: (t, d) => { const p = sstep(0.4, d - 0.3, t); return <><Floor y={-3} c="#2a160c" />
   <Sph s={[1.8, 1.7, 1.8]} c="#f3c637" o={0.4} ro={0.2} /><Sph p={[0.2, 0.1, 0.2]} s={0.45} c="#ff7a3a" e="#ff4a1a" ei={0.5 + 2 * p} />
   <Swarm n={22} t={t} f={(i, tt) => { const a = i * 2.4 + tt * 2; const rr = 0.2 + 0.5 * p; return [0.2 + Math.cos(a) * rr * (0.5 + (i % 3) * 0.3), 0.1 + Math.sin(a * 1.3) * rr * 0.9, 0.2 + Math.sin(a) * rr * 0.9, 0.06 + 0.04 * p]; }} c="#ffd7b0" e="#ff9a4a" />
   <Box p={[3.5, -1.5 + p * 3.2, 0]} s={[0.8, 0.2 + p * 6.4, 0.5]} c="#e23a3a" e="#e23a3a" ei={0.6} /><Arrow p={[1.2, 0, 0]} dir={[-1, 0, 0]} len={1.2} c="#ff5533" /></>; }},
 {bg: ['#6a1a1a', '#1c0808'], cam: d => dutch(B(d, 0.8, 8), V(4.5, 1, 7), V(0, 0, 0), -0.25, 0.2, 42), set: (t, d) => { const sh = Math.sin(t * 40) * 0.05 * sstep(0, d - 0.8, t); const boom = sstep(d - 0.9, d - 0.6, t); return <><Floor y={-3} c="#2a0c0c" />
   <Glow p={[0, 0, 2]} c="#ff6a2a" i={4 * boom + 1} />
   {boom < 0.5 ? <Kernel p={[sh, 0, sh]} s={2.4} /> : <><Popped s={2.2 * (0.5 + 0.5 * boom)} /><Swarm n={14} t={t} f={(i, tt) => { const r = rng(i + 5); return [(r() - 0.5) * 6 * boom, (r() - 0.5) * 6 * boom, (r() - 0.5) * 6 * boom, 0.1]; }} c="#fff" e="#ffd07a" /></>}</>; }},
 {bg: BG, cam: d => truck(B(d, 0.2, 5), V(-6, 1.2, 7), V(6, 1.2, 7), V(0, 0.5, 0), 38), set: (t, d) => { const u = sstep(0.2, d - 0.5, t); return <><Floor y={-2} c="#2a160c" />
   <Kernel p={[-2.4, 0, 0]} s={1.6} /><Popped p={[2.2, 0, 0]} s={0.9 + 1.2 * u} />
   <Arrow p={[-1, 0.2, 0]} dir={[1, 0, 0]} len={1.8} c="#ffcc33" /></>; }},
 {bg: ['#6a3a12', '#1c0f08'], cam: d => pan(B(d, 0.5, 6), V(0, 4, 9), V(-3, 1, 0), V(3, 1, 0), 40), set: (t, d) => <><Floor y={-0.1} c="#3a2418" /><Cyl p={[0, 0.7, 0]} s={[4, 1.4, 4]} c="#2a2a30" />
   {Array.from({length: 24}).map((_, i) => { const r = rng(i + 31); const u = (t * 1.1 + r() * 3) % 2; const up = Math.max(0, Math.min(1, (u - 0.2))); return <Popped key={i} p={[(r() - 0.5) * 3.2, 1.6 + (u < 1.4 ? 0 : 0) + Math.sin(Math.min(1, u / 1.4) * Math.PI) * (1.5 + r() * 2.5), (r() - 0.5) * 3.2]} s={u > 0.5 ? 0.5 : 0.001} r={[u * 3, u * 2, 0]} />; })}</>},
 {bg: ['#5a2a12', '#190c08'], cam: d => tilt(B(d, 0.25, 7), V(2, 1, 6), V(0, -1, 0), V(0, 2.5, 0), 40), set: (t, d) => <><Floor y={-2} c="#2a160c" />
   <Kernel p={[0, 0, 0]} s={2.2} /><Box p={[0.5, 0.6, 0.95]} r={[0, 0, 0.5]} s={[0.5, 0.06, 0.06]} c="#000" />
   <Swarm n={24} t={t} f={(i, tt) => { const u = (tt * 0.6 + i / 24) % 1; const r = rng(i + 11); return [0.5 + (r() - 0.5) * 0.4 * u, 0.6 + u * 4, 1.0 + (r() - 0.5) * 0.6, 0.11 * (1 - u)]; }} c="#ffffff" e="#c0d8ff" /></>},
];
export default sc;
