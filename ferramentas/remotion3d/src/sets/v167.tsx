import React from 'react';
import * as C from './common';
const {B, V, Box, Sph, Cyl, Cone, Tor, Cap, Plane, G, Swarm, Floor, Glow, Arrow, Water, Finger, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, whipPan, still, mixc, clamp, lerp, sstep, rng} = C;
type SceneDef = C.SceneDef;
const Tip: React.FC<{spin: number; ink?: number}> = ({spin, ink = 1}) => <G>
  <Cone p={[0, 1.6, 0]} r={[Math.PI, 0, 0]} s={[1.3, 2.2, 1.3]} c="#aab2c0" o={0.55} />
  <Cyl p={[0, 3.6, 0]} s={[0.7, 2, 0.7]} c="#2a4ad0" o={0.5} /><Cyl p={[0, 3.6, 0]} s={[0.55, 1.9, 0.55]} c="#1a2a8a" e="#1a2aa0" ei={0.3} />
  <G p={[0, 0.55, 0]} r={[spin, 0, spin * 0.5]}><Sph s={0.5} c="#d8dde6" m={0.9} ro={0.2} /><Box p={[0.2, 0.2, 0.3]} s={[0.12, 0.12, 0.12]} c="#e23a3a" /></G></G>;
const Paper: React.FC<{y?: number; len?: number}> = ({y = 0.0, len = 8}) => <Box p={[0, y, 0]} s={[len, 0.1, 5]} c="#f6f6f0" />;
const BG: [string, string] = ['#2a3a7a', '#0a0f2a'];
const sc: SceneDef[] = [
 {bg: BG, cam: d => dolly(B(d, 0.3), V(3, 3, 8), V(0.8, 1.3, 4.4), V(0, 0.8, 0), 42), set: (t, d) => <><Floor y={-0.1} c="#141a40" /><Paper /><G r={[0, 0, -0.2]}><Tip spin={t * 4} /></G><Box p={[2.5, 0.2, 0]} s={[0.4, 0.4, 0.4]} c="#fff" ro={0.2} /></>},
 {bg: ['#1a3a6a', '#08101e'], cam: d => orbit(B(d, 0.2, 3), V(0, 1, 0), 7, 4.5, 0.2, 2.4, 1, 1.6, 38), set: (t, d) => <><Floor y={-2} c="#0a1226" /><G s={1.6} p={[0, -1, 0]}><Tip spin={t * 3} /></G></>},
 {bg: ['#3a2a6a', '#10082a'], cam: d => truck(B(d, 0.25, 4), V(-6, 2, 6), V(6, 2, 6), V(0, 0.8, 0), 38), set: (t, d) => { const x = lerp(-3, 3, sstep(0, d, t)); return <><Floor y={-0.1} c="#141a40" /><Paper />
   <G p={[x, 0.5, 0]}><Tip spin={-x * 4} /></G><Box p={[(x - 3) / 2 - 0.0, 0.07, 0]} s={[x + 3, 0.06, 0.12]} c="#2a4ad0" e="#2a4ad0" ei={0.6} /></>; }},
 {bg: ['#1a3a6a', '#08101e'], cam: d => crane(B(d, 0.3, 5), V(5, -2, 8), V(-3, 4, 8), V(0, 0.5, 0), V(0, 1.5, 0), 40), set: (t, d) => <><Floor y={-2} c="#0a1226" />
   <Cyl p={[0, 0.5, 0]} s={[0.7, 2.4, 0.7]} c="#2a4ad0" o={0.5} /><Sph p={[0, -0.9, 0]} s={0.6} c="#d8dde6" />
   <Swarm n={14} t={t} f={(i, tt) => { const u = (tt * 0.5 + i / 14) % 1; return [0, lerp(1.7, -0.7, u), 0, 0.18]; }} c="#2a4ad0" e="#1a2aff" /></>},
 {bg: ['#4a2a2a', '#180808'], cam: d => tilt(B(d, 0.3, 6), V(4, 1, 7), V(0, -2, 0), V(0, 2, 0), 40), set: (t, d) => <><Floor y={-2} c="#240c0c" />
   <Cyl p={[0, 0.5, 0]} s={[1.2, 5, 1.2]} c="#2a4ad0" o={0.3} /><Cyl p={[0, 2.2, 0]} s={[1.0, 1.4, 1.0]} c="#1a2a8a" e="#1a2aa0" ei={0.2} /><Cyl p={[0, 0.0, 0]} s={[1.0, 0.5, 1.0]} c="#3a3a5a" />
   <Box p={[0, -1.5, 0]} s={[0.1, 0.1, 0.1]} c="#fff" /></>},
 {bg: ['#5a3a1a', '#180f05'], cam: d => dutch(B(d, 0.4, 7), V(5, 2, 9), V(0, 0.5, 0), -0.16, 0.12, 42), set: (t, d) => <><Floor y={-0.1} c="#241808" /><Paper len={14} />
   <Box p={[-5, 0.1, 0]} s={[8, 0.04, 0.1]} c="#2a4ad0" /><Box p={[0, 0.1, 0.8]} s={[4, 0.04, 0.1]} c="#2a4ad0" /></>},
 {bg: ['#1a4a4a', '#081414'], cam: d => dollyZoom(B(d, 0.1), V(0, 2, 0), V(0.4, 0.2, 1), 14, 7, 34), set: (t, d) => <><Floor y={-2} c="#0c2020" />
   <Cyl p={[0, 2, 0]} s={[1.0, 4, 1.0]} c="#2a4ad0" o={0.45} /><Box p={[0.5, 3, 0.52]} s={[0.12, 0.12, 0.05]} c="#111" />
   <Swarm n={10} t={t} f={(i, tt) => { const u = (tt * 0.6 + i / 10) % 1; return [0.6 - u * 0.2, 3.5 - u * 2.5, 0.8, 0.08]; }} c="#dff0ff" e="#9fd0ff" /></>},
];
export default sc;
