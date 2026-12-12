import * as THREE from 'three';
import { addInkEdges, makeBox, registerInteractive, wcMat } from '../core/geometry.ts';
import { mayaiInfo } from '../data/lore.ts';
import { highlightMeshes, smokeWisps } from '../state/store.ts';
import { makeMayaiCartTexture } from '../textures/signage.ts';

export interface StreetPropsResult {
  mayaiGroup: THREE.Group;
  umbrellaPivot: THREE.Group;
  bodaGroup: THREE.Group;
  jikoGroup: THREE.Group;
}

export function buildStreetProps(scene: THREE.Scene): StreetPropsResult {
  const postMat = wcMat({ color: 0x5c422c }, 'post');
  const steelMat = wcMat({ color: 0x4a4e52 }, 'steel');

  // =========================================================================
  // MAYAI BOILO TRICYCLE CART
  // =========================================================================
  const mayaiGroup = new THREE.Group();
  mayaiGroup.position.set(3.55, 0, 3.65);
  mayaiGroup.rotation.y = -0.32;
  scene.add(mayaiGroup);

  const cartMat = wcMat({ map: makeMayaiCartTexture() }, 'mayai_side');
  const cartWhiteMat = wcMat({ color: 0xf4f1ea }, 'cart_white');
  const cartBody = makeBox(1.15, 0.68, 0.72, cartWhiteMat, 0, 0.62, 0);
  mayaiGroup.add(cartBody);
  highlightMeshes.mayai?.push(cartBody);

  mayaiGroup.add(makeBox(1.17, 0.68, 0.02, cartMat, 0, 0.62, 0.37));
  mayaiGroup.add(makeBox(1.17, 0.68, 0.02, cartMat, 0, 0.62, -0.37));

  mayaiGroup.add(makeBox(0.32, 0.035, 0.035, steelMat, -0.72, 0.88, -0.28));
  mayaiGroup.add(makeBox(0.32, 0.035, 0.035, steelMat, -0.72, 0.88, 0.28));
  mayaiGroup.add(makeBox(0.04, 0.04, 0.62, wcMat({ color: 0x241f1c }, 'grip'), -0.88, 0.88, 0));

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdff2f8,
    transparent: true,
    opacity: 0.36,
    roughness: 0.15
  });
  mayaiGroup.add(makeBox(1.08, 0.42, 0.64, glassMat, 0, 1.17, 0));

  const cartCorners: [number, number][] = [
    [-0.53, -0.31],
    [0.53, -0.31],
    [-0.53, 0.31],
    [0.53, 0.31]
  ];
  cartCorners.forEach(([cx, cz]) => {
    mayaiGroup.add(makeBox(0.03, 0.42, 0.03, postMat, cx, 1.17, cz));
  });

  const eggMat = wcMat({ color: 0xd9a377 }, 'egg');
  const eggGeo = new THREE.SphereGeometry(0.042, 10, 8);
  for (let i = 0; i < 22; i++) {
    const egg = new THREE.Mesh(eggGeo, eggMat);
    egg.scale.set(0.85, 1.25, 0.85);
    const col = i % 6;
    const row = Math.floor(i / 6);
    egg.position.set(-0.34 + col * 0.13, 1.02 + (row % 2) * 0.04, -0.18 + row * 0.11);
    mayaiGroup.add(egg);
  }

  const kachBowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.09, 0.09, 14),
    wcMat({ color: 0x266dd3 }, 'bowl_b')
  );
  kachBowl.position.set(-0.28, 1.43, 0.05);
  addInkEdges(kachBowl, 35);
  const saltShaker = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.04, 0.11, 10),
    wcMat({ color: 0xffffff }, 'salt')
  );
  saltShaker.position.set(-0.08, 1.44, 0.05);
  mayaiGroup.add(kachBowl, saltShaker);

  const wheelMat = wcMat({ color: 0x2a2826 }, 'wheel');
  const rimMat = wcMat({ color: 0x9aa0a6 }, 'rim');
  const wheelGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.08, 16);
  const hubGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.09, 12);

  const cartWheels: [number, number][] = [
    [-0.36, 0.38],
    [-0.36, -0.38],
    [0.42, 0]
  ];
  cartWheels.forEach(([wx, wz], idx) => {
    const wheel = new THREE.Mesh(wheelGeo, wheelMat);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(wx, 0.22, wz);
    wheel.castShadow = true;
    addInkEdges(wheel, 30);

    const hub = new THREE.Mesh(hubGeo, rimMat);
    hub.rotation.x = Math.PI / 2;
    hub.position.set(wx, 0.22, wz);
    mayaiGroup.add(wheel, hub);

    if (idx === 2) {
      mayaiGroup.add(makeBox(0.06, 0.24, 0.14, steelMat, wx, 0.34, 0));
    }
  });

  const umbrellaPivot = new THREE.Group();
  umbrellaPivot.position.set(-0.35, 1.28, -0.22);
  mayaiGroup.add(umbrellaPivot);

  const umbrellaPole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.35, 8), rimMat);
  umbrellaPole.position.y = 0.65;
  umbrellaPivot.add(umbrellaPole);

  const umbrellaCanopy = new THREE.Mesh(
    new THREE.ConeGeometry(1.18, 0.42, 8),
    wcMat({ color: 0x7b2cbf }, 'umbrella_purple')
  );
  umbrellaCanopy.position.y = 1.28;
  umbrellaCanopy.castShadow = true;
  addInkEdges(umbrellaCanopy, 20);
  umbrellaPivot.add(umbrellaCanopy);

  registerInteractive(mayaiGroup, mayaiInfo);

  // =========================================================================
  // PARKED BODA BODA
  // =========================================================================
  const bodaGroup = new THREE.Group();
  bodaGroup.position.set(5.95, 0, 3.85);
  bodaGroup.rotation.y = -0.62;
  scene.add(bodaGroup);

  const bodaRedMat = wcMat({ color: 0xc81d25 }, 'boda_red');
  const bodaBlackMat = wcMat({ color: 0x23201e }, 'boda_black');
  const bodaChromeMat = wcMat({ color: 0xb8bec4 }, 'boda_chrome');

  [-0.56, 0.56].forEach((wx) => {
    const tire = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.055, 8, 18), bodaBlackMat);
    tire.position.set(wx, 0.29, 0);
    tire.castShadow = true;
    addInkEdges(tire, 32);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.02, 6, 16), bodaChromeMat);
    rim.position.set(wx, 0.29, 0);
    for (let sp = 0; sp < 4; sp++) {
      const spoke = makeBox(0.34, 0.012, 0.012, bodaChromeMat, wx, 0.29, 0, null);
      spoke.rotation.z = (sp / 4) * Math.PI;
      bodaGroup.add(spoke);
    }
    bodaGroup.add(tire, rim);
  });

  bodaGroup.add(makeBox(0.36, 0.26, 0.22, bodaChromeMat, -0.05, 0.38, 0));
  const fuelTank = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), bodaRedMat);
  fuelTank.scale.set(1.55, 0.78, 0.85);
  fuelTank.position.set(0.16, 0.64, 0);
  addInkEdges(fuelTank, 35);
  bodaGroup.add(fuelTank);

  bodaGroup.add(makeBox(0.56, 0.11, 0.22, bodaBlackMat, -0.24, 0.62, 0));
  bodaGroup.add(makeBox(0.24, 0.04, 0.26, bodaChromeMat, -0.58, 0.65, 0));
  const fork = makeBox(0.06, 0.56, 0.14, bodaChromeMat, 0.44, 0.54, 0);
  fork.rotation.z = 0.28;
  bodaGroup.add(fork);
  bodaGroup.add(makeBox(0.05, 0.05, 0.54, bodaBlackMat, 0.36, 0.82, 0));
  const headlight = new THREE.Mesh(
    new THREE.SphereGeometry(0.075, 10, 8),
    wcMat({ color: 0xfff3b0 }, 'headlight')
  );
  headlight.position.set(0.48, 0.74, 0);
  const kickstand = makeBox(0.025, 0.3, 0.025, bodaBlackMat, -0.08, 0.14, 0.12);
  kickstand.rotation.x = 0.35;
  bodaGroup.add(headlight, kickstand);

  registerInteractive(bodaGroup, {
    id: 'boda',
    badge: 'TRANSPORT • BODA BODA',
    title: 'Parked Boda Boda',
    body: 'A beat up red commuter bike on its kickstand beside the egg cart while the rider eats. Scratches, patches, and heavy mileage show it puts in long hours, especially the rear carrier which has been welded more than once.'
  });

  // =========================================================================
  // CHARCOAL JIKO & MAIZE + RISING SMOKE WISPS
  // =========================================================================
  const jikoGroup = new THREE.Group();
  jikoGroup.position.set(-1.75, 0, 3.95);
  scene.add(jikoGroup);

  const jikoBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.18, 0.36, 14),
    wcMat({ color: 0x3b3a38 }, 'jiko')
  );
  jikoBody.position.y = 0.18;
  jikoBody.castShadow = true;
  addInkEdges(jikoBody, 32);
  const embers = new THREE.Mesh(
    new THREE.CylinderGeometry(0.19, 0.19, 0.03, 12),
    wcMat({ color: 0xe85d04 }, 'embers')
  );
  embers.position.y = 0.36;
  jikoGroup.add(jikoBody, embers);

  [-0.07, 0.07].forEach((mz) => {
    const cob = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.028, 0.24, 10),
      wcMat({ color: 0xf4c430 }, 'maize')
    );
    cob.rotation.z = Math.PI / 2;
    cob.position.set(0, 0.39, mz);
    addInkEdges(cob, 30);
    jikoGroup.add(cob);
  });

  const smokeGeo = new THREE.SphereGeometry(0.055, 8, 8);
  for (let w = 0; w < 10; w++) {
    const wMat = new THREE.MeshBasicMaterial({
      color: 0xeae4da,
      transparent: true,
      opacity: 0.32,
      depthWrite: false
    });
    const wisp = new THREE.Mesh(smokeGeo, wMat);
    const phase = w / 10;
    wisp.position.set(0, 0.42 + phase * 1.15, 0);
    jikoGroup.add(wisp);
    smokeWisps.push({
      mesh: wisp,
      phase,
      driftX: (Math.random() - 0.5) * 0.12,
      driftZ: (Math.random() - 0.5) * 0.12
    });
  }

  registerInteractive(jikoGroup, {
    id: 'jiko',
    badge: 'STREET SNACK • MAHINDI CHOMA',
    title: 'Charcoal Jiko & Roasting Maize',
    body: 'A small metal jiko glowing steadily with thin smoke drifting across the corner. Maize gets turned by hand until the kernels toast up, and you usually smell it before you see it.'
  });

  return { mayaiGroup, umbrellaPivot, bodaGroup, jikoGroup };
}
