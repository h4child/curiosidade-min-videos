import React from 'react';
import * as C from './common';
const {B, V, Box, Sph, Cyl, Cone, Tor, Cap, Plane, G, Swarm, Floor, Glow, Arrow, Water, Finger, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, whipPan, still, mixc, clamp, lerp, sstep, rng} = C;
type SceneDef = C.SceneDef;
const Chain: React.FC<{p: [number, number, number]; u: number; r?: [number, number, number]; c?: string; n?: number}> = ({p, u, r, c = '#4aa3ff', n = 9}) => <G p={p} r={r}>
  {Array.from({length: n}).map((_, i) => { const a = (i / n) * Math.PI * 2 * 1.5; const coil: [number, number, number] = [Math.cos(a) * 0.45, Math.sin(a) * 0.45, (i - n / 2) * 0.05]; const line: [number, number, number] = [(i - n / 2) * 0.36, Math.sin(i * 1.3) * 0.12, 0];
    return <Sph key={i} p={[lerp(coil[0], line[0], u), lerp(coil[1], line[1], u), lerp(coil[2], line[2], u)]} s={0.17} c={c} e={c} ei={0.3} />; })}</G>;
const BG: [string, string] = ['#2a4a6a', '#0a1428'];
const sc: SceneDef[] = [
 {bg: ['#5a3a1a', '#1a0f08'], cam: d => dolly(B(d, 0.3), V(4, 6, 9), V(1.5, 3.6, 5), V(0, 0, 0), 42), set: (t, d) => { const h = sstep(0.8, d - 0.6, t); return <><Floor y={-0.1} c="#2a2a30" />
   <Cyl p={[0, 0.05, 0]} s={[3.2, 0.14, 3.2]} c="#22232a" m={0.2} /><Cyl p={[0, 0.2, 0]} s={[2.6, 0.12, 2.6]} c={mixc('#cfe8f4', '#fffdf5', h)} o={lerp(0.45, 1, h)} ro={0.2} /><Sph p={[0, 0.4, 0]} s={[0.9, 0.5, 0.9]} c="#f6b81a" ro={0.3} /></>; }},
 {bg: BG, cam: d => orbit(B(d, 0.2, 3), V(0, 0, 0), 9, 6, 0.3, 2.5, 1, 1.6, 38), set: (t, d) => <><Floor y={-3} c="#0c1a30" />
   {Array.from({length: 7}).map((_, i) => { const r = rng(i + 2); return <G key={i} p={[(r() - 0.5) * 6, (r() - 0.5) * 4 + Math.sin(t + i) * 0.2, (r() - 0.5) * 3]} r={[0, t * 0.3 + i, 0]}><Chain p={[0, 0, 0]} u={0} /></G>; })}</>},
 {bg: ['#6a1a1a', '#1c0808'], cam: d => truck(B(d, 0.25, 4), V(-6, 1, 7), V(6, 1, 7), V(0, 0, 0), 38), set: (t, d) => { const u = sstep(0.3, d - 0.4, t); return <><Floor y={-3} c="#2a0c0c" />
   <Chain p={[0, 0, 0]} u={u} n={14} /><Glow p={[0, 0, 2]} c="#ff6a2a" i={2 + 3 * u} />
   <Box p={[0, -2.2, 0]} s={[5, 0.3, 2]} c="#ff5a1a" e="#ff3a00" ei={1.4 * u + 0.2} /></>; }},
 {bg: ['#3a2a6a', '#10082a'], cam: d => crane(B(d, 0.3, 5), V(5, -2, 8), V(-3, 4, 8), V(0, 0, 0), V(0, 0.4, 0), 40), set: (t, d) => <><Floor y={-3} c="#140a2c" />
   {Array.from({length: 16}).map((_, i) => { const r = rng(i + 9); return <G key={i} p={[(r() - 0.5) * 5, (r() - 0.5) * 4, (r() - 0.5) * 2]} r={[r() * 3, r() * 3, r() * 3]}><Chain p={[0, 0, 0]} u={1} c="#c9a0ff" n={8} /></G>; })}</>},
 {bg: ['#1a2a4a', '#080e1c'], cam: d => tilt(B(d, 0.3, 6), V(5, 1, 7), V(0, 3, 0), V(0, -2, 0), 40), set: (t, d) => <><Floor y={-3} c="#0a1226" />
   <Box p={[0, 0, 0]} s={[3.6, 4.4, 1.6]} c="#c9a0ff" o={0.4} />
   <Sph p={[-4, 3, 0]} s={0.5} c="#fff7a0" e="#ffeb40" ei={2} />
   <Swarm n={26} t={t} f={(i, tt) => { const r = rng(i + 3); const u = (tt * 0.6 + r()) % 1; if (i < 8) return [lerp(-3.7, -0.5, u), lerp(2.8, 0.5, u), 0, 0.07]; const a = r() * 6.28; const e = (tt * 0.5 + r()) % 1; return [Math.cos(a) * e * 5, Math.sin(a) * e * 5, (r() - 0.5) * 2, 0.06 * (1 - e)]; }} c="#fff7a0" e="#ffeb40" /></>},
 {bg: ['#4a3a2a', '#160e08'], cam: d => dutch(B(d, 0.5, 8), V(5, 2, 9), V(0, 0.3, 0), -0.18, 0.12, 42), set: (t, d) => <><Floor y={-1} c="#1c1208" />
   <Sph p={[0, 0.6, 0]} s={[1.8, 1.1, 1.8]} c="#fffdf5" ro={0.7} /><Sph p={[0, 0.9, 0]} s={0.75} c="#f6b81a" /><Box p={[0, 0, 0]} s={[6, 0.1, 4]} c="#e8e0d0" /></>},
 {bg: ['#5a1a1a', '#1c0808'], cam: d => dollyZoom(B(d, 0.1), V(0, 0, 0), V(0.4, 0.2, 1), 14, 7, 34), set: (t, d) => <><Floor y={-3} c="#2a0c0c" />
   <Chain p={[0, 0, 0]} u={1} c="#c9a0ff" n={14} /><Arrow p={[-1.6, 1.8, 0]} dir={[1, 0, 0]} len={3.2} c="#44aaff" />
   <G p={[0, 1.8, 0.3]}><Box r={[0, 0, Math.PI / 4]} s={[0.3, 1.6, 0.2]} c="#e23a3a" e="#e23a3a" /><Box r={[0, 0, -Math.PI / 4]} s={[0.3, 1.6, 0.2]} c="#e23a3a" e="#e23a3a" /></G></>},
];
export default sc;
