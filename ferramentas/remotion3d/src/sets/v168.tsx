import React from 'react';
import * as C from './common';
const {B, V, Box, Sph, Cyl, Cone, Tor, Cap, Plane, G, Swarm, Floor, Glow, Arrow, Water, Finger, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, whipPan, still, mixc, clamp, lerp, sstep, rng} = C;
type SceneDef = C.SceneDef;
const Lungs: React.FC<{dia: number; glote?: number}> = ({dia, glote = 1}) => <G>
  <Sph p={[-1.4, 1.2, 0]} s={[1.3, 1.9, 1.0]} c="#f0a0b0" o={0.9} /><Sph p={[1.4, 1.2, 0]} s={[1.3, 1.9, 1.0]} c="#f0a0b0" o={0.9} />
  <Cyl p={[0, 3.6, 0]} s={[0.35, 2.2, 0.35]} c="#e8c0c0" o={0.8} />
  <Cyl p={[0, 4.6, 0]} s={[0.55, 0.12, 0.55 * glote]} c={glote < 0.5 ? '#e23a3a' : '#c07070'} />
  <Sph p={[0, -0.6 + dia * 0.9, 0]} s={[3.4, 0.5, 1.5]} c="#c0304a" e="#801028" ei={0.3} /></G>;
const BG: [string, string] = ['#3a2a5a', '#0e0820'];
const sc: SceneDef[] = [
 {bg: BG, cam: d => dolly(B(d, 0.3), V(4, 3, 14), V(1.5, 3, 9), V(0, 2, 0), 42), set: (t, d) => <><Floor y={-2} c="#140c2a" /><Lungs dia={0.5 + 0.5 * Math.sin(t * 2)} /></>},
 {bg: ['#5a2a3a', '#180810'], cam: d => orbit(B(d, 0.2, 3), V(0, 1.5, 0), 10, 6, 0.3, 2.4, 1, 3, 38), set: (t, d) => <><Floor y={-2} c="#240c14" /><Lungs dia={0.5 + 0.5 * Math.sin(t * 2.5)} />
   <Arrow p={[2.8, 0.2, 0.8]} dir={[0, 1, 0]} len={1.4} c="#ffcc33" /></>},
 {bg: ['#6a1a1a', '#1c0808'], cam: d => truck(B(d, 0.25, 4), V(-7, 2, 8), V(7, 2, 8), V(0, 1.5, 0), 38), set: (t, d) => { const sp = Math.max(0, Math.sin(t * 9)) * (t > 0.5 ? 1 : 0); return <><Floor y={-2} c="#2a0c0c" /><Lungs dia={0.2 + sp} />
   <Swarm n={10} t={t} f={(i, tt) => { const u = (tt * 0.9 + i / 10) % 1; return [(i % 2 - 0.5) * 0.4, lerp(6, 3.6, u), 0, 0.12]; }} c="#cfe8ff" e="#9fd0ff" /></>; }},
 {bg: ['#6a1a4a', '#1c0818'], cam: d => crane(B(d, 0.3, 5), V(5, 0, 8), V(-2, 5, 8), V(0, 2, 0), V(0, 4.4, 0), 40), set: (t, d) => { const g = Math.sin(t * 6) > 0 ? 1 : 0.1; return <><Floor y={-2} c="#240c1c" /><Lungs dia={0.6} glote={g} />
   <Box p={[1.4, 4.6, 0]} s={[1.4, 0.2, 0.2]} c="#ffcc33" o={0.0} /></>; }},
 {bg: ['#2a2a6a', '#0a0a2a'], cam: d => tilt(B(d, 0.3, 6), V(4, 2, 8), V(0, 0, 0), V(0, 5, 0), 40), set: (t, d) => { const k = Math.floor(t * 3) % 2; return <><Floor y={-2} c="#10102a" /><Lungs dia={0.2 + k * 0.7} glote={k ? 0.1 : 1} />
   <G p={[0, 7, 0]} s={1.4}><Box p={[0, 0, 0]} s={[2.6, 1.0, 0.2]} c="#ffffff" /><Box p={[0, 0, 0.2]} s={[2.0, 0.5, 0.05]} c="#2a4ad0" /></G></>; }},
 {bg: ['#5a3a1a', '#180f05'], cam: d => dutch(B(d, 0.4, 7), V(6, 2, 12), V(0, 2, 0), -0.14, 0.12, 42), set: (t, d) => <><Floor y={-2} c="#241808" /><Lungs dia={0.5} />
   <Cyl p={[5, 1.5, 0]} s={[0.8, 2.4, 0.8]} c="#e8c040" o={0.9} /><Swarm n={14} t={t} f={(i, tt) => { const u = (tt * 0.5 + i / 14) % 1; return [5 + Math.sin(i * 2) * 0.4, 2.8 + u * 2, Math.cos(i * 2) * 0.4, 0.09]; }} c="#fff" /></>},
 {bg: BG, cam: d => dollyZoom(B(d, 0.1), V(0, 2, 0), V(0.4, 0.2, 1), 20, 11, 34), set: (t, d) => <><Floor y={-2} c="#140c2a" /><Lungs dia={0.5 + 0.5 * Math.sin(t * 1.2)} />
   <Swarm n={12} t={t} f={(i, tt) => { const u = (tt * 0.4 + i / 12) % 1; return [(i % 2 ? 1 : -1) * 1.2, 0.5 + u * 3, 0.9, 0.1]; }} c="#cfe8ff" e="#9fd0ff" /></>},
];
export default sc;
