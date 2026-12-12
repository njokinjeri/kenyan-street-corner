import * as THREE from 'three';
import { interactiveTargets, outlineEntries } from '../state/store.ts';
import type { InspectInfo, RoofGapSealConfig } from '../types/scene.ts';

let sharedRampMap: THREE.Texture | null = null;
const materialCache: Record<string, THREE.MeshToonMaterial> = {};

export function initGeometryRamp(rampMap: THREE.Texture): void {
  sharedRampMap = rampMap;
}

export function wcMat(
  params: THREE.MeshToonMaterialParameters,
  cacheKey: string | null = null
): THREE.MeshToonMaterial {
  if (cacheKey && materialCache[cacheKey]) return materialCache[cacheKey];
  const mat = new THREE.MeshToonMaterial({
    gradientMap: sharedRampMap ?? undefined,
    ...params
  });
  if (cacheKey) materialCache[cacheKey] = mat;
  return mat;
}

export function addInkEdges(mesh: THREE.Mesh, thresholdAngle = 24): THREE.LineSegments | null {
  const baseEdges = new THREE.EdgesGeometry(mesh.geometry, thresholdAngle);
  const pos = baseEdges.attributes.position;
  if (!pos || pos.count === 0) return null;

  const baseVerts = new Float32Array(pos.count * 3);
  const randDirs = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    baseVerts[i * 3] = x;
    baseVerts[i * 3 + 1] = y;
    baseVerts[i * 3 + 2] = z;
    randDirs[i * 3] = Math.sin(x * 19.3 + y * 7.1) * 0.5;
    randDirs[i * 3 + 1] = Math.cos(y * 23.7 + z * 5.3) * 0.5;
    randDirs[i * 3 + 2] = Math.sin(z * 17.1 + x * 11.9) * 0.5;
  }

  const makePass = (amp: number): THREE.LineSegments => {
    const arr = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count * 3; i++) {
      arr[i] = (baseVerts[i] ?? 0) + (randDirs[i] ?? 0) * amp;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    const mat = new THREE.LineBasicMaterial({
      color: 0x261e19,
      transparent: true,
      opacity: 0.72
    });
    const segs = new THREE.LineSegments(geo, mat);
    mesh.add(segs);
    return segs;
  };

  const pass1 = makePass(0.011);
  const pass2 = makePass(-0.014);
  outlineEntries.push({ pass1, pass2, baseVerts, randDirs });
  return pass1;
}

const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);

export function makeBox(
  w: number,
  h: number,
  d: number,
  mat: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
  edgeAngle: number | null = 24
): THREE.Mesh {
  const geo = w === 1 && h === 1 && d === 1 ? unitBoxGeo : new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  if (edgeAngle !== null) addInkEdges(mesh, edgeAngle);
  return mesh;
}

export function registerInteractive(groupOrMesh: THREE.Object3D, info: InspectInfo): void {
  groupOrMesh.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.userData.inspectInfo = info;
      interactiveTargets.push(child);
    }
  });
}

export function makeHingedDoor(
  w: number,
  h: number,
  d: number,
  doorMat: THREE.Material,
  x: number,
  y: number,
  z: number,
  openAngle = 0.45
): THREE.Group {
  const postMat = wcMat({ color: 0x5c422c }, 'post');
  const steelMat = wcMat({ color: 0x4a4e52 }, 'steel');

  const frameGroup = new THREE.Group();
  frameGroup.position.set(x, y, z);

  const recess = makeBox(
    w + 0.02,
    h + 0.02,
    0.06,
    wcMat({ color: 0x3a312a }, 'door_backing'),
    0,
    h / 2,
    -0.04,
    24
  );
  frameGroup.add(recess);

  frameGroup.add(makeBox(0.06, h + 0.04, d + 0.04, postMat, -w / 2 - 0.02, h / 2, 0));
  frameGroup.add(makeBox(0.06, h + 0.04, d + 0.04, postMat, w / 2 + 0.02, h / 2, 0));
  frameGroup.add(makeBox(w + 0.1, 0.06, d + 0.04, postMat, 0, h + 0.02, 0));

  const hingePin = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, h * 0.86, 8), steelMat);
  hingePin.position.set(-w / 2, h / 2, d * 0.5 + 0.02);
  frameGroup.add(hingePin);

  const hingePivot = new THREE.Group();
  hingePivot.position.set(-w / 2, 0, 0.02);
  hingePivot.rotation.y = openAngle;

  const leaf = makeBox(w, h, d, doorMat, w / 2, h / 2, 0);
  leaf.add(makeBox(w - 0.12, 0.07, 0.02, postMat, 0, h * 0.78, d / 2 + 0.01));
  leaf.add(makeBox(w - 0.12, 0.07, 0.02, postMat, 0, h * 0.22, d / 2 + 0.01));
  leaf.add(
    makeBox(
      0.04,
      0.14,
      0.05,
      wcMat({ color: 0xd4af37 }, 'brass'),
      w / 2 - 0.12,
      h * 0.48,
      d / 2 + 0.025
    )
  );

  hingePivot.add(leaf);
  frameGroup.add(hingePivot);
  return frameGroup;
}

