import React from 'react';
import {SceneDef, B, V, Box, Sph, Cyl, Cone, Tor, G, Floor, Swarm, Plane, Glow, Arrow, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, clamp, lerp, sstep, rng} from './common';
const Head: React.FC<{hot?: number; t: number; flow?: number}> = ({hot = 0, t, flow = 1}) => <G>
  <Cyl p={[0, 0, 0]} s={[1.4, 0.8, 1.4]} c="#f2f4f8" ro={0.3} /><Cyl p={[0, -0.5, 0]} s={[1.9, 0.25, 1.9]} c="#d8dde6" ro={0.3} />
  {Array.from({length: 18}).map((_, i) => { const a = i * 0.35; return <Cyl key={i} p={[Math.cos(a) * 0.7, -0.64, Math.sin(a) * 0.7]} s={[0.05, 0.08, 0.05]} c="#222" />; })}
  <Cyl p={[0, 1.2, 0]} s={[0.25, 1.6, 0.25]} c="#c8ccd6" m={0.8} />
  <Swarm n={34} t={t} f={(i, tt) => { const r = rng(i + 2); const u = (tt * flow * 0.9 + r()) % 1; const a = r() * 6.28; const rr = 0.25 + r() * 0.8; return [Math.cos(a) * rr * (0.4 + u), lerp(-0.7, -4.6, u * u), Math.sin(a) * rr * (0.4 + u), 0.06]; }} c={hot > 0.6 ? '#ffb27a' : '#9bd0ff'} e={hot > 0.6 ? '#ff7a2a' : '#5fb0ff'} />
</G>;
const Coil: React.FC<{hot: number}> = ({hot}) => <G>
  {Array.from({length: 10}).map((_, i) => <Tor key={i} p={[0, -0.25 + i * 0.0, 0]} r={[Math.PI / 2, 0, 0]} s={[0.25 + i * 0.07, 0.25 + i * 0.07, 1]} tube={0.025} c={`rgb(${Math.round(120 + 135 * hot)},${Math.round(70 + 20 * hot)},${Math.round(60 - 40 * hot)})`} e={hot > 0.2 ? '#ff5a1a' : undefined} ei={hot * 2.2} />)}
  {hot > 0.3 && <Glow p={[0, 0, 0]} c="#ff6a2a" i={hot * 5} d={6} />}
