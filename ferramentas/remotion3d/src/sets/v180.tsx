import React from 'react';
import {SceneDef, B, V, Box, Sph, Cyl, Cone, Tor, G, Floor, Arrow, Glow, Swarm, dolly, orbit, truck, crane, tilt, dutch, dollyZoom, pan, clamp, lerp, sstep} from './common';
const RED = '#ff3b3b', WHITE = '#f4f6ff', BLUE = '#3b8bff';
/** bússola deitada no plano XZ; norte = -Z. theta = ângulo da ponta vermelha a partir do norte (rad, horário visto de cima) */
const Compass: React.FC<{theta: number; k?: number; hl?: number; magnet?: boolean; glass?: number}> = ({theta, k = 1, hl = 0, magnet, glass = 0.3}) => {
  const a = Math.PI / 2 - theta;
  return <G s={k}>
    <Cyl p={[0, -0.12, 0]} s={[2.5, 0.2, 2.5]} c="#33405e" ro={0.5} />
    <Cyl p={[0, 0.0, 0]} s={[2.25, 0.05, 2.25]} c="#c9d3e6" ro={0.9} />
    <Tor p={[0, 0.02, 0]} r={[Math.PI / 2, 0, 0]} s={2.3} tube={0.07} c="#c9a64a" ro={0.3} m={0.5} />
    {[0, 1, 2, 3].map(i => <G key={i} r={[0, i * Math.PI / 2, 0]}><Box p={[0, 0.05, -1.9]} s={[0.1, 0.02, 0.35]} c={i === 0 ? RED : '#222'} /></G>)}
    <Box p={[0, 0.06, -1.55]} s={[0.12, 0.02, 0.3]} c={RED} e={RED} ei={0.5} />
    <G r={[0, a, 0]} p={[0, 0.12, 0]}>
      <Cone p={[0.85, 0, 0]} r={[0, 0, -Math.PI / 2]} s={[0.26, 1.7, 0.1]} c={RED} e={RED} ei={0.35} seg={4} />
      <Cone p={[-0.85, 0, 0]} r={[0, 0, Math.PI / 2]} s={[0.26, 1.7, 0.1]} c={WHITE} seg={4} />
      {hl > 0 && <Sph p={[1.5, 0, 0]} s={0.35 + 0.1 * Math.sin(hl * 14)} c={RED} e={RED} ei={1.6} o={0.5} />}
      {magnet && <><Box p={[0.45, 0.02, 0]} s={[0.9, 0.12, 0.2]} c={RED} e={RED} ei={0.5} o={0.9} /><Box p={[-0.45, 0.02, 0]} s={[0.9, 0.12, 0.2]} c={BLUE} e={BLUE} ei={0.5} o={0.9} /></>}
    </G>
    <Cyl p={[0, 0.2, 0]} s={[0.1, 0.18, 0.1]} c="#d9d9d9" m={0.9} ro={0.2} />
    <Cyl p={[0, 0.3, 0]} s={[2.2, 0.03, 2.2]} c="#bfe6ff" o={glass} ro={0.05} />
  </G>;
};
/** linhas de campo dipolares animadas (tilt do eixo magnético em torno de Z) */
const Field: React.FC<{t: number; tiltA?: number; R?: number; show?: number}> = ({t, tiltA = 0.2, R = 1.6, show = 1}) => {
  const Ls = [1.7, 2.4, 3.3], az = 8, per = 28;
  return <G r={[0, 0, tiltA]}><Swarm n={Ls.length * az * per} t={t} c="#7ff0ff" e="#33ccff" f={(i, tt) => {
    const li = Math.floor(i / (az * per)), ai = Math.floor((i % (az * per)) / per), j = i % per;
    const L = Ls[li], lm = Math.acos(Math.sqrt(1.04 / L)) * 0.999; const s = ((j / per) + tt * 0.12) % 1;
    const lat = -lm + 2 * lm * s; const r = L * Math.cos(lat) ** 2 * R; const ph = ai * Math.PI * 2 / az;
    return [r * Math.cos(lat) * Math.cos(ph), r * Math.sin(lat) * 1, r * Math.cos(lat) * Math.sin(ph), 0.045 * show];
  }} /></G>;
};
const Earth: React.FC<{o?: number; R?: number; core?: boolean}> = ({o = 1, R = 1.6, core}) => <G>
  <Sph s={R} c="#2f78c8" o={o} ro={0.6} />
  <Sph p={[0.2, 0.5, 0.9]} s={[R * 0.25, R * 0.18, R * 0.12]} c="#4caf6a" o={o} />
  <Sph p={[-0.6, -0.3, 0.9]} s={[R * 0.22, R * 0.3, R * 0.12]} c="#4caf6a" o={o} />
  {core && <><Sph s={R * 0.62} c="#ff9a2e" e="#ff7a00" ei={0.5} o={0.55} /><Sph s={R * 0.28} c="#ffe08a" e="#ffd24a" ei={1} /></>}
