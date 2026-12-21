import React from 'react';
import * as THREE from 'three';
export type Vec = [number, number, number];
export type MP = {p?: Vec; r?: Vec; s?: number | Vec; c?: string; m?: number; ro?: number; e?: string; ei?: number; o?: number; seg?: number; flat?: boolean; ch?: React.ReactNode; side?: boolean};
const sc = (s?: number | Vec): Vec => (s === undefined ? [1, 1, 1] : typeof s === 'number' ? [s, s, s] : s);
const Mat: React.FC<MP> = ({c = '#cccccc', m = 0.1, ro = 0.5, e, ei = 1, o = 1, flat, side}) =>
  <meshStandardMaterial color={c} metalness={Math.min(m, 0.3)} roughness={ro} emissive={e ?? '#000'} emissiveIntensity={e ? ei : 0} transparent={o < 1} opacity={o} flatShading={flat} side={side ? THREE.DoubleSide : THREE.FrontSide} />;
const wrap = (geo: React.ReactNode) => (p: MP) => <mesh position={p.p} rotation={p.r} scale={sc(p.s)}>{geo}<Mat {...p} />{p.ch}</mesh>;
export const Box = wrap(<boxGeometry args={[1, 1, 1]} />);
export const Sph = (p: MP) => <mesh position={p.p} rotation={p.r} scale={sc(p.s)}><sphereGeometry args={[1, p.seg ?? 32, p.seg ?? 24]} /><Mat {...p} />{p.ch}</mesh>;
export const Cyl = (p: MP) => <mesh position={p.p} rotation={p.r} scale={sc(p.s)}><cylinderGeometry args={[1, 1, 1, p.seg ?? 40]} /><Mat {...p} />{p.ch}</mesh>;
export const Cone = (p: MP) => <mesh position={p.p} rotation={p.r} scale={sc(p.s)}><coneGeometry args={[1, 1, p.seg ?? 40]} /><Mat {...p} />{p.ch}</mesh>;
export const Tor = (p: MP & {tube?: number}) => <mesh position={p.p} rotation={p.r} scale={sc(p.s)}><torusGeometry args={[1, p.tube ?? 0.2, 20, 64]} /><Mat {...p} />{p.ch}</mesh>;
export const Plane = (p: MP) => <mesh position={p.p} rotation={p.r ?? [-Math.PI / 2, 0, 0]} scale={sc(p.s)}><planeGeometry args={[1, 1]} /><Mat {...{...p, side: true}} /></mesh>;
export const Cap = (p: MP) => <mesh position={p.p} rotation={p.r} scale={sc(p.s)}><capsuleGeometry args={[0.5, 1, 8, 24]} /><Mat {...p} />{p.ch}</mesh>;
export const G: React.FC<{p?: Vec; r?: Vec; s?: number | Vec; children?: React.ReactNode}> = ({p, r, s, children}) =>
  <group position={p} rotation={r} scale={sc(s)}>{children}</group>;

/** Nuvem de partículas animadas por f(i,t) -> [x,y,z,escala,(opcional) alpha] */
export const Swarm: React.FC<{n: number; t: number; f: (i: number, t: number) => [number, number, number, number]; c?: string; e?: string; geo?: 'sph' | 'box'}> =
({n, t, f, c = '#ffffff', e, geo = 'sph'}) => {
  const ref = React.useRef<THREE.InstancedMesh>(null);
  React.useLayoutEffect(() => {
    const im = ref.current!; const d = new THREE.Object3D();
    for (let i = 0; i < n; i++) { const [x, y, z, s] = f(i, t); d.position.set(x, y, z); d.scale.setScalar(Math.max(0.0001, s)); d.updateMatrix(); im.setMatrixAt(i, d.matrix); }
    im.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[undefined, undefined, n]} frustumCulled={false}>
    {geo === 'sph' ? <sphereGeometry args={[1, 10, 8]} /> : <boxGeometry args={[1, 1, 1]} />}
    <meshStandardMaterial color={c} emissive={e ?? '#000'} emissiveIntensity={e ? 1.2 : 0} roughness={0.5} />
  </instancedMesh>;
};

export const Floor: React.FC<{c?: string; y?: number; size?: number; grid?: string}> = ({c = '#2a2f45', y = 0, size = 200, grid}) =>
  <group>
    <mesh position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[size, size]} /><meshStandardMaterial color={c} roughness={0.85} metalness={0.05} /></mesh>
    {grid && <gridHelper args={[size, size / 2, grid, grid]} position={[0, y + 0.01, 0]} />}
  </group>;

export const Lights: React.FC<{key1?: string; amb?: number; key?: number}> = ({key1 = '#fff4e0', amb = 0.7, key = 2.2}) => <>
  <ambientLight intensity={amb} />
  <hemisphereLight args={['#bcd4ff', '#2a2230', 0.6]} />
  <directionalLight position={[6, 10, 7]} intensity={key} color={key1} />
  <directionalLight position={[-8, 4, -6]} intensity={0.8} color="#7aa7ff" />
</>;
export const Glow: React.FC<{p: Vec; c?: string; i?: number; d?: number}> = ({p, c = '#ffaa44', i = 3, d = 12}) => <pointLight position={p} color={c} intensity={i} distance={d} />;
