import React from 'react';
import {SceneDef, B, V, Box, Sph, Cyl, Tor, G, Floor, Swarm, Plane, Glow, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, clamp, lerp, sstep, rng} from './common';
const Mol: React.FC<{p: [number, number, number]; r?: [number, number, number]; s?: number}> = ({p, r, s = 1}) => <G p={p} r={r} s={s}>
  <Sph s={0.22} c="#4aa3ff" e="#1b6fd0" ei={0.4} /><Cyl p={[0, -0.45, 0]} s={[0.07, 0.7, 0.07]} c="#ffcc33" /></G>;
const Plate: React.FC<{y?: number}> = ({y = 0}) => <><Cyl p={[0, y - 0.1, 0]} s={[4, 0.2, 4]} c="#f4f4f8" m={0.1} ro={0.2} /></>;
const BG: [string, string] = ['#2a6e8a', '#0b2233'];
const sc: SceneDef[] = [
 {bg: BG, cam: d => dolly(B(d, 0.25), V(5, 4, 9), V(2.5, 2.2, 5.5), V(0, 0.2, 0), 42), set: (t, d) => <><Floor y={-0.25} c="#27415a" /><Plate />
   <Sph p={[0, 0.2, 0]} s={[1.5, 0.3, 1.5]} c="#f0c040" o={0.9} ro={0.1} m={0.2} /><Sph p={[1.9, 0.12, 0.6]} s={[0.7, 0.2, 0.7]} c="#f0c040" o={0.9} ro={0.1} /></>},
 {bg: ['#26466a', '#0b1630'], cam: d => truck(B(d, 0.2, 2), V(-6, 1.6, 6), V(6, 1.6, 6), V(0, 0.5, 0), 38), set: (t, d) => <><Floor y={-0.25} c="#1d3150" />
   <Sph p={[-1.8, 0.4, 0]} s={0.9} c="#f0c040" ro={0.1} />
   {Array.from({length: 14}).map((_, i) => { const r = rng(i + 1)(); const a = i * 0.9; const ph = Math.sin(t * 2 + i) * 0.1; return <Sph key={i} p={[1.0 + Math.cos(a) * 1.6, 0.4 + Math.sin(a * 1.7) * 0.9 + ph, Math.sin(a) * 1.4]} s={0.28} c="#3a9af0" ro={0.2} />; })}
   <Sph p={[-0.2, 0.4, 0]} s={[0.12, 0.5, 0.5]} c="#ffffff" o={0.15} /></>},
 {bg: ['#1c3a5a', '#08101e'], cam: d => orbit(B(d, 0.15, 3), V(0, 0, 0), 5, 3, 0.3, 2.2, 0.6, 1.0, 38), set: (t, d) => <><Floor y={-2.5} c="#10213a" />
   <Mol p={[0, 0, 0]} s={2.4} r={[0, 0, Math.sin(t) * 0.1]} />
   <G p={[-2.4, 0.8, 0]}><Sph s={0.45} c="#4aa3ff" e="#1b6fd0" ei={0.5} /></G><G p={[2.4, 0.8, 0]}><Sph s={0.45} c="#f0c040" e="#d09010" ei={0.5} /></G></>},
 {bg: ['#27466a', '#0a152b'], cam: d => crane(B(d, 0.3, 4), V(4, 6, 7), V(-3, 1, 6), V(0, 0, 0), V(0, 0.5, 0), 40), set: (t, d) => { const f = sstep(0.4, d - 0.5, t); return <><Floor y={-2.5} c="#10213a" />
   <Sph s={1.2} c="#f0c040" ro={0.1} />
   {Array.from({length: 18}).map((_, i) => { const a = (i / 18) * Math.PI * 2; const b = Math.sin(i * 2.7) * 1.1; const x = Math.cos(a) * Math.cos(b), y = Math.sin(b), z = Math.sin(a) * Math.cos(b); const d0 = lerp(4, 1.7, f); return <Mol key={i} p={[x * d0, y * d0, z * d0]} s={0.9} r={[Math.atan2(z, y) + 1.57, 0, -Math.atan2(x, y)]} />; })}</>; }},
 {bg: ['#3a2a6a', '#10092b'], cam: d => tilt(B(d, 0.25, 6), V(0, 0.5, 7), V(0, 2.5, 0), V(0, 0, 0), 40), set: (t, d) => <><Floor y={-2.5} c="#1a1038" />
   <G r={[0, t * 0.5, 0]}><Sph s={1.2} c="#f0c040" ro={0.1} /><Sph s={2.0} c="#9a7bff" o={0.28} ro={0.05} m={0.1} />
   {Array.from({length: 26}).map((_, i) => { const a = i * 2.4; const b = Math.acos(1 - 2 * (i + 0.5) / 26); return <Mol key={i} p={[Math.sin(b) * Math.cos(a) * 2.0, Math.cos(b) * 2.0, Math.sin(b) * Math.sin(a) * 2.0]} s={0.5} r={[Math.atan2(Math.sin(b) * Math.sin(a), Math.cos(b)) + 1.57, 0, -Math.atan2(Math.sin(b) * Math.cos(a), Math.cos(b))]} />; })}</G></>},
 {bg: BG, cam: d => dutch(B(d, 0.5, 8), V(5, 3, 8), V(0, 0.5, 0), -0.2, 0.1, 42), set: (t, d) => { const u = sstep(0.3, d - 0.3, t); return <><Floor y={-0.25} c="#27415a" /><Plate />
   <Sph p={[lerp(0, 4, u), 0.4 + u * 0.4, lerp(0, 1.5, u)]} s={0.9 * (1 - 0.0 * u)} c="#f0c040" ro={0.1} /><Sph p={[lerp(0, 4, u), 0.4 + u * 0.4, lerp(0, 1.5, u)]} s={1.4} c="#9a7bff" o={0.25} />
   <Swarm n={28} t={t} f={(i, tt) => { const r = rng(i + 4); const e = (tt * 0.8 + r()) % 1; return [lerp(0, 4.4, e) + (r() - 0.5) * 1.5, 0.3 + e * 2 * (1 - e) * 2, (r() - 0.5) * 2 + e, 0.07]; }} c="#9bd0ff" e="#6fb6ff" /></>; }},
 {bg: ['#2a6e8a', '#0b2233'], cam: d => dollyZoom(B(d, 0.1), V(0, 0.8, 0), V(0.4, 0.2, 1), 12, 6, 34), set: (t, d) => <><Floor y={-0.25} c="#27415a" /><Plate />
   {Array.from({length: 40}).map((_, i) => { const r = rng(i + 9); const u = (t * 0.2 + r()) % 1; return <Sph key={i} p={[(r() - 0.5) * 3, 0.3 + u * 3.5, (r() - 0.5) * 3]} s={0.1 + r() * 0.4} c="#ffffff" o={0.7} ro={0.05} />; })}</>},
];
export default sc;
