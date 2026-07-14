import * as THREE from "three";

/** Convertit latitude/longitude en position 3D sur la sphère (rayon r). */
export function llToVec3(lat: number, lon: number, r: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

const clampX = (v: number) => Math.max(-0.55, Math.min(0.9, v));
const deg = (d: number) => THREE.MathUtils.degToRad(d);

/** Rotation Y qui amène une longitude au premier plan. */
export const ryOf = (lon: number) => deg(-90 - lon);
/** Rotation X qui centre verticalement une latitude. */
export const rxOf = (lat: number) => clampX(deg(lat));
