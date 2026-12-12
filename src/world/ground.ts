import * as THREE from 'three';
import { addInkEdges, makeBox, registerInteractive, wcMat } from '../core/geometry.ts';
import { puddles } from '../state/store.ts';
import { makeGroundTexture, makeWoodTexture } from '../textures/surfaces.ts';

export function buildGroundAndPlatform(scene: THREE.Scene): THREE.Group {
  const woodMat = wcMat({ map: makeWoodTexture('#966f49', '#5a3d24') }, 'wood');
  const darkWoodMat = wcMat({ map: makeWoodTexture('#6e4e32', '#3f2b1a') }, 'dark_wood');
  const postMat = wcMat({ color: 0x5c422c }, 'post');
  const stoneMat = wcMat({ color: 0x9c9286 }, 'stone');

  const groundGeo = new THREE.CircleGeometry(16.5, 48);
  const groundMat = new THREE.MeshBasicMaterial({
    map: makeGroundTexture(),
    transparent: true
  });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = 0.002;
  ground.receiveShadow = true;
  scene.add(ground);

  const shadowGround = new THREE.Mesh(
    new THREE.CircleGeometry(16.5, 48),
    new THREE.ShadowMaterial({ opacity: 0.12, color: 0x3b2c35 })
  );
  shadowGround.rotation.x = -Math.PI / 2;
  shadowGround.position.y = 0.004;
  shadowGround.receiveShadow = true;
  scene.add(shadowGround);

  const puddleMat = new THREE.MeshStandardMaterial({
    color: 0x7ba1b7,
    roughness: 0.18,
    metalness: 0.15,
    transparent: true,
    opacity: 0.65
  });

  [
    { x: -1.65, z: 4.95, rx: 0.85, rz: 0.42, rot: 0.2 },
    { x: 4.65, z: 5.55, rx: 0.65, rz: 0.35, rot: -0.3 },
    { x: 1.45, z: -1.25, rx: 0.55, rz: 0.32, rot: 0.4 }
  ].forEach((pd) => {
    const puddle = new THREE.Mesh(new THREE.CircleGeometry(1, 20), puddleMat);
    puddle.rotation.x = -Math.PI / 2;
    puddle.rotation.z = pd.rot;
    puddle.scale.set(pd.rx, pd.rz, 1);
    puddle.position.set(pd.x, 0.01, pd.z);

    const ripple = new THREE.Mesh(
      new THREE.RingGeometry(0.65, 0.78, 24),
      new THREE.MeshBasicMaterial({
        color: 0xdff2f8,
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide
      })
    );
    ripple.rotation.x = -Math.PI / 2;
    ripple.rotation.z = pd.rot;
    ripple.scale.set(pd.rx, pd.rz, 1);
    ripple.position.set(pd.x, 0.013, pd.z);

    scene.add(puddle, ripple);
    puddles.push({ mesh: puddle, ripple, baseRx: pd.rx, baseRz: pd.rz, hoverBoost: 0 });
  });

  const scatteredStones: [number, number, number][] = [
    [-2.8, 4.6, 0.16],
    [-2.55, 4.75, 0.11],
    [0.85, 4.95, 0.14],
    [5.25, 5.25, 0.18],
    [5.45, 5.1, 0.12],
    [-5.4, 3.6, 0.15],
    [1.1, -1.9, 0.13],
    [4.95, -2.5, 0.16]
  ];
  scatteredStones.forEach(([sx, sz, sr]) => {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(sr, 0), stoneMat);
    rock.scale.set(1.3, 0.65, 1.0);
    rock.position.set(sx, sr * 0.35, sz);
    rock.castShadow = true;
    addInkEdges(rock, 30);
    scene.add(rock);
  });

  const fantaPathGroup = new THREE.Group();
  scene.add(fantaPathGroup);
  [
    { x: -0.75, z: 2.35, w: 1.55, d: 0.55 },
    { x: -0.72, z: 3.05, w: 1.45, d: 0.52 },
    { x: -0.68, z: 3.72, w: 1.35, d: 0.5 }
  ].forEach((st) => {
    fantaPathGroup.add(makeBox(st.w, 0.06, st.d, stoneMat, st.x, 0.03, st.z));
  });

  const platformGroup = new THREE.Group();
  platformGroup.position.set(3.85, 0, 0.45);
  platformGroup.rotation.y = -0.06;
  scene.add(platformGroup);

  const platDeck = makeBox(3.65, 0.16, 3.05, woodMat, 0, 0.78, 0);
  platformGroup.add(platDeck);

  const platformCorners: [number, number][] = [
    [-1.7, -1.38],
    [0, -1.38],
    [1.7, -1.38],
    [-1.7, 1.38],
    [0, 1.38],
    [1.7, 1.38]
  ];
  platformCorners.forEach(([px, pz]) => {
    platformGroup.add(makeBox(0.14, 0.78, 0.14, postMat, px, 0.39, pz));
  });

  platformGroup.add(makeBox(3.5, 0.08, 0.08, postMat, 0, 0.25, 1.38));
  platformGroup.add(makeBox(0.08, 0.08, 2.75, postMat, 1.7, 0.25, 0));

  const stoneBase = makeBox(3.45, 0.45, 2.75, stoneMat, 0, 0.225, -0.04);
  platformGroup.add(stoneBase);

  const stairsGroup = new THREE.Group();
  platformGroup.add(stairsGroup);

  const numSteps = 4;
  const stairX = -1.15;
  const stairW = 1.28;
  for (let s = 0; s < numSteps; s++) {
    const stepH = 0.18;
    const stepY = (s + 1) * stepH - 0.04;
    const stepZ = 2.48 - s * 0.28;
    const tread = makeBox(stairW, 0.07, 0.32, woodMat, stairX, stepY, stepZ);
    const riser = makeBox(
      stairW - 0.04,
      stepH,
      0.04,
      darkWoodMat,
      stairX,
      stepY - stepH * 0.5,
      stepZ - 0.12
    );
    stairsGroup.add(tread, riser);
  }

  [-0.62, 0.62].forEach((offsetX) => {
    const stringer = makeBox(0.08, 0.16, 1.45, postMat, stairX + offsetX, 0.38, 2.02);
    stringer.rotation.x = 0.54;
    stairsGroup.add(stringer);

    const botPost = makeBox(0.08, 0.75, 0.08, postMat, stairX + offsetX, 0.375, 2.52);
    const topPost = makeBox(0.08, 0.85, 0.08, postMat, stairX + offsetX, 1.15, 1.46);
    const handrail = makeBox(0.06, 0.06, 1.38, woodMat, stairX + offsetX, 1.08, 1.98);
    handrail.rotation.x = 0.54;
    stairsGroup.add(botPost, topPost, handrail);
  });

  registerInteractive(stairsGroup, {
    id: 'stairs',
    badge: 'ACCESS STRUCTURE',
    title: 'Timber Stairs to Jumbo Kiosk',
    body: 'Four hardwood steps and two side rails going up to the raised landing. Built from whatever solid wood was handy, though the top rail catches people off guard if their hands are full of sodas.'
  });

  return platformGroup;
}
