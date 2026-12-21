// Direção de câmera de cinema para three.js + Remotion.
// Uso: const pose = directCamera(SHOTS, t); depois aplique pose.eye/target/fov/roll na câmera.
import * as THREE from 'three';
import {clamp, lerp, vnoise} from './util';

export type Pose = {eye: THREE.Vector3; target: THREE.Vector3; fov: number; roll: number};
export type Ease = 'linear' | 'in' | 'out' | 'inOut' | 'smooth';
export const EASES: Record<Ease, (u: number) => number> = {
  linear: u => u,
  in: u => u * u * u,
  out: u => 1 - Math.pow(1 - u, 3),
  inOut: u => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2), // começa e termina suave (padrão de cinema)
  smooth: u => u * u * u * (u * (u * 6 - 15) + 10),
};

export type Shot = {
  t0: number; t1: number;
  name: string;                 // rótulo do movimento (para legenda/depuração)
  pose: (u: number) => Pose;    // u = 0..1 já com easing
  ease?: Ease;
  handheld?: number;            // 0 = tripé, 0.3 = câmera na mão sutil, 1 = forte
  seed?: number;
};

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const P = (eye: THREE.Vector3, target: THREE.Vector3, fov = 40, roll = 0): Pose => ({eye, target, fov, roll});
const mix = (a: Pose, b: Pose, u: number): Pose => ({
  eye: a.eye.clone().lerp(b.eye, u), target: a.target.clone().lerp(b.target, u),
  fov: lerp(a.fov, b.fov, u), roll: lerp(a.roll, b.roll, u),
});

// ---------- Movimentos (fábricas de Shot) ----------
type Base = {t0: number; t1: number; ease?: Ease; handheld?: number; seed?: number};

/** Plano fixo (tripé ou na mão). */
export const still = (b: Base, eye: THREE.Vector3, target: THREE.Vector3, fov = 40): Shot =>
  ({...b, name: 'Plano fixo', pose: () => P(eye, target, fov)});

/** Dolly in/out: a câmera anda em direção ao assunto (push-in) ou se afasta (pull-out). */
export const dolly = (b: Base, from: THREE.Vector3, to: THREE.Vector3, target: THREE.Vector3, fov = 40): Shot =>
  ({...b, name: to.distanceTo(target) < from.distanceTo(target) ? 'Dolly in (push-in)' : 'Dolly out (pull-out)',
    pose: u => P(from.clone().lerp(to, u), target, fov)});

/** Travelling / truck: câmera desliza ao lado, olhando para o assunto (paralaxe). */
export const truck = (b: Base, from: THREE.Vector3, to: THREE.Vector3, target: THREE.Vector3, fov = 38, lockTarget = true): Shot =>
  ({...b, name: 'Travelling lateral (truck)', pose: u => {
    const eye = from.clone().lerp(to, u);
    const tg = lockTarget ? target.clone() : target.clone().add(eye.clone().sub(from));
    return P(eye, tg, fov);
  }});

/** Pan: câmera parada gira na horizontal. Tilt: gira na vertical. */
export const pan = (b: Base, eye: THREE.Vector3, tgtA: THREE.Vector3, tgtB: THREE.Vector3, fov = 40): Shot =>
  ({...b, name: 'Pan', pose: u => P(eye, tgtA.clone().lerp(tgtB, u), fov)});
export const tilt = (b: Base, eye: THREE.Vector3, tgtA: THREE.Vector3, tgtB: THREE.Vector3, fov = 40, follow?: (t: number) => THREE.Vector3): Shot =>
  ({...b, name: 'Tilt', pose: u => P(eye, follow ? follow(lerp(b.t0, b.t1, u)) : tgtA.clone().lerp(tgtB, u), fov)});

/** Órbita (arc shot) ao redor de um centro, com raio e altura que podem variar. */
export const orbit = (b: Base, center: THREE.Vector3, r0: number, r1: number, a0: number, a1: number, h0: number, h1: number, fov = 38): Shot =>
  ({...b, name: 'Órbita (arc)', pose: u => {
    const a = lerp(a0, a1, u), r = lerp(r0, r1, u), h = lerp(h0, h1, u);
    return P(V(center.x + Math.sin(a) * r, center.y + h, center.z + Math.cos(a) * r), center, fov);
  }});

/** Crane / jib: sobe ou desce em arco enquanto o alvo muda (revelação). Ângulo baixo -> alto. */
export const crane = (b: Base, eyeA: THREE.Vector3, eyeB: THREE.Vector3, tgtA: THREE.Vector3, tgtB: THREE.Vector3, fov = 40): Shot =>
  ({...b, name: eyeB.y > eyeA.y ? 'Crane up (revelação)' : 'Crane down', pose: u => mix(P(eyeA, tgtA, fov), P(eyeB, tgtB, fov), u)});

