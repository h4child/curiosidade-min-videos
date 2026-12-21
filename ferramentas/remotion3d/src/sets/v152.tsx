import React from 'react';
import {SceneDef, B, V, Box, Sph, Cyl, Tor, Cap, G, Swarm, Floor, Plane, Glow, Water, Finger, SKIN, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, clamp, lerp, sstep, rng} from './common';
const BG: [string, string] = ['#3b6fb0', '#0f2144'];
const sc: SceneDef[] = [
 {bg: BG, cam: d => dolly(B(d, 0.3), V(5, 1.2, 11), V(2.5, 1.2, 7.5), V(0, 0.2, 0), 42),
  set: (t, d) => <>
   <Floor c="#12284f" y={-4} /><Water t={t} rip={[[0, 0, 1.2], [0, 0, 2.6], [0, 0, 4]]} />
   <Finger p={[0, lerp(3.2, -0.6, sstep(0, 2.2, t)), 0]} w={0} />
  </>},
 {bg: BG, cam: d => orbit(B(d, 0.15), V(0, -0.2, 0), 10, 7.5, 0.2, 2.6, 1.0, 2.0, 40),
  set: (t, d) => <>
   <Floor c="#12284f" y={-4} /><Water t={t} rip={[[0, 0, 0.5]]} />
   <Finger p={[0, -0.6, 0]} w={sstep(0.5, d - 0.5, t)} />
   <Finger p={[1.4, -0.6, 0.2]} w={sstep(0.7, d - 0.5, t)} /><Finger p={[-1.4, -0.6, 0.2]} w={sstep(0.9, d - 0.5, t)} />
  </>},
 {bg: ['#6a3a6a', '#1c1030'], cam: d => truck(B(d, 0.25, 3), V(-7, 1, 10), V(7, 1.6, 10), V(0.8, 0.3, 0), 38),
  set: (t, d) => { const k = 1 + 0.35 * sstep(0.3, 2.2, t) * (1 - sstep(2.6, 3.4, t));
   return <><Floor c="#241838" y={-1.5} />
   <Sph p={[0, 0.5, 0]} s={[1.2 * k, 1.2 * k, 1.2 * k]} c="#e7a77f" ro={0.7} o={1 - sstep(2.6, 3.4, t) * 0.7} />
   <G p={[0, 0.5, 1.5]} s={1 + 0.1 * Math.sin(t * 8)}><Box r={[0, 0, Math.PI / 4]} s={[0.25, 1.6, 0.2]} c="#e23a3a" e="#e23a3a" /><Box r={[0, 0, -Math.PI / 4]} s={[0.25, 1.6, 0.2]} c="#e23a3a" e="#e23a3a" /></G>
   <Finger p={[2.2, -0.3, 0]} w={sstep(2.8, 4, t)} r={[0, 0, 0.2]} /></>; }},
 {bg: ['#18304f', '#080f20'], cam: d => crane(B(d, 0.2, 5), V(7, 6, 9), V(4.5, -0.5, 8.5), V(0, 1, 0), V(0, -0.2, 0), 40),
  set: (t, d) => { const c = 1 - 0.55 * sstep(1, 3.5, t);
   return <><Floor c="#0b1730" y={-3} />
   <Cap p={[0, 0, 0]} s={[1.2, 3.2, 1.2]} c="#e8b48f" o={0.25} />
   <Cyl p={[0, 0, 0]} s={[0.28 * c, 3.4, 0.28 * c]} c="#d42a3a" e="#aa1020" ei={0.5} />
   <Cyl p={[0.38, 0, 0]} s={[0.05, 4, 0.05]} c="#ffdc4d" e="#ffdc4d" />
   <Swarm n={7} t={t} f={(i, tt) => { const u = (tt * 0.6 + i / 7) % 1; return [0.38, lerp(2, -1.5, u), 0, 0.12]; }} c="#ffee77" e="#ffcc00" />
   <Glow p={[0.5, 0, 1]} c="#ffcc44" i={2} /></>; }},
 {bg: ['#2d3444', '#0c0f18'], cam: d => dutch(B(d, 0.5, 8), V(6, 1.8, 9), V(0, 0.8, 0), -0.18, 0.12, 46),
  set: (t, d) => { const sp = t * 4;
   return <><Floor c="#1a1f2e" y={0} /><Plane p={[0, 0.02, 0]} s={[12, 12, 1]} c="#27456e" o={0.5} ro={0.1} />
   <G p={[-1.4, 0.8, 0]} r={[0, 0, -sp]}><Cyl r={[Math.PI / 2, 0, 0]} s={[0.8, 0.9, 0.8]} c="#111" ro={0.9} />{[0, 1, 2, 3, 4, 5, 6, 7].map(k => <Box key={k} r={[0, 0, k * Math.PI / 4]} p={[Math.cos(k * Math.PI / 4) * 0.8, Math.sin(k * Math.PI / 4) * 0.8, 0]} s={[0.12, 0.35, 0.95]} c="#222" />)}</G>
   <Finger p={[1.3, 0.9, 0]} w={1} r={[0, 0, 0]} />
   <Swarm n={20} t={t} f={(i, tt) => { const r = rng(i + 3); const u = (tt * 0.9 + r()) % 1; return [-1.4 + (r() - 0.5) * 0.4 + (u * 1.8 - 0.3) * (i % 2 ? 1 : -1) * 0.8, 0.1 + 1.0 * u * (1 - u) * 4, (r() - 0.5) * 1.6, 0.06]; }} c="#9bd0ff" e="#6fb6ff" /></>; }},
 {bg: ['#3b6fb0', '#0f2144'], cam: d => pan(B(d, 0.4, 2), V(0, 1.4, 11), V(-1.8, 0.5, 0), V(1.8, 0.5, 0), 40),
  set: (t, d) => { const fall = clamp((t - 0.8) / 1.6); const my = lerp(1.2, -1.6, fall * fall);
   return <><Floor c="#12284f" y={-2} /><Water t={t} depth={3} size={12} y={2.6} />
   <Finger p={[-1.8, 0.3, 0]} w={0} s={0.9} /><Sph p={[-1.35 + fall * 0.5, my, 0.5]} s={0.28} c="#e24a8a" m={0.6} ro={0.2} />
   <Finger p={[1.8, 0.3, 0]} w={1} s={0.9} /><Sph p={[2.25, 1.0 + Math.sin(t * 6) * 0.01, 0.5]} s={0.28} c="#e24a8a" m={0.6} ro={0.2} /></>; }},
 {bg: ['#2a4a7a', '#0a1428'], cam: d => dollyZoom(B(d, 0.1), V(0, 0.3, 0), V(0.4, 0.2, 1), 14, 8, 36),
  set: (t, d) => <><Floor c="#10203d" y={-2} /><Finger p={[0, 0, 0]} w={1} s={1.2} r={[0, 0.6 * Math.sin(t * 0.8), 0]} /><Glow p={[1.5, 2, 3]} c="#ffe2b0" i={3} /></>},
];
export default sc;
