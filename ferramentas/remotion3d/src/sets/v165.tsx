import React from 'react';
import * as C from './common';
const {B, V, Box, Sph, Cyl, Cone, Tor, Cap, Plane, G, Swarm, Floor, Glow, Arrow, Water, Finger, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, whipPan, still, mixc, clamp, lerp, sstep, rng} = C;
type SceneDef = C.SceneDef;
const Person: React.FC<{p: [number, number, number]; col?: string; flip?: boolean}> = ({p, col = '#4a78c8', flip}) => <G p={p} r={[0, flip ? Math.PI : 0, 0]}>
  <Sph p={[0, 2, 0]} s={0.6} c="#e8b48f" /><Box p={[0.15, 2.05, 0.5]} s={[0.35, 0.1, 0.05]} c="#222" /><Cap p={[0, 0.5, 0]} s={[1.3, 1.6, 0.8]} c={col} />
  <Box p={[-0.85, 0.6, 0.3]} s={[0.25, 1.2, 0.25]} c="#e23a3a" /><Box p={[0.85, 0.6, 0.3]} s={[0.25, 1.2, 0.25]} c="#e8b48f" /></G>;
const BG: [string, string] = ['#2a3a6a', '#0a0f22'];
const Mirror: React.FC<{p?: [number, number, number]}> = ({p = [0, 1, 0]}) => <G p={p}><Box s={[7, 5.5, 0.15]} c="#bfe0ff" o={0.35} ro={0.05} /><Box p={[0, 0, -0.05]} s={[7.3, 5.8, 0.08]} c="#d4a73a" /></G>;
const sc: SceneDef[] = [
 {bg: BG, cam: d => dolly(B(d, 0.3), V(4, 2, 12), V(1, 1.2, 8), V(0, 1, 0), 42), set: (t, d) => <><Floor y={-1.5} c="#141a30" /><Mirror /><Person p={[0, -0.8, 3]} flip /><Person p={[0, -0.8, -0.9]} flip={false} col="#8ab0ff" /></>},
 {bg: ['#5a2a2a', '#180808'], cam: d => truck(B(d, 0.25, 3), V(-7, 3, 9), V(7, 3, 9), V(0, 0.5, 0), 38), set: (t, d) => <><Floor y={-1.5} c="#240c0c" /><Mirror />
   <Person p={[0, -0.8, 3]} flip /><Person p={[0, -0.8, -0.9]} col="#8ab0ff" /></>},
 {bg: ['#1a3a5a', '#08101c'], cam: d => crane(B(d, 0.3, 5), V(6, 2, 8), V(-1, 8, 8), V(0, 0, 0), V(0, 0, 1), 40), set: (t, d) => { const u = sstep(0.4, d - 0.4, t); return <><Floor y={-1} c="#0c1a30" />
   <Box p={[0, 0.5, 0]} s={[6, 0.15, 0.15]} c="#bfe0ff" e="#8fc8ff" ei={1} /><Plane p={[0, 0.5, 0]} r={[0, 0, 0]} s={[6, 3, 1]} c="#bfe0ff" o={0.2} />
   <Sph p={[-1.2, 0.5, 2.5 - u * 5]} s={0.5} c="#e23a3a" /><Sph p={[-1.2, 0.5, -2.5 + u * 5]} s={0.5} c="#e23a3a" o={0.5} />
   <Arrow p={[1.8, 0.5, 2.5]} dir={[0, 0, -1]} len={1.6} c="#ffcc33" /><Box p={[1.6, 0.5, 0]} s={[0.12, 0.12, 5]} c="#ffcc33" e="#ffcc33" /></>; }},
 {bg: BG, cam: d => pan(B(d, 0.4, 6), V(0, 3, 9), V(-3, 1, 0), V(3, 1, 0), 40), set: (t, d) => <><Floor y={-1.5} c="#141a30" /><Mirror p={[0, 1, 0]} />
   <Person p={[-1.6, -0.8, 2.6]} flip /><Person p={[-1.6, -0.8, -0.9]} col="#8ab0ff" /><Arrow p={[0.6, 1.2, 1.5]} dir={[0, 0, 1]} len={1.6} /></>},
 {bg: ['#3a2a5a', '#0e0820'], cam: d => orbit(B(d, 0.2, 7), V(0, 1.5, 0), 9, 7, 0.4, 2.2, 1.5, 2.5, 40), set: (t, d) => { const sp = sstep(0.5, d - 0.5, t) * Math.PI; return <><Floor y={-1.5} c="#140c2a" />
   <G p={[-1.5, 1, 1]}><Person p={[0, -1.8, 0]} col="#4a78c8" /></G><G p={[1.5, 1, -1]} r={[0, Math.PI - sp, 0]}><Person p={[0, -1.8, 0]} col="#8ab0ff" /></G></>; }},
 {bg: ['#1a4a4a', '#081414'], cam: d => tilt(B(d, 0.3, 8), V(4, 1, 8), V(0, 2, 0), V(0, -1, 0), 40), set: (t, d) => <><Floor y={-1.5} c="#0c2020" />
   <Box p={[-1.8, 0, 0]} s={[3, 4, 0.08]} c="#f6f6f0" /><Box p={[-1.8, 0.6, 0.06]} s={[1.6, 0.35, 0.02]} c="#222" /><Box p={[1.8, 0, 0]} s={[3, 4, 0.08]} c="#f6f6f0" /><Box p={[1.8, 0.6, 0.06]} s={[-1.6, 0.35, 0.02]} c="#222" /></>},
 {bg: BG, cam: d => dollyZoom(B(d, 0.1), V(0, 1, 0), V(0.3, 0.2, 1), 14, 8, 34), set: (t, d) => <><Floor y={-1.5} c="#141a30" /><Mirror p={[0, 1, 0]} /><Person p={[0, -0.8, 3]} flip /><Person p={[0, -0.8, -0.9]} col="#8ab0ff" />
   <Arrow p={[2.4, 0.5, 2]} dir={[0, 0, -1]} len={1.6} /></>},
];
export default sc;
