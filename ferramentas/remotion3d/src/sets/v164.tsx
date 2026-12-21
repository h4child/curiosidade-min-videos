import React from 'react';
import * as C from './common';
const {B, V, Box, Sph, Cyl, Cone, Tor, Cap, Plane, G, Swarm, Floor, Glow, Arrow, Water, Finger, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, whipPan, still, mixc, clamp, lerp, sstep, rng} = C;
type SceneDef = C.SceneDef;
const Code: React.FC<{p?: [number, number, number]; s?: number; scan?: number}> = ({p, s = 1, scan = -1}) => { const W = [1, 2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2, 1, 1, 3, 2, 1, 1, 2, 1, 3, 1]; let x = -2.6; const bars: React.ReactNode[] = [];
  W.forEach((w, i) => { const wd = w * 0.07; if (i % 2 === 0) bars.push(<Box key={i} p={[x + wd / 2, 0, 0.03]} s={[wd, 2.0, 0.04]} c="#111" />); x += wd + 0.03; });
  return <G p={p} s={s}><Box s={[5.6, 2.8, 0.06]} c="#f6f6f0" />{bars}{scan >= 0 && <Box p={[-2.6 + scan * 5.2, 0, 0.12]} s={[0.06, 2.6, 0.06]} c="#ff2a2a" e="#ff0000" ei={3} />}</G>; };
const BG: [string, string] = ['#3a2a5a', '#0e0820'];
const sc: SceneDef[] = [
 {bg: BG, cam: d => dolly(B(d, 0.3), V(4, 2, 10), V(1, 0.6, 6), V(0, 0, 0), 42), set: (t, d) => <><Floor y={-3} c="#140c2a" /><Code scan={(t * 0.8) % 1} /><Box p={[0, 2.8, 1.2]} s={[3, 0.9, 1]} c="#2a2d36" /><Glow p={[0, 2, 2]} c="#ff3030" i={3} /></>},
 {bg: ['#1a3a6a', '#08101e'], cam: d => truck(B(d, 0.25, 4), V(-6, 1, 7), V(6, 1, 7), V(0, 0, 0), 38), set: (t, d) => <><Floor y={-3} c="#0a1226" /><Code s={1.5} /></>},
 {bg: ['#5a1a1a', '#1a0808'], cam: d => orbit(B(d, 0.2, 5), V(0, 0, 0), 8, 5, 0.1, 1.2, 0.5, 1.2, 38), set: (t, d) => <><Floor y={-3} c="#240c0c" /><Code s={1.2} scan={sstep(0, d, t)} />
   <Swarm n={18} t={t} f={(i, tt) => { const u = (tt * 0.9 + i / 18) % 1; const x = -2.6 + ((i * 0.77) % 5.2); const bar = (i * 7) % 3 === 0; return [x, 0.2 + u * 2.4, 0.6 + (bar ? 0 : 0.6), bar ? 0.0001 : 0.07]; }} c="#ffd0d0" e="#ff6a6a" /></>},
 {bg: ['#1a3a5a', '#08101c'], cam: d => crane(B(d, 0.3, 5), V(5, -2, 8), V(-3, 4, 8), V(0, 0, 0), V(0, 0.4, 0), 40), set: (t, d) => <><Floor y={-3} c="#0c1a30" />
   {Array.from({length: 24}).map((_, i) => { const on = (Math.floor(t * 4) + i * 7) % 5 > 1; return <Box key={i} p={[-3.4 + i * 0.3, 0, 0]} s={[0.22, on ? 2.4 : 0.5, 0.22]} c={on ? '#fff' : '#223'} e={on ? '#aad0ff' : undefined} ei={on ? 1.4 : 0} />; })}</>},
 {bg: ['#2a4a2a', '#08140a'], cam: d => tilt(B(d, 0.3, 6), V(5, 1, 8), V(0, -2, 0), V(0, 2, 0), 40), set: (t, d) => <><Floor y={-3} c="#0c200e" />
   <Box p={[0, -1.5, 0]} s={[4.4, 2.6, 0.5]} c="#2a2d36" /><Box p={[0, -1.2, 0.3]} s={[3.8, 1.4, 0.04]} c="#1a2a4a" e="#2a60c0" ei={0.8} />
   <Box p={[0, 1.5, 0]} s={[3.4, 1.6, 0.4]} c="#e8ecf4" /><Box p={[0, 1.5, 0.22]} s={[2.4, 0.9, 0.04]} c="#fff4c0" e="#ffcc33" ei={0.8} /></>},
 {bg: ['#4a3a1a', '#160f05'], cam: d => dutch(B(d, 0.4, 7), V(5, 2, 10), V(0, 0, 0), -0.16, 0.12, 42), set: (t, d) => <><Floor y={-3} c="#241a08" />
   <Code p={[-2.4, 2, 0]} s={0.9} /><Box p={[2.2, -1, 0]} s={[4, 4.5, 0.5]} c="#15161c" /><Box p={[2.2, -1, 0.28]} s={[3.5, 4, 0.04]} c="#1a4a2a" e="#2ad06a" ei={0.5} />
   <Arrow p={[-0.5, 1.6, 0.5]} dir={[1, -0.6, 0]} len={2.2} c="#ffcc33" /></>},
 {bg: BG, cam: d => dollyZoom(B(d, 0.1), V(0, 0, 0), V(0.4, 0.2, 1), 14, 7, 34), set: (t, d) => <><Floor y={-3} c="#140c2a" /><Code s={1.3} />
   <Box p={[2.4, -1.5, 0.1]} s={[0.12, 0.7, 0.06]} c="#2ad06a" e="#2ad06a" ei={1.5} /><Box p={[2.5, -1.5, 0.1]} s={[0.12, 0.7, 0.06]} c="#ff4a4a" o={0.0} /></>},
];
export default sc;