export function buildDetailedMabatiRoof(
  w: number,
  d: number,
  y: number,
  tiltX: number,
  tiltZ: number,
  mabatiMaterial: THREE.Material,
  fasciaColor = 0x5c422c
): THREE.Group {
  const postMat = wcMat({ color: 0x5c422c }, 'post');
  const rg = new THREE.Group();
  rg.userData.baseY = y;
  rg.position.set(0, y, 0);
  rg.rotation.set(tiltX, 0, tiltZ);

  const purlinH = 0.065;
  const purlinCount = 3;
  for (let i = 0; i < purlinCount; i++) {
    const pz = -d * 0.34 + (i / (purlinCount - 1)) * (d * 0.68);
    rg.add(makeBox(w - 0.22, purlinH, 0.065, postMat, 0, purlinH * 0.5, pz));
  }

  const sheet = makeBox(w, 0.065, d, mabatiMaterial, 0, purlinH + 0.032, 0);
  rg.add(sheet);

  const fasciaMat = wcMat({ color: fasciaColor }, `fascia_${fasciaColor}`);
  rg.add(makeBox(w + 0.04, 0.13, 0.04, fasciaMat, 0, purlinH + 0.005, d / 2 + 0.01));
  rg.add(makeBox(w + 0.04, 0.13, 0.04, fasciaMat, 0, purlinH + 0.005, -d / 2 - 0.01));

  return rg;
}

export function sealSlopedRoofGaps(parentGroup: THREE.Group, cfg: RoofGapSealConfig): void {
  const {
    wallTopY,
    roofY,
    tiltX,
    backZ,
    frontZ,
    backWidth,
    backThick = 0.1,
    sideXs = [],
    sideThick = 0.1,
    plankMat = wcMat({ color: 0x6e4e32 }, 'dark_wood')
  } = cfg;

  const sinT = Math.sin(tiltX);
  const cosT = Math.cos(tiltX);
  const roofBottomAtZ = (z: number): number => roofY - z * sinT - 0.01 * cosT;

  if (backZ !== null && backWidth > 0) {
    const backRoofY = roofBottomAtZ(backZ);
    const backGapH = backRoofY - wallTopY;
    if (backGapH > 0.015) {
      parentGroup.add(
        makeBox(
          backWidth,
          backGapH + 0.02,
          backThick,
          plankMat,
          0,
          wallTopY + backGapH * 0.5,
          backZ,
          24
        )
      );
    }
  }

  const validBackZ = backZ ?? -frontZ;
  const hFront = Math.max(0.01, roofBottomAtZ(frontZ) - wallTopY);
  const hBack = Math.max(0.01, roofBottomAtZ(validBackZ) - wallTopY);

  sideXs.forEach((sx) => {
    const shape = new THREE.Shape();
    shape.moveTo(-frontZ, 0);
    shape.lineTo(-validBackZ, 0);
    shape.lineTo(-validBackZ, hBack + 0.015);
    shape.lineTo(-frontZ, hFront + 0.015);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, { depth: sideThick, bevelEnabled: false });
    const wedge = new THREE.Mesh(geo, plankMat);
    wedge.rotation.y = Math.PI / 2;
    wedge.position.set(sx - sideThick * 0.5, wallTopY - 0.01, 0);
    wedge.castShadow = true;
    wedge.receiveShadow = true;
    addInkEdges(wedge, 24);
    parentGroup.add(wedge);
  });
}