/** Dolly zoom (efeito vertigo / Hitchcock): câmera anda e o zoom compensa, o fundo "estica". */
export const dollyZoom = (b: Base, target: THREE.Vector3, dir: THREE.Vector3, dist0: number, dist1: number, fov0 = 30): Shot =>
  ({...b, name: 'Dolly zoom (vertigo)', pose: u => {
    const d = lerp(dist0, dist1, u);
    const width = 2 * dist0 * Math.tan(THREE.MathUtils.degToRad(fov0 / 2)); // largura do assunto constante
    const fov = THREE.MathUtils.radToDeg(2 * Math.atan(width / (2 * d)));
    return P(target.clone().add(dir.clone().normalize().multiplyScalar(d)), target, fov);
  }});

/** Ângulo holandês (dutch): inclina o horizonte (tensão). */
export const dutch = (b: Base, eye: THREE.Vector3, target: THREE.Vector3, rollA: number, rollB: number, fov = 40): Shot =>
  ({...b, name: 'Ângulo holandês (dutch)', pose: u => P(eye, target, fov, lerp(rollA, rollB, u))});

/** Whip pan: giro rápido (borrão) usado como transição entre dois planos. */
export const whipPan = (b: Base, eye: THREE.Vector3, target: THREE.Vector3, degrees: number, fov = 40): Shot =>
  ({...b, name: 'Whip pan', ease: 'inOut', pose: u => {
    const off = target.clone().sub(eye);
    const q = new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), THREE.MathUtils.degToRad(degrees) * u);
    return P(eye, eye.clone().add(off.applyQuaternion(q)), fov);
  }});

// ---------- Regras de composição ----------
/** Regra dos terços: devolve o ponto de mira que faz o assunto cair num terço do quadro.
 *  side: -1 = assunto no terço esquerdo, +1 = direito. headroom: 0 = nada, >0 sobe o assunto. */
export function thirds(subject: THREE.Vector3, eye: THREE.Vector3, fov: number, aspect: number, side: -1 | 1, vertical = 0): THREE.Vector3 {
  const dist = subject.distanceTo(eye);
  const halfH = Math.tan(THREE.MathUtils.degToRad(fov / 2)) * dist;
  const fwd = subject.clone().sub(eye).normalize();
  const right = new THREE.Vector3().crossVectors(fwd, V(0, 1, 0)).normalize();
  const up = new THREE.Vector3().crossVectors(right, fwd).normalize();
  // deslocar o alvo para o lado oposto desloca o assunto para `side`
  return subject.clone().sub(right.multiplyScalar((halfH * aspect) / 3 * side)).add(up.multiplyScalar(halfH / 3 * vertical));
}

// ---------- Câmera na mão ----------
function handheldOffset(t: number, amt: number, seed: number) {
  const f = (k: number, s: number) => (vnoise(t * s + seed + k * 17.3, k * 3.1, seed) - 0.5) * 2;
  return {
    pos: V(f(0, 0.9), f(1, 1.1), f(2, 0.8)).multiplyScalar(0.035 * amt),
    rot: V(f(3, 1.2), f(4, 1.0), f(5, 0.7)).multiplyScalar(0.006 * amt), // rad: pitch, yaw, roll
  };
}

// ---------- Avaliação ----------
/** Avalia o roteiro de câmera no tempo t (s). Entre planos: corte seco (use cortes casados, veja README). */
export function directCamera(shots: Shot[], t: number): Pose & {shot: Shot; u: number} {
  let s = shots.find(x => t >= x.t0 && t < x.t1) ?? (t < shots[0].t0 ? shots[0] : shots[shots.length - 1]);
  const raw = clamp((t - s.t0) / (s.t1 - s.t0));
  const u = EASES[s.ease ?? 'inOut'](raw);
  const p = s.pose(u);
  const hh = s.handheld ?? 0;
  if (hh > 0) {
    const h = handheldOffset(t, hh, s.seed ?? 1);
    p.eye.add(h.pos);
    const dir = p.target.clone().sub(p.eye);
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(h.rot.x, h.rot.y, 0));
    p.target = p.eye.clone().add(dir.applyQuaternion(q));
    p.roll += h.rot.z;
  }
  return {...p, shot: s, u};
}

/** Aplica a pose na câmera three.js (chamar dentro de useLayoutEffect). */
export function applyPose(camera: THREE.Camera, p: Pose, aspect?: number) {
  const c = camera as THREE.PerspectiveCamera;
  c.position.copy(p.eye);
  const m = new THREE.Matrix4().lookAt(p.eye, p.target, V(0, 1, 0));
  const q = new THREE.Quaternion().setFromRotationMatrix(m);
  q.multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), p.roll));
  c.quaternion.copy(q);
  c.fov = p.fov; c.near = 0.1; c.far = 500;
  if (aspect) c.aspect = aspect;
  c.updateProjectionMatrix(); c.updateMatrixWorld();
}

export {V};
