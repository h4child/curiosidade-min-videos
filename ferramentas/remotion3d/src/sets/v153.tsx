import React from 'react';
import {SceneDef, B, V, Box, Sph, Cyl, Tor, G, Floor, Arrow, Glow, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, clamp, lerp, sstep, rng} from './common';
const Zip: React.FC<{sy: number; k?: number; ghost?: boolean}> = ({sy, k = 1, ghost}) => {
  const n = 24;
  return <G s={k}>
    <Box p={[-0.7, 0, -0.08]} s={[0.9, 7.6, 0.08]} c="#2b4a9a" ro={0.9} /><Box p={[0.7, 0, -0.08]} s={[0.9, 7.6, 0.08]} c="#2b4a9a" ro={0.9} />
    {Array.from({length: n}).map((_, i) => { const y = -3.5 + i * 0.3; const side = i % 2 ? 1 : -1; const op = sstep(0, 1.2, y - sy);
      const x = side * (0.19 + 0.55 * op); return <G key={i} p={[x, y, 0]} r={[0, 0, -side * op * 0.35]}>
        <Box s={[0.34, 0.26, 0.18]} c="#d8dde6" m={0.9} ro={0.25} /><Sph p={[-side * 0.17, 0, 0]} s={[0.1, 0.1, 0.1]} c="#d8dde6" m={0.9} ro={0.25} /></G>; })}
    <G p={[0, sy, 0.12]}><Box s={[0.9, 0.85, 0.34]} c="#aab2c0" m={0.95} ro={0.2} /><Box p={[0, 0.1, 0.22]} s={[0.55, 0.9, 0.12]} c="#8a93a3" m={0.95} ro={0.2} /><Tor p={[0, -0.6, 0.35]} s={[0.3, 0.45, 0.3]} tube={0.08} c="#e2e6ee" m={0.95} ro={0.2} /></G>
  </G>;
};
const BG: [string, string] = ['#2b3a67', '#0e1226'];
const sc: SceneDef[] = [
 {bg: BG, cam: d => dolly(B(d, 0.25), V(3, 1, 13), V(1, 1.2, 7), V(0, 0.4, 0), 40), set: (t, d) => <><Floor y={-4.5} c="#161b33" /><Zip sy={lerp(-2.5, 2, sstep(0, d, t))} /></>},
 {bg: ['#3b2b67', '#120e26'], cam: d => truck(B(d, 0.2, 2), V(-4, 3, 5), V(4, 3, 5), V(0, 2.4, 0), 36), set: (t, d) => <><Floor y={-4.5} c="#161b33" /><Zip sy={-3} k={1.4} /></>},
 {bg: ['#1f4a4a', '#08141a'], cam: d => orbit(B(d, 0.15, 3), V(0, 0, 0), 5, 3.2, 0.4, 2.4, 0.8, 1.6, 38), set: (t, d) => <><Floor y={-3} c="#0e2228" />
   <G s={1.8}><Box s={[1.4, 1.4, 0.7]} c="#aab2c0" o={0.35} m={0.9} ro={0.2} />
   <Box p={[-0.35, 0.25, 0]} r={[0, 0, -0.4]} s={[0.25, 1.2, 0.3]} c="#ffcc33" e="#ffaa00" ei={0.4} /><Box p={[0.35, 0.25, 0]} r={[0, 0, 0.4]} s={[0.25, 1.2, 0.3]} c="#ffcc33" e="#ffaa00" ei={0.4} />
   <Box p={[0, -0.45, 0]} s={[0.3, 0.8, 0.3]} c="#ff6677" e="#ff2244" ei={0.4} />
   <Sph p={[-0.35 + 0.35 * sstep(0.5, 3, t) * (1 - sstep(3, 4, t)) * 0, 1.0 - sstep(0.4, 3.2, t) * 1.0, 0]} s={0.12} c="#fff" e="#fff" /></G></>},
 {bg: BG, cam: d => crane(B(d, 0.3, 4), V(4, -2, 8), V(-3, 4, 8), V(0, -1, 0), V(0, 1, 0), 40), set: (t, d) => <><Floor y={-4.5} c="#161b33" /><Zip sy={lerp(-3, 2.5, sstep(0.3, d - 0.3, t))} /><Arrow p={[1.6, -2, 0]} dir={[0, 1, 0]} len={1.5} /></>},
 {bg: ['#4a2b43', '#170e18'], cam: d => tilt(B(d, 0.3, 5), V(3, 0, 8), V(0, 2, 0), V(0, -2, 0), 40), set: (t, d) => <><Floor y={-4.5} c="#161b33" /><Zip sy={lerp(2.5, -3, sstep(0.3, d - 0.3, t))} /><Arrow p={[1.6, 2, 0]} dir={[0, -1, 0]} len={1.5} c="#44ddff" /></>},
 {bg: ['#512b2b', '#180e0e'], cam: d => dutch(B(d, 0.5, 6), V(4, 1, 9), V(0, 0.5, 0), -0.2, 0.15, 42), set: (t, d) => { const j = Math.sin(t * 30) * 0.03; return <><Floor y={-4.5} c="#161b33" /><Zip sy={4.2} k={1.3} />
   <Arrow p={[-0.7 + j, 0, 0.3]} dir={[-1, 0, 0]} len={2.3} /><Arrow p={[0.7 - j, 0, 0.3]} dir={[1, 0, 0]} len={2.3} /></>; }},
 {bg: BG, cam: d => dollyZoom(B(d, 0.1), V(0, 0.5, 0), V(0.3, 0.1, 1), 16, 8, 34), set: (t, d) => <><Floor y={-4.5} c="#161b33" /><Zip sy={lerp(-2, 2.5, (Math.sin(t * 1.4) + 1) / 2)} /><Glow p={[2, 3, 4]} c="#bcd0ff" i={3} /></>},
];
export default sc;
