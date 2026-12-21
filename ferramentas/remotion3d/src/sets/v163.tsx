import React from 'react';
import * as C from './common';
const {B, V, Box, Sph, Cyl, Cone, Tor, Cap, Plane, G, Swarm, Floor, Glow, Arrow, Water, Finger, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, whipPan, still, mixc, clamp, lerp, sstep, rng} = C;
type SceneDef = C.SceneDef;
const Phone: React.FC<{p?: [number, number, number]; r?: [number, number, number]; s?: number; hot?: number; chip?: number}> = ({p, r, s = 1, hot = 0, chip = 0}) => <G p={p} r={r} s={s}>
  <Box s={[2.6, 5, 0.3]} c="#20222a" ro={0.4} /><Box p={[0, 0, 0.17]} s={[2.4, 4.7, 0.02]} c={mixc('#101830', '#3a2a50', hot)} o={0.85} />
  <Box p={[0, -0.7, 0]} s={[1.6, 2.2, 0.32]} c={mixc('#4aa3ff', '#ff6a2a', hot)} e={mixc('#2060d0', '#ff3a00', hot)} ei={0.5 + hot * 1.5} o={0.85} />
  <Box p={[0, 1.4, 0]} s={[0.8, 0.8, 0.32]} c="#3a3f4a" e="#ff3a00" ei={chip * 2} /></G>;
const BG: [string, string] = ['#2a4a7a', '#0a1428'];
const sc: SceneDef[] = [
 {bg: BG, cam: d => dolly(B(d, 0.3), V(5, 3, 10), V(2, 1.4, 6.5), V(0, 0, 0), 42), set: (t, d) => { const h = sstep(0, d, t); return <><Floor y={-3} c="#12203c" />
   <Cyl p={[0, -2.6, 0]} s={[2.2, 0.2, 2.2]} c="#e8ecf4" /><Phone p={[0, 0, 0]} r={[0, 0.5, 0]} hot={h} /><Glow p={[0, -2, 1]} c="#ff6a2a" i={h * 4} d={9} />
   <Cyl p={[2, -2.4, 1]} r={[0, 0, 1.2]} s={[0.1, 3, 0.1]} c="#e8ecf4" /></>; }},
 {bg: ['#1a3a5a', '#08101c'], cam: d => orbit(B(d, 0.2, 3), V(0, 0, 0), 11, 7, 0.3, 2.5, 1, 1.8, 38), set: (t, d) => <><Floor y={-4} c="#0c1a30" />
   {[-1.6, 0, 1.6].map((y, i) => <Box key={i} p={[0, y, 0]} s={[5, 0.2, 2.6]} c={i === 1 ? '#aab2c0' : '#ffb04a'} o={0.7} />)}
   <Swarm n={20} t={t} f={(i, tt) => { const r = rng(i + 1); const u = Math.sin(tt * 0.9 + r() * 6) * 0.5 + 0.5; return [(r() - 0.5) * 4.4, lerp(-1.4, 1.4, u), (r() - 0.5) * 2.2, 0.14]; }} c="#4aa3ff" e="#2a80ff" /></>},
 {bg: ['#5a2a1a', '#180a05'], cam: d => truck(B(d, 0.25, 4), V(-8, 1.5, 7), V(8, 1.5, 7), V(0, 0, 0), 38), set: (t, d) => { const hot = sstep(0, d, t); return <><Floor y={-3} c="#240e08" />
   <Cyl p={[0, 0, 0]} r={[0, 0, Math.PI / 2]} s={[0.6, 13, 0.6]} c={mixc('#c8ccd6', '#ff6a2a', hot)} e={mixc('#000000', '#ff3a00', hot)} ei={hot * 2} />
   <Swarm n={40} t={t} f={(i, tt) => { const r = rng(i + 2); const u = (tt * 1.2 + r()) % 1; return [lerp(-6, 6, u), (r() - 0.5) * 0.7, (r() - 0.5) * 0.7, 0.12]; }} c="#fff7a0" e="#ffdd00" /></>; }},
 {bg: ['#4a2a1a', '#160a05'], cam: d => crane(B(d, 0.3, 5), V(5, -2, 8), V(-3, 4, 8), V(0, 0, 0), V(0, 0.4, 0), 40), set: (t, d) => <><Floor y={-3} c="#240e08" />
   {Array.from({length: 7}).map((_, i) => <Box key={i} p={[i % 2 ? 1.2 : -1.2, 2.5 - i * 0.8, 0]} s={[2.6, 0.18, 0.18]} c="#ff6a2a" e="#ff3a00" ei={1.6} />)}
   <Swarm n={20} t={t} f={(i, tt) => { const r = rng(i + 4); const u = (tt * 0.5 + r()) % 1; return [(r() - 0.5) * 3, -3 + u * 7, (r() - 0.5) * 2, 0.1 * (1 - u)]; }} c="#ff9a4a" e="#ff5a1a" /></>},
 {bg: ['#3a1a5a', '#10082a'], cam: d => tilt(B(d, 0.3, 6), V(5, 1, 8), V(0, -2, 0), V(0, 2, 0), 40), set: (t, d) => <><Floor y={-3} c="#140a2c" />
   <Phone r={[0, 0.4, 0]} hot={0.6} chip={0.5 + 0.5 * Math.sin(t * 5)} /><Glow p={[0, 1.4, 1.5]} c="#ff3a00" i={4} d={7} />
   <Sph p={[-3.4, 1.6, 0.4]} s={0.6} c="#5adf6a" e="#2fd058" ei={0.8} /></>},
 {bg: ['#1a4a3a', '#08140e'], cam: d => dutch(B(d, 0.4, 7), V(5, 2, 10), V(0, 0, 0), -0.16, 0.12, 42), set: (t, d) => { const h = sstep(0, d - 0.6, t); return <><Floor y={-3} c="#0c2018" />
   <Phone r={[0, 0.3, 0]} hot={h} /><Box p={[3.6, -0.8 - 1.4 * h * 0, 0]} s={[0.9, 3.6, 0.3]} c="#e8ecf4" o={0.5} /><Box p={[3.6, -2.6 + (3.6 * (1 - 0.6 * h)) / 2, 0.05]} s={[0.7, 3.6 * (1 - 0.6 * h), 0.3]} c={mixc('#5adf6a', '#ff6a2a', h)} e={mixc('#2fd058', '#ff3a00', h)} ei={0.6} /></>; }},
 {bg: ['#6a5a1a', '#1c1405'], cam: d => dollyZoom(B(d, 0.1), V(0, 0, 0), V(0.4, 0.2, 1), 14, 7, 34), set: (t, d) => <><Floor y={-3} c="#2a2008" />
   <Sph p={[4, 4, -2]} s={1.2} c="#fff08a" e="#ffd400" ei={2} /><Phone r={[0, 0.3, 0]} s={0.9} />
   <Box p={[0, 0, 0.3]} s={[2.9, 5.3, 0.5]} c="#6aa0ff" o={0.3} /><Box p={[0, 0, 1.2]} s={[0.1, 0.1, 0.1]} c="#fff" /></>},
];
export default sc;