</G>;
const BG: [string, string] = ['#14213f', '#070b18'];
const sc: SceneDef[] = [
 // 1 gancho: bússola, ponta vermelha em destaque, depois "dois nortes" em miniatura
 {real: {src:'c1.mp4',kind:'tip',track:'c1'}, bg: BG, cam: d => dolly(B(d, 0.2), V(3, 16, 11), V(1, 12, 8.5), V(0, 0, 0), 40), set: (t, d) => <><Floor y={-0.4} c="#0e1630" />
   <Compass theta={0.35 + 0.12 * Math.sin(t * 2) + 3 * (1 - sstep(0, 1.2, t))} k={1.2} hl={t} />
   <G p={[0, 0.1, -4.0]}><Sph s={0.28} c={WHITE} e={WHITE} ei={0.8} /><Arrow p={[-0.2, 0.4, 0]} dir={[0, 1, 0]} len={0.9} c="#ffffff" /></G></>},
 // 2 ímã dentro da agulha
 {real: {src:'c2.mp4',kind:'magnet',track:'c2'}, bg: ['#1f3a5f', '#08121f'], cam: d => orbit(B(d, 0.15, 2), V(0, 0.4, 0), 11, 8.5, 0.5, 2.0, 5.5, 4.4, 36), set: (t, d) => <><Floor y={-0.4} c="#0e1630" />
   <Compass theta={0.9 + 0.3 * Math.sin(t * 1.5) * Math.exp(-t * 0.5)} k={1.3} magnet glass={0.12} />
   <Sph p={[0, 0.5, 0]} s={0.2 + 0.05 * Math.sin(t * 8)} c="#ffe14d" e="#ffe14d" ei={1.5} o={0.6} /></>},
 // 3 ferro líquido no núcleo
 {bg: ['#3b1d12', '#0b0606'], cam: d => crane(B(d, 0.2, 3), V(8, 5, 12), V(-5, -1, 10.5), V(0, 0, 0), V(0, 0, 0), 40), set: (t, d) => <><Glow p={[0, 0, 3]} c="#ff8a3a" i={3} />
   <Earth o={0.22} R={2.2} core />
   <Swarm n={160} t={t} c="#ff8a3a" e="#ff5a00" f={(i, tt) => { const k = i / 160, th = k * 25 + tt * (0.9 + (i % 5) * 0.12) * (i % 2 ? 1 : -1), ph = Math.acos(1 - 2 * ((i * 0.618) % 1)); const rr = 1.0 + 0.3 * Math.sin(i + tt * 2); return [rr * Math.sin(ph) * Math.cos(th), rr * Math.cos(ph), rr * Math.sin(ph) * Math.sin(th), 0.07]; }} /></>},
 // 4 linhas do campo saindo de um polo e entrando no outro
 {real: {src:'c4.mp4',kind:'plain'}, bg: BG, cam: d => truck(B(d, 0.12, 4), V(-9, 2.5, 14), V(9, 2.5, 14), V(0, 0, 0), 38), set: (t, d) => <><Earth R={1.6} />
   <G r={[0, 0, 0.2]}><Cone p={[0, 2.35, 0]} s={[0.35, 0.8, 0.35]} c={BLUE} e={BLUE} ei={0.8} /><Cone p={[0, -2.35, 0]} r={[Math.PI, 0, 0]} s={[0.35, 0.8, 0.35]} c={RED} e={RED} ei={0.8} /></G>
   <Field t={t} /></>},
 // 5 agulha alinha com as linhas (bússola sobre a Terra, junto ao polo)
 {real: {src:'c5.mp4',kind:'tip',track:'c5'}, bg: ['#143a3a', '#061416'], cam: d => dolly(B(d, 0.15, 5), V(8, 6, 10), V(4, 4.6, 6.5), V(0, 1.6, 0), 40), set: (t, d) => <><Earth R={1.6} /><Field t={t} />
   <G p={[0, 1.65, 0]} r={[0.0, 0, 0]}><Compass k={0.55} theta={lerp(1.8, 0.0, sstep(0.3, 2.2, t)) + 0.04 * Math.sin(t * 6)} hl={t} /></G>
   <Arrow p={[-1.4, 2.6, 0]} dir={[1, 0, 0]} len={2.8} c="#7ff0ff" /></>},
 // 6 dois nortes: geográfico (branco) x magnético (vermelho), que se move
 {bg: ['#2b1d4a', '#0a0716'], cam: d => orbit(B(d, 0.15, 6), V(0, 0.9, 0), 14, 11, 0.4, 1.6, 2.2, 1.6, 38), set: (t, d) => { const drift = 0.38 + 0.07 * Math.sin(t * 1.2) + 0.02 * t; return <><Earth R={1.6} />
   <Cyl p={[0, 0, 0]} s={[0.04, 4.6, 0.04]} c={WHITE} e={WHITE} ei={0.5} /><Sph p={[0, 2.35, 0]} s={0.22} c={WHITE} e={WHITE} ei={1.4} />
   <G r={[0, 0, -drift]}><Cyl s={[0.04, 4.6, 0.04]} c={RED} e={RED} ei={0.5} /><Sph p={[0, 2.35, 0]} s={0.22 + 0.04 * Math.sin(t * 10)} c={RED} e={RED} ei={1.6} /></G>
   {Array.from({length: 10}).map((_, i) => { const a = -drift * (i / 9); return <Sph key={i} p={[-Math.sin(a) * 2.35 * -1, Math.cos(a) * 2.35, 0]} s={0.06} c="#ffe14d" e="#ffe14d" ei={1.2} />; })}
   <Arrow p={[2.0, 2.9, 0]} dir={[-1, -0.1, 0]} len={1.3} c="#ffe14d" /></>; }},
 // 7 declinação: vista de cima, ângulo entre os dois nortes
 {real: {src:'c7.mp4',kind:'decl',track:'c7'}, bg: ['#3a2a14', '#120c05'], cam: d => crane(B(d, 0.12, 7), V(4, 19, 11), V(-2, 16, 8.5), V(0, 0, 0), V(0, 0, -0.3), 40), set: (t, d) => { const decl = 0.5; const u = sstep(0.2, 1.8, t); return <><Floor y={-0.4} c="#2a2012" grid="#5a4630" />
   <Compass theta={decl * u} k={1.2} hl={t} />
   <Arrow p={[0, 0.3, 0]} dir={[0, 0, -1]} len={4.2} c="#ffffff" />
   {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const a = decl * u * i / 11; return <Sph key={i} p={[Math.sin(a) * 3.3, 0.35, -Math.cos(a) * 3.3]} s={0.07} c="#ffe14d" e="#ffe14d" ei={1.3} />; })}
   <G r={[0, -decl * u, 0]}><Arrow p={[0, 0.32, 0]} dir={[0, 0, -1]} len={4.2} c={RED} /></G></>; }},
 // 8 interferência: ímã/celular desvia a agulha
 {bg: ['#4a1a1a', '#120606'], cam: d => dutch(B(d, 0.25, 8), V(6, 15, 11), V(1.5, 0, 0), -0.12, 0.12, 42), set: (t, d) => { const m = sstep(0.4, 1.2, t); const th = lerp(0.2, 1.57, m) + (m > 0.9 ? 0.1 * Math.sin(t * 25) : 0); return <><Floor y={-0.4} c="#241010" />
   <Compass theta={th} k={1.2} />
   <G p={[lerp(5.5, 3.9, m), 0.2, 0]}><Box s={[1.1, 0.35, 2.2]} c="#222" ro={0.4} /><Box p={[0, 0.2, 0]} s={[0.95, 0.04, 2.05]} c="#3b8bff" e="#3b8bff" ei={0.5} />
     <Box p={[-0.2, 0.3, 0.5]} s={[0.4, 0.2, 0.4]} c={RED} e={RED} ei={0.8} /><Box p={[-0.2, 0.3, -0.5]} s={[0.4, 0.2, 0.4]} c={BLUE} e={BLUE} ei={0.8} /></G>
   <Sph p={[lerp(5.5, 3.9, m), 0.5, 0]} s={0.8 + 0.2 * Math.sin(t * 12)} c="#ff3b3b" e="#ff3b3b" ei={1.5} o={0.25} />
   <Arrow p={[3.6, 0.5, 0]} dir={[-1, 0, 0]} len={1.6} c="#ffe14d" /></>; }},
 // 9 conclusão: bússola pequena orbitando um núcleo vivo
 {real: {src:'c9.mp4',kind:'plain'}, bg: BG, cam: d => dollyZoom(B(d, 0.1, 9), V(0, 0, 0), V(0.3, 0.2, 1), 14, 8, 34), set: (t, d) => <><Glow p={[0, 0, 3]} c="#ffa050" i={3} /><Earth o={0.3} R={2.0} core /><Field t={t} R={2.0} />
   <G p={[Math.cos(t * 0.9) * 3.4, 0.6, Math.sin(t * 0.9) * 3.4]}><Compass theta={0.4} k={0.35} /></G></>},
 // 10 CTA: bússola grande girando devagar
 {real: {src:'c10.mp4',kind:'plain'}, bg: ['#1b2f55', '#08101f'], cam: d => whipLike(d), set: (t, d) => <><Floor y={-0.4} c="#0e1630" /><Compass theta={0.3 + 0.15 * Math.sin(t * 1.3)} k={1.3} hl={t} /></>},
];
function whipLike(d: number) { return dolly(B(d, 0.2, 10), V(-3, 15, 11), V(1, 13, 8.5), V(0, 0, 0), 40); }
export default sc;
