import React from 'react';
import * as THREE from 'three';
import {Shot, V, still, dolly, truck, pan, tilt, orbit, crane, dollyZoom, dutch, whipPan} from '../camera';
import {SceneDef} from '../Explainer';
import {Box, Sph, Cyl, Cone, Tor, Plane, Cap, G, Swarm, Floor, Glow, Vec} from '../lib';
import {clamp, lerp, sstep, rng} from '../util';
export * from '../lib'; export * from '../camera'; export * from '../util';
export type {SceneDef};
export const B = (d: number, hh = 0.2, seed = 1) => ({t0: 0, t1: d, handheld: hh, seed});
export const SKIN = '#e8b48f';
/** água translúcida com superfície e anéis de ondulação */
export const Water: React.FC<{t: number; size?: number; depth?: number; y?: number; rip?: Vec[]; c?: string}> = ({t, size = 10, depth = 4, y = 0, rip = [], c = '#3a9ae0'}) => <G p={[0, y, 0]}>
  <Box p={[0, -depth / 2, 0]} s={[size, depth, size]} c={c} o={0.35} ro={0.1} m={0.2} />
  <Plane p={[0, 0.01, 0]} s={[size, size, 1]} c="#8fd0ff" o={0.45} ro={0.05} />
  {rip.map(([x, z, t0], k) => { const u = (t - t0) % 1.6; const live = t > t0; const r = 0.2 + u * 1.3; return live ? <Tor key={k} p={[x, 0.03, z]} r={[Math.PI / 2, 0, 0]} s={r} tube={0.02} c="#ffffff" o={Math.max(0, 0.8 - u * 0.5)} e="#ffffff" ei={0.4} /> : null; })}
</G>;
/** dedo: cápsula vertical, com rugas (anéis) conforme w 0..1 */
export const Finger: React.FC<{p?: Vec; r?: Vec; s?: number; w?: number; tipUp?: boolean; col?: string}> = ({p = [0, 0, 0], r, s = 1, w = 0, col = SKIN}) => {
  const rings = 9;
  return <G p={p} r={r} s={s}>
    <Cap s={[0.9, 2.6, 0.9]} c={w > 0.3 ? '#d9a888' : col} ro={0.6} />
    {w > 0.02 && Array.from({length: rings}).map((_, k) => <Tor key={k} p={[0, -1.1 + k * 0.28, 0]} r={[Math.PI / 2, 0, 0]} s={[0.46 + 0.02 * (k % 2), 0.46 + 0.02 * (k % 2), 0.2 * w + 0.01]} tube={0.05 + 0.07 * w} c="#c8896b" ro={0.8} />)}
    <Box p={[0, 1.15, 0.44]} s={[0.42, 0.28, 0.06]} c="#f4dcc8" ro={0.4} />
  </G>;
};
export const Arrow: React.FC<{p: Vec; dir?: Vec; len?: number; c?: string; w?: number}> = ({p, dir = [1, 0, 0], len = 1.5, c = '#ff4d4d', w = 0.14}) => {
  const a = Math.atan2(dir[1], dir[0]);
  return <G p={p} r={[0, 0, a]}><Box p={[len / 2 - 0.2, 0, 0]} s={[len - 0.4, w, w]} c={c} e={c} ei={0.6} /><Cone p={[len - 0.1, 0, 0]} r={[0, 0, -Math.PI / 2]} s={[w * 2.2, 0.5, w * 2.2]} c={c} e={c} ei={0.6} /></G>;
};
export const mixc = (a: string, b: string, u: number) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), clamp(u)).getHexString();
