import React from 'react';
import * as C from './common';
const {B, V, Box, Sph, Cyl, Cone, Tor, Cap, Plane, G, Swarm, Floor, Glow, Arrow, Water, Finger, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, whipPan, still, clamp, lerp, sstep, rng} = C;
type SceneDef = C.SceneDef;
const XS = [-1.4, -0.7, 0, 0.7, 1.4]; const LEN = [0.7, 1.0, 0.85, 1.1, 0.75];
const Lock: React.FC<{key_: number; keyX?: number; bad?: number; hi?: boolean; open?: number}> = ({key_, bad = -1, hi, open = 0}) => <G>
  <Box p={[0, 1.2, 0]} s={[4.4, 2.4, 1.4]} c="#7d8798" o={0.35} /><Box p={[0, -1.1, 0]} s={[4.4, 2.2, 1.4]} c="#3a78c8" o={0.35} />
  <Box p={[0, 0, 0.72]} s={[4.5, 0.05, 0.02]} c="#ffe14d" e="#ffe14d" ei={hi ? 2 : 0.8} />
  {XS.map((x, i) => { const top = i === bad ? 0.38 : lerp(-0.3 - 0.12 * (i % 3), 0, key_); const L = LEN[i];
    return <G key={i} p={[x, 0, 0]}><Box p={[0, top - L / 2, 0]} s={[0.4, L, 0.4]} c="#f0b73a" ro={0.3} /><Box p={[0, top + 0.45, 0]} s={[0.4, 0.9, 0.4]} c="#d8dde6" ro={0.3} />
      <Cyl p={[0, (top + 0.9 + 2.3) / 2, 0]} s={[0.1, 2.3 - top - 0.9, 0.1]} c="#e05a5a" /></G>; })}
  <G p={[(1 - key_) * -6.5, 0, 0]}><Box p={[0.2, -2.0, 0]} s={[4.4, 0.16, 0.3]} c="#e8c040" ro={0.3} />
    {XS.map((x, i) => <Box key={i} p={[x, (-2 - LEN[i]) / 2 + 0.05, 0]} s={[0.55, 2 - LEN[i], 0.3]} c="#e8c040" ro={0.3} />)}<Box p={[3.4, -2, 0]} s={[2.6, 0.9, 0.3]} c="#e8c040" /></G>
</G>;
const BG: [string, string] = ['#2c3a5a', '#0c1224'];
const sc: SceneDef[] = [
 {bg: BG, cam: d => dolly(B(d, 0.3), V(5, 2, 10), V(1.6, 0.6, 6), V(0, 0, 0), 40), set: (t, d) => <><Floor y={-3} c="#121a30" />
   <Box p={[0, 0, -0.6]} s={[7, 10, 0.4]} c="#7a4a2a" ro={0.8} /><Cyl p={[0, 0, 0]} r={[Math.PI / 2, 0, 0]} s={[1.2, 0.5, 1.2]} c="#e8c040" /><Box p={[0, -0.2, 0.28]} s={[0.15, 0.7, 0.04]} c="#111" /><Cyl p={[0, 0.15, 0.28]} s={[0.15, 0.04, 0.15]} r={[Math.PI / 2, 0, 0]} c="#111" /></>},
 {bg: BG, cam: d => truck(B(d, 0.2, 2), V(-8, 1, 11), V(8, 1, 11), V(0, 0, 0), 38), set: (t, d) => <><Floor y={-3} c="#121a30" /><Lock key_={0} /></>},
 {bg: ['#4a2a2a', '#180c0c'], cam: d => dutch(B(d, 0.35, 3), V(6, 1, 10), V(0, 0, 0), 0.12, -0.12, 40), set: (t, d) => <><Floor y={-3} c="#241010" /><Lock key_={0} hi /><Box p={[0, 0.6, 1]} s={[3, 0.5, 0.1]} c="#ff3b3b" o={0.0} /></>},
 {bg: BG, cam: d => crane(B(d, 0.3, 5), V(8, -2, 11), V(-5, 3, 11), V(0, -0.5, 0), V(0, 0.4, 0), 40), set: (t, d) => <><Floor y={-3} c="#121a30" /><Lock key_={sstep(0.3, d - 0.6, t)} /></>},
 {bg: ['#26503a', '#0a1a12'], cam: d => orbit(B(d, 0.2, 6), V(0, 0, 0.5), 10, 7, -0.5, 0.7, 0.4, 1.0, 38), set: (t, d) => <><Floor y={-3} c="#0a2016" /><Lock key_={1} hi /><Glow p={[0, 0, 2]} c="#7fffb0" i={3} /></>},
 {bg: BG, cam: d => pan(B(d, 0.4, 8), V(0, 0.5, 8), V(-2, 0, 0), V(2, 0, 0), 40), set: (t, d) => { const o = sstep(0.4, 1.4, t); return <><Floor y={-3} c="#121a30" />
   <G r={[0, 0, 0]}><Cyl r={[Math.PI / 2, 0, o * 1.4]} s={[1.3, 1, 1.3]} c="#e8c040" /><Box p={[-2.2, 0, 0]} r={[0, 0, o * 1.4]} s={[2.6, 0.4, 0.5]} c="#8a93a3" /></G>
   <Box p={[2.8 - o * 1.4, 0, -0.4]} s={[1.0, 2.0, 0.8]} c="#7a4a2a" /></>; }},
 {bg: ['#4a2a2a', '#180c0c'], cam: d => dollyZoom(B(d, 0.1), V(0, 0, 0), V(0.4, 0.3, 1), 16, 9, 34), set: (t, d) => <><Floor y={-3} c="#241010" /><Lock key_={1} bad={2} hi /></>},
];
export default sc;
