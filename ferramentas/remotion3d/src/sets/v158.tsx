import React from 'react';
import * as C from './common';
const {B, V, Box, Sph, Cyl, Cone, Tor, Cap, Plane, G, Swarm, Floor, Glow, Arrow, Water, Finger, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, whipPan, still, clamp, lerp, sstep, rng} = C;
type SceneDef = C.SceneDef;
const Skin: React.FC<{p?: [number, number, number]; w?: number; h?: number; d?: number}> = ({p = [0, 0, 0], w = 6, h = 0.6, d = 3}) => <G p={p}>
  <Box p={[0, h / 2 - 0.05, 0]} s={[w, 0.1, d]} c="#e8b48f" ro={0.7} /><Box p={[0, -h / 2 + 0.1, 0]} s={[w, h - 0.2, d]} c="#e68a7a" ro={0.7} /></G>;
const Hair: React.FC<{x: number; z: number; up: number; len?: number; th?: number}> = ({x, z, up, len = 1.0, th = 0.045}) => <G p={[x, 0.0, z]} r={[0, 0, lerp(1.2, 0, up)]}>
  <Cyl p={[0, len / 2, 0]} s={[th, len, th]} c="#2a1a12" /></G>;
const Muscle: React.FC<{x: number; z: number; up: number}> = ({x, z, up}) => <Cap p={[x + 0.28 * (1 - up), -0.22, z]} r={[0, 0, 1.0 - 0.5 * up]} s={[0.12 * (1 + up * 0.8), 0.5 * (1 - 0.3 * up), 0.12]} c="#d9304a" e="#a01028" ei={0.3 + up} />;
const BG: [string, string] = ['#2a4a6a', '#0a1428'];
const sc: SceneDef[] = [
 {bg: BG, cam: d => dolly(B(d, 0.3), V(5, 3, 9), V(2, 1.8, 5.5), V(0, 0.3, 0), 42), set: (t, d) => { const up = sstep(0.8, 2.2, t); return <><Floor y={-3} c="#101a30" />
   <Cap p={[0, 0, 0]} r={[0, 0, Math.PI / 2]} s={[1.8, 6, 1.8]} c="#e8b48f" ro={0.7} />
   {Array.from({length: 28}).map((_, i) => { const r = rng(i + 6); const x = -2.5 + (i % 7) * 0.8 + r() * 0.3; const a = (i % 4) * 0.5 - 0.7; return <G key={i} p={[x, 0.9 * Math.cos(a), 0.9 * Math.sin(a) * 0.9 + 0.0]} r={[a * 0.9 + 0, 0, 0]}><Hair x={0} z={0} up={up} len={0.55} /></G>; })}</>; }},
 {bg: ['#4a3a6a', '#120a2a'], cam: d => orbit(B(d, 0.15, 3), V(0, 0, 0), 7, 4.5, 0.3, 2.4, 1.2, 1.8, 38), set: (t, d) => { const up = 0; return <><Floor y={-3} c="#14102c" />
   <Skin w={5} /><Hair x={-0.3} z={0} up={0.3} len={1.8} th={0.07} /><G p={[-0.3, 0, 0]}><Sph p={[0, -0.35, 0]} s={0.28} c="#2a1a12" /></G><Muscle x={-0.3} z={0} up={0} />
   <Skin p={[0, -0.9, 0]} w={5} h={0.3} /></>; }},
 {bg: ['#3a1a4a', '#12081c'], cam: d => tilt(B(d, 0.3, 4), V(3, 1, 8), V(0, 3, 0), V(0, -0.8, 0), 40), set: (t, d) => { const up = sstep(1.5, 2.6, t); return <><Floor y={-3} c="#14102c" />
   <Sph p={[0, 4, 0]} s={1.2} c="#f0a0c0" e="#c04080" ei={0.4} /><Cyl p={[0, 1.8, 0]} s={[0.06, 4, 0.06]} c="#ffe14d" e="#ffc400" />
   <Swarm n={6} t={t} f={(i, tt) => { const u = (tt * 0.45 + i / 6) % 1; return [0, lerp(3.5, 0.2, u), 0.1, 0.16]; }} c="#fff2a0" e="#ffdd00" />
   <Skin w={4} p={[0, -0.3, 0]} /><Hair x={0.4} z={0} up={up} len={1.4} th={0.08} /><Muscle x={0.4} z={0} up={up} /></>; }},
 {bg: ['#5a3a1a', '#1a0f08'], cam: d => truck(B(d, 0.25, 5), V(-6, 1.5, 7), V(6, 1.5, 7), V(0, 0.5, 0), 38), set: (t, d) => <><Floor y={-3} c="#2a1810" />
   <Sph p={[0, 0, 0]} s={[2.0, 1.4, 1.4]} c="#8a5a30" ro={0.9} />
   {Array.from({length: 40}).map((_, i) => { const a = i * 2.4, b = Math.acos(1 - 2 * (i + 0.5) / 40); const x = Math.sin(b) * Math.cos(a) * 2, y = Math.cos(b) * 1.4, z = Math.sin(b) * Math.sin(a) * 1.4; return <Cyl key={i} p={[x * 1.15, y * 1.15, z * 1.15]} r={[Math.atan2(z, y) * 1 + 0, 0, -Math.atan2(x, y)]} s={[0.04, 0.8, 0.04]} c="#5a3418" />; })}
   <Swarm n={12} t={t} f={(i, tt) => { const a = i * 2.1; return [Math.cos(a) * 2.2, Math.sin(a * 1.7) * 1.3, Math.sin(a) * 1.4, 0.12 + 0.03 * Math.sin(tt * 3 + i)]; }} c="#fff" e="#ffe8b0" /></>},
 {bg: ['#6a1a1a', '#1c0808'], cam: d => dollyZoom(B(d, 0.1, 3), V(0, 0, 0), V(0.3, 0.2, 1), 14, 7, 34), set: (t, d) => { const big = sstep(0.8, 2, t); return <><Floor y={-3} c="#2a0c0c" />
   <G s={1 + 0.5 * big}><Sph s={[1.4, 1.0, 1.0]} c="#8a5a30" />{Array.from({length: 30}).map((_, i) => { const a = i * 2.4, b = Math.acos(1 - 2 * (i + 0.5) / 30); const x = Math.sin(b) * Math.cos(a), y = Math.cos(b), z = Math.sin(b) * Math.sin(a); return <Cyl key={i} p={[x * 1.4, y * 1, z * 1]} r={[Math.atan2(z, y), 0, -Math.atan2(x, y)]} s={[0.04, 0.2 + 0.6 * big, 0.04]} c="#5a3418" />; })}</G>
   <Cone p={[3.6, 0.2, 0]} r={[0, 0, Math.PI / 2]} s={[1, 2, 1]} c="#e03030" e="#c01010" ei={0.7} /></>; }},
 {bg: ['#1a3a6a', '#081028'], cam: d => crane(B(d, 0.35, 6), V(5, -1, 8), V(-4, 3, 8), V(0, 0, 0), V(0, 0.4, 0), 40), set: (t, d) => <><Floor y={-3} c="#0a1a38" />
   <Cap p={[0, 0, 0]} r={[0, 0, Math.PI / 2]} s={[1.8, 6, 1.8]} c="#e8b48f" />{Array.from({length: 6}).map((_, i) => <G key={i} p={[-2 + i * 0.8, 0.9, 0]}><Hair x={0} z={0} up={0.9} len={0.35} /></G>)}
   <Swarm n={30} t={t} f={(i, tt) => { const r = rng(i + 8); const u = (tt * 0.7 + r()) % 1; return [lerp(-6, 6, u), (r() - 0.3) * 3, (r() - 0.5) * 3 + 1, 0.07 + r() * 0.07]; }} c="#cfe8ff" e="#8fc8ff" /></>},
 {bg: ['#4a2a6a', '#12081c'], cam: d => orbit(B(d, 0.2, 7), V(0, 0, 0), 7, 5, 0.2, 2.6, 0.8, 1.6, 38), set: (t, d) => <><Floor y={-3} c="#160a2a" />
   <Sph p={[0, 0, 0]} s={1.2} c="#e8b48f" /><Sph p={[-1.2, 0, 0]} s={[0.25, 0.45, 0.2]} c="#e8b48f" /><Sph p={[1.2, 0, 0]} s={[0.25, 0.45, 0.2]} c="#e8b48f" />
   <Swarm n={16} t={t} f={(i, tt) => { const a = i * 0.5 + tt * 0.9; const rr = 2.2 + 0.3 * Math.sin(tt + i); return [Math.cos(a) * rr, Math.sin(a * 1.6) * 1.2, Math.sin(a) * rr, 0.14]; }} c="#ffd24a" e="#ff9a00" geo="box" /></>},
];
export default sc;