</G>;
const BG: [string, string] = ['#2f6f8f', '#0a2234'];
const sc: SceneDef[] = [
 {bg: BG, cam: d => dolly(B(d, 0.25), V(4, 0.5, 11), V(1.5, 0.5, 6), V(0, 0, 0), 42), set: (t, d) => <><Floor y={-5} c="#12334a" /><G p={[0, 2.5, 0]}><Head t={t} hot={1} /></G><Box p={[0, -5.2, 0]} s={[8, 0.2, 8]} c="#e8eef5" /></>},
 {bg: ['#5a2a2a', '#1a0a0e'], cam: d => orbit(B(d, 0.15, 3), V(0, 0, 0), 6, 3.5, 0.5, 2.6, 0.6, 1.2, 38), set: (t, d) => <><Floor y={-2} c="#2a1216" />
   <G p={[0, 0, 0]} s={2}><Cyl s={[1.4, 0.5, 1.4]} c="#f2f4f8" o={0.25} /><Coil hot={sstep(0.4, 2.2, t)} /></G></>},
 {bg: BG, cam: d => truck(B(d, 0.2, 4), V(-6, 1, 6), V(6, 0.5, 6), V(0, 0, 0), 38), set: (t, d) => <><Floor y={-3} c="#12334a" /><G s={2}><Cyl s={[1.4, 0.5, 1.4]} c="#f2f4f8" o={0.2} /><Coil hot={1} /></G>
   <Swarm n={30} t={t} f={(i, tt) => { const r = rng(i + 5); const u = (tt * 0.5 + r()) % 1; return [(r() - 0.5) * 3 * (0.4 + u), lerp(3.2, -1.2, u), (r() - 0.5) * 3 * (0.4 + u), 0.07]; }} c="#9bd0ff" e="#5fb0ff" /></>},
 {bg: ['#274a6a', '#0a1830'], cam: d => crane(B(d, 0.3, 5), V(5, -2, 7), V(-3, 3, 7), V(0, 0, 0), V(0, 0.5, 0), 40), set: (t, d) => { const push = sstep(0.8, 1.8, t); return <><Floor y={-3} c="#12334a" />
   <Cyl p={[-1.2, 0, 0]} s={[0.4, 3, 0.4]} r={[0, 0, Math.PI / 2]} c="#c8ccd6" m={0.8} /><Box p={[0.6, 0, 0]} s={[0.3, 2.4, 2.4]} c="#222" o={0.9} />
   <Cyl p={[0.2 + push * 0.5, 0, 0]} s={[0.9, 0.12, 0.9]} r={[0, 0, Math.PI / 2]} c="#e0763a" />
   <Box p={[1.6, 1.6, 0]} s={[1.6, 0.5, 1.3]} c={push > 0.5 ? '#4cd964' : '#555'} e={push > 0.5 ? '#2fd058' : undefined} ei={0.8} />
   <Swarm n={20} t={t} f={(i, tt) => { const u = (tt * 0.9 + i / 20) % 1; return [lerp(-3.5, -0.4, u), (rng(i)() - 0.5) * 0.4, (rng(i + 7)() - 0.5) * 0.4, 0.09]; }} c="#9bd0ff" e="#5fb0ff" /></>; }},
 {bg: ['#5a3a1a', '#1c0d08'], cam: d => dutch(B(d, 0.4, 6), V(5, 2, 8), V(0, 0, 0), 0.15, -0.15, 42), set: (t, d) => <><Floor y={-3} c="#2a1810" />
   <G s={1.6}><Cyl s={[1.4, 0.5, 1.4]} c="#f2f4f8" o={0.2} /><Coil hot={1} /></G>
   <Cyl p={[3.2, 2.0, 0]} s={[0.15, 0.15, 0.15]} c="#fff" />
   <Box p={[-3.2, 1.2, 0]} s={[2.2, 0.7, 0.4]} c="#d9a02a" e="#ffb020" ei={0.6} /><Arrow p={[-2.4, 0.2, 0]} dir={[1, 0, 0]} len={1.6} c="#ffcc33" /></>},
 {bg: ['#274a6a', '#0a1830'], cam: d => pan(B(d, 0.4, 7), V(0, 1, 10), V(-2.5, 0, 0), V(2.5, 0, 0), 40), set: (t, d) => <><Floor y={-4} c="#12334a" />
   {[-2.5, 2.5].map((x, k) => <G key={k} p={[x, 1.8, 0]} s={0.9}><Head t={t} hot={k === 0 ? 0.2 : 1} flow={k === 0 ? 2 : 0.5} /></G>)}</>},
 {bg: BG, cam: d => dollyZoom(B(d, 0.1), V(0, 0, 0), V(0.4, 0.2, 1), 14, 7, 34), set: (t, d) => <><Floor y={-2.4} c="#12334a" />
   <Cyl p={[0, 0, 0]} s={[1.3, 3, 1.3]} c="#f2f4f8" o={0.2} />
   <Cyl p={[0, -0.3, 0]} s={[0.35, 3.4, 0.35]} c="#4cd964" e="#2fd058" ei={0.8} /><Cyl p={[0.6, -0.3, 0]} s={[0.15, 3.4, 0.15]} c="#ffd54a" e="#ffb020" ei={0.5} />
   <Tor p={[0, -2.4, 0]} r={[Math.PI / 2, 0, 0]} s={[1.5, 1.5, 1]} tube={0.08} c="#4cd964" /></>},
];
export default sc;
