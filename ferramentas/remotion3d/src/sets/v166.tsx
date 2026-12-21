import React from 'react';
import * as C from './common';
const {B, V, Box, Sph, Cyl, Cone, Tor, Cap, Plane, G, Swarm, Floor, Glow, Arrow, Water, Finger, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, whipPan, still, mixc, clamp, lerp, sstep, rng} = C;
type SceneDef = C.SceneDef;
const Wm: React.FC<{p: [number, number, number]; s?: number}> = ({p, s = 1}) => <G p={p} s={s}><Sph s={0.4} c="#d8403a" /><Sph p={[0.38, -0.2, 0]} s={0.22} c="#ffffff" /><Sph p={[-0.38, -0.2, 0]} s={0.22} c="#ffffff" /></G>;
const Glass: React.FC<{oil?: number}> = ({oil = 0.45}) => <G>
  <Cyl p={[0, 0, 0]} s={[1.9, 5, 1.9]} c="#cfe8f8" o={0.22} ro={0.05} />
  <Cyl p={[0, -1.1, 0]} s={[1.85, 2.7 * (1 - oil), 1.85]} c="#3aa0f0" o={0.55} /><Cyl p={[0, -1.1 + (2.7 * (1 - oil)) / 2 + (2.7 * oil) / 2, 0]} s={[1.85, 2.7 * oil, 1.85]} c="#f0c840" o={0.6} /></G>;
const BG: [string, string] = ['#3a4a2a', '#0c1408'];
const sc: SceneDef[] = [
 {bg: BG, cam: d => dolly(B(d, 0.3), V(5, 2, 11), V(2, 0.6, 7), V(0, 0, 0), 42), set: (t, d) => <><Floor y={-2.6} c="#1c2a12" /><Glass /></>},
 {bg: ['#1a3a6a', '#08101e'], cam: d => orbit(B(d, 0.2, 3), V(0, 0, 0), 10, 6, 0.3, 2.4, 1, 1.8, 38), set: (t, d) => <><Floor y={-3} c="#0a1226" />
   {Array.from({length: 7}).map((_, i) => { const r = rng(i + 3); return <Wm key={i} p={[(r() - 0.5) * 3 + Math.sin(t + i) * 0.1, (r() - 0.5) * 3, (r() - 0.5) * 2]} s={1.2} />; })}
   <Arrow p={[-1.4, 0, 1.6]} dir={[1, 0.2, 0]} len={1.6} /></>},
 {bg: ['#5a3a1a', '#180f05'], cam: d => truck(B(d, 0.25, 4), V(-7, 1, 8), V(7, 1, 8), V(0, 0, 0), 38), set: (t, d) => <><Floor y={-3} c="#241808" />
   {Array.from({length: 9}).map((_, i) => <Sph key={i} p={[-2.4 + i * 0.6, 0.3 * Math.sin(i * 2.1), 0]} s={0.34} c="#f0c840" />)}<Sph p={[2.6, 0.3, 0]} s={0.5} c="#f0c840" />
   <G p={[0, -1.7, 0]}><Wm p={[-1, 0, 0]} s={0.5} /><Wm p={[1, 0, 0]} s={0.5} /></G></>},
 {bg: ['#1a3a6a', '#08101e'], cam: d => crane(B(d, 0.3, 5), V(5, -2, 8), V(-3, 4, 8), V(0, 0, 0), V(0, 0.4, 0), 40), set: (t, d) => <><Floor y={-3} c="#0a1226" />
   {Array.from({length: 11}).map((_, i) => <Wm key={i} p={[-2.2 + (i % 4) * 1.5, -1.5 + Math.floor(i / 4) * 1.3, 0]} s={0.9} />)}
   <Sph p={[2.4, 2.2, 0]} s={0.9} c="#f0c840" /><Arrow p={[1.2, 1.8, 0]} dir={[1, 0.4, 0]} len={1.6} /></>},
 {bg: ['#3a4a2a', '#0c1408'], cam: d => tilt(B(d, 0.3, 6), V(5, 1, 9), V(0, -2, 0), V(0, 2, 0), 40), set: (t, d) => { const u = sstep(0.4, d - 0.4, t); return <><Floor y={-2.6} c="#1c2a12" /><Glass oil={0.4} />
   <Cyl p={[0, -0.1 + 0.4, 0]} s={[1.88, 0.05, 1.88]} c="#fff" o={0.35} /><Swarm n={5} t={t} f={(i, tt) => [Math.sin(i * 2.5) * 0.7, -1.5 + (i * 0.5 + tt * 0.6 * (1 + i * 0.1)) % 3, Math.cos(i * 2.5) * 0.7, 0.25]} c="#f0c840" /></>; }},
 {bg: ['#5a3a1a', '#180f05'], cam: d => dutch(B(d, 0.5, 8), V(6, 2, 10), V(0, 0, 0), -0.16, 0.12, 42), set: (t, d) => <><Floor y={-2.6} c="#241808" /><Glass oil={0.4} />
   <Swarm n={30} t={t} f={(i, tt) => { const r = rng(i + 3); const u = (tt * 0.25 + r()) % 1; return [(r() - 0.5) * 1.6, lerp(-1.6, 0.2, u) + (i % 2 ? 1.2 * (1 - u) : 0), (r() - 0.5) * 1.6, 0.1 + 0.1 * (i % 3)]; }} c="#f0c840" /></>},
 {bg: ['#4a1a4a', '#180818'], cam: d => dollyZoom(B(d, 0.1), V(0, 0, 0), V(0.4, 0.2, 1), 14, 7, 34), set: (t, d) => <><Floor y={-3} c="#1c0c1c" />
   <Sph s={1.6} c="#f0c840" /><Sph s={1.9} c="#3aa0f0" o={0.3} />{Array.from({length: 14}).map((_, i) => { const a = i * 2.4, b = Math.acos(1 - 2 * (i + 0.5) / 14); return <Sph key={i} p={[Math.sin(b) * Math.cos(a) * 1.9, Math.cos(b) * 1.9, Math.sin(b) * Math.sin(a) * 1.9]} s={0.22} c="#e0e0ff" e="#8080ff" ei={0.6} />; })}</>},
];
export default sc;
