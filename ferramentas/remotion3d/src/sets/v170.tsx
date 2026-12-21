import React from 'react';
import * as C from './common';
const {B, V, Box, Sph, Cyl, Cone, Tor, Cap, Plane, G, Swarm, Floor, Glow, Arrow, Water, Finger, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, whipPan, still, mixc, clamp, lerp, sstep, rng} = C;
type SceneDef = C.SceneDef;
const Toilet: React.FC<{lvl: number; flush?: number; t?: number}> = ({lvl, flush = 0, t = 0}) => <G>
  <Box p={[0, 3.6, -1.6]} s={[3.4, 2.4, 1.0]} c="#f4f6fa" o={0.35} /><Box p={[0, 3.6 - 1.2 + lvl * 2.2 / 2, -1.6]} s={[3.2, lvl * 2.2, 0.8]} c="#3aa0f0" o={0.55} />
  <Cyl p={[0, 3.0, -1.6]} s={[0.4, 1.2, 0.4]} c="#d84a3a" o={0.8} /><Sph p={[1.1, 3.6 - 1.0 + lvl * 2.2, -1.6]} s={0.3} c="#f0c840" />
  <Cyl p={[0, 0.6, 0]} s={[1.7, 1.4, 1.7]} c="#f4f6fa" o={0.7} /><Cyl p={[0, 0.5, 0]} s={[1.5, 1.0, 1.5]} c="#3aa0f0" o={0.45} />
  <Tor p={[0, -0.6, -0.4]} r={[0, 0, 0]} s={[0.9, 0.9, 0.9]} tube={0.28} c="#f4f6fa" o={0.8} />
  <Swarm n={18} t={t} f={(i, tt) => { const u = (tt * 1.2 + i / 18) % 1; return [Math.sin(i * 2) * 0.6, lerp(1.2, -1.2, u), Math.cos(i * 2) * 0.6, 0.13 * flush]; }} c="#9bd0ff" e="#5fb0ff" /></G>;
const BG: [string, string] = ['#2a5a6a', '#0a1a22'];
const sc: SceneDef[] = [
 {bg: BG, cam: d => dolly(B(d, 0.3), V(6, 4, 13), V(2.5, 3, 8.5), V(0, 2, 0), 42), set: (t, d) => <><Floor y={-1.4} c="#12303a" /><Toilet lvl={1} /><Box p={[0, 5.2, -0.8]} s={[0.8, 0.3, 0.5]} c="#c8ccd6" /></>},
 {bg: ['#1a3a6a', '#08101e'], cam: d => orbit(B(d, 0.2, 3), V(0, 3.4, -1.6), 8, 5, 0.2, 2.4, 0.6, 1.4, 38), set: (t, d) => <><Floor y={-1.4} c="#0a1a30" /><Toilet lvl={1 - 0.0} /></>},
 {bg: ['#2a5a6a', '#0a1a22'], cam: d => crane(B(d, 0.3, 4), V(6, 0, 10), V(-3, 6, 10), V(0, 1.5, 0), V(0, 3, 0), 40), set: (t, d) => { const f = sstep(0.4, 1.2, t); return <><Floor y={-1.4} c="#12303a" /><Toilet lvl={1 - 0.75 * f} flush={f} t={t} /></>; }},
 {bg: ['#5a3a1a', '#180f05'], cam: d => truck(B(d, 0.25, 5), V(-7, 1, 8), V(7, 1, 8), V(0, 0.5, 0), 38), set: (t, d) => <><Floor y={-1.4} c="#241808" /><G s={1.5}><Tor p={[0, 0, 0]} s={[1.2, 1.2, 1.2]} tube={0.3} c="#f4f6fa" o={0.8} /><Tor p={[1.8, 0.8, 0]} s={[1.2, 1.2, 1.2]} tube={0.3} c="#f4f6fa" o={0.8} /><Cyl p={[0.9, 0.5, 0]} r={[0, 0, 1.0]} s={[0.3, 1.6, 0.3]} c="#f4f6fa" o={0.8} /></G></>},
 {bg: ['#6a2a1a', '#1c0a05'], cam: d => tilt(B(d, 0.3, 6), V(5, 1, 8), V(0, -1, 0), V(0, 3, 0), 40), set: (t, d) => <><Floor y={-1.4} c="#2a1008" /><Toilet lvl={0.3} flush={1} t={t} />
   <Arrow p={[1.8, 1.2, 0.5]} dir={[0, -1, 0]} len={1.6} c="#ffcc33" /></>},
 {bg: ['#1a4a3a', '#08140e'], cam: d => dutch(B(d, 0.4, 7), V(6, 2, 11), V(0, 1.5, 0), -0.16, 0.12, 42), set: (t, d) => <><Floor y={-1.4} c="#0c2018" /><Toilet lvl={0.3} />
   <Sph p={[0, 0.9, 0]} s={0.45} c="#ffffff" o={0.7} /><Swarm n={8} t={t} f={(i, tt) => { const u = (tt * 0.5 + i / 8) % 1; return [Math.sin(i) * 0.5, 1.2 + u * 2.4, Math.cos(i) * 0.5, 0.1]; }} c="#ffffff" /></>},
 {bg: BG, cam: d => dollyZoom(B(d, 0.1), V(0, 3, -1), V(0.4, 0.2, 1), 20, 11, 34), set: (t, d) => { const u = sstep(0, d, t); return <><Floor y={-1.4} c="#12303a" /><Toilet lvl={0.3 + 0.7 * u} /></>; }},
];
export default sc;
