import * as THREE from 'three';
import { addInkEdges, makeBox, registerInteractive, wcMat } from '../core/geometry.ts';
import { chickens } from '../state/store.ts';

export interface AnimalsResult {
  dogHeadGroup: THREE.Group;
  dogTail: THREE.Mesh;
  catBody: THREE.Mesh;
  catTailTipPivot: THREE.Group;
}

export function buildAnimals(scene: THREE.Scene): AnimalsResult {
  // =========================================================================
  // SIMBA COURTYARD DOG
  // =========================================================================
  const dogGroup = new THREE.Group();
  dogGroup.position.set(0.45, 0, 3.45);
  dogGroup.rotation.y = 0.48;
  scene.add(dogGroup);

  const dogCoatMat = wcMat({ color: 0xc98a4b }, 'dog_coat');
  const dogLightCoatMat = wcMat({ color: 0xdfa86c }, 'dog_light');
  const dogEarTipMat = wcMat({ color: 0x6b4423 }, 'dog_ear');

  const torso = new THREE.Mesh(new THREE.SphereGeometry(0.185, 16, 14), dogCoatMat);
  torso.scale.set(0.88, 1.02, 1.48);
  torso.position.set(0, 0.27, 0.02);
  torso.castShadow = true;
  addInkEdges(torso, 35);

  const chestFront = new THREE.Mesh(new THREE.SphereGeometry(0.155, 14, 12), dogLightCoatMat);
  chestFront.scale.set(0.85, 1.15, 0.95);
  chestFront.position.set(0, 0.31, 0.17);
  addInkEdges(chestFront, 35);
  dogGroup.add(torso, chestFront);

  [-0.088, 0.088].forEach((lx) => {
    const frontLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.026, 0.32, 10), dogCoatMat);
    frontLeg.position.set(lx, 0.16, 0.2);
    frontLeg.castShadow = true;
    addInkEdges(frontLeg, 35);

    const frontPaw = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), dogLightCoatMat);
    frontPaw.scale.set(0.95, 0.58, 1.35);
    frontPaw.position.set(lx, 0.022, 0.225);

    const hindUpper = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), dogCoatMat);
    hindUpper.scale.set(0.72, 1.15, 1.25);
    hindUpper.position.set(lx * 1.05, 0.21, -0.14);
    addInkEdges(hindUpper, 35);

    const hindLower = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.024, 0.22, 10),
      dogCoatMat
    );
    hindLower.position.set(lx * 1.05, 0.11, -0.16);
    hindLower.castShadow = true;
    addInkEdges(hindLower, 35);

    const hindPaw = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), dogLightCoatMat);
    hindPaw.scale.set(0.95, 0.58, 1.35);
    hindPaw.position.set(lx * 1.05, 0.022, -0.13);

    dogGroup.add(frontLeg, frontPaw, hindUpper, hindLower, hindPaw);
  });

  const dogHeadGroup = new THREE.Group();
  dogHeadGroup.position.set(0, 0.49, 0.22);

  const dogCranium = new THREE.Mesh(new THREE.SphereGeometry(0.125, 16, 14), dogCoatMat);
  dogCranium.scale.set(0.96, 0.94, 1.06);
  dogCranium.castShadow = true;
  addInkEdges(dogCranium, 35);

  const browSpot = new THREE.Mesh(new THREE.SphereGeometry(0.034, 10, 8), dogEarTipMat);
  browSpot.scale.set(1.1, 0.35, 1.2);
  browSpot.position.set(0, 0.105, 0.04);

  const muzzleBridge = new THREE.Mesh(new THREE.SphereGeometry(0.072, 14, 12), dogCoatMat);
  muzzleBridge.scale.set(0.82, 0.72, 1.35);
  muzzleBridge.position.set(0, -0.022, 0.12);
  addInkEdges(muzzleBridge, 35);

  const lowerJaw = new THREE.Mesh(new THREE.SphereGeometry(0.056, 12, 10), dogLightCoatMat);
  lowerJaw.scale.set(0.78, 0.55, 1.15);
  lowerJaw.position.set(0, -0.052, 0.11);

  const dogNose = new THREE.Mesh(
    new THREE.SphereGeometry(0.028, 10, 8),
    wcMat({ color: 0x24201d }, 'dog_nose')
  );
  dogNose.scale.set(1.1, 0.85, 0.9);
  dogNose.position.set(0, -0.008, 0.205);

  [-0.048, 0.048].forEach((ex) => {
    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.017, 10, 8),
      wcMat({ color: 0x1e1610 }, 'dog_eye')
    );
    eye.position.set(ex, 0.026, 0.105);
    dogHeadGroup.add(eye);
  });

  [-0.115, 0.115].forEach((earX, idx) => {
    const sign = idx === 0 ? 1 : -1;
    const earBase = new THREE.Mesh(new THREE.ConeGeometry(0.058, 0.14, 8), dogCoatMat);
    earBase.position.set(earX, 0.045, -0.01);
    earBase.rotation.z = sign * 1.05;
    earBase.rotation.x = 0.22;
    addInkEdges(earBase, 35);

    const earTip = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.07, 8), dogEarTipMat);
    earTip.position.set(earX + sign * 0.048, 0.005, 0.0);
    earTip.rotation.z = sign * 1.25;
    earTip.rotation.x = 0.25;

    dogHeadGroup.add(earBase, earTip);
  });

  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.115, 0.02, 8, 16),
    wcMat({ color: 0xc83e37 }, 'collar')
  );
  collar.rotation.x = Math.PI / 2 + 0.25;
  collar.position.set(0, -0.095, -0.02);

  dogHeadGroup.add(dogCranium, browSpot, muzzleBridge, lowerJaw, dogNose, collar);
  dogGroup.add(dogHeadGroup);

  const dogTail = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.32, 10), dogCoatMat);
  dogTail.position.set(0, 0.29, -0.28);
  dogTail.rotation.x = -0.78;
  addInkEdges(dogTail, 35);
  dogGroup.add(dogTail);

  registerInteractive(dogGroup, {
    id: 'dog',
    badge: 'STREET COMPANION',
    title: 'Simba, Courtyard Dog',
    body: 'A tan street dog that finds shade during the hot hours and stays awake around the corner after dark.',
    funFactLabel: 'Rumor:',
    funFact: 'Half the street swears Simba walks with the egg cart at dusk just to beg for scraps.'
  });

  // =========================================================================
  // SLEEPING ALLEY CAT ('PUSS PUSS')
  // =========================================================================
  const catGroup = new THREE.Group();
  catGroup.position.set(-2.35, 0, -4.45);
  catGroup.rotation.y = 0.32;
  scene.add(catGroup);

  const catMatPad = makeBox(
    0.46,
    0.018,
    0.42,
    wcMat({ color: 0xd4a36a }, 'cat_mat'),
    0,
    0.009,
    0.01,
    24
  );
  catMatPad.rotation.y = 0.18;
  catGroup.add(catMatPad);

  const catFurMat = wcMat({ color: 0xd97724 }, 'cat_fur_ginger');
  const catStripeMat = wcMat({ color: 0x5c2c0c }, 'cat_stripe_dark');
  const catBellyMat = wcMat({ color: 0xf7efe2 }, 'cat_belly_cream');
  const catPinkMat = wcMat({ color: 0xe5989b }, 'cat_pink');

  const catBody = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), catFurMat);
  catBody.scale.set(1.18, 0.68, 1.32);
  catBody.position.set(0, 0.095, 0);
  catBody.castShadow = true;
  catBody.receiveShadow = true;
  addInkEdges(catBody, 35);
  catGroup.add(catBody);

  [-0.045, 0.01, 0.065].forEach((sz, idx) => {
    const stripe = new THREE.Mesh(
      new THREE.TorusGeometry(0.122 - idx * 0.008, 0.013, 6, 12, Math.PI * 0.8),
      catStripeMat
    );
    stripe.position.set(-0.01, 0.11, sz);
    stripe.rotation.y = 0.25;
    catGroup.add(stripe);
  });

  [-0.045, 0.045].forEach((cx) => {
    const paw = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), catBellyMat);
    paw.scale.set(0.95, 0.55, 1.25);
    paw.position.set(cx + 0.04, 0.032, 0.12);
    catGroup.add(paw);
  });

  const catHead = new THREE.Group();
  catHead.position.set(0.06, 0.105, 0.135);
  catHead.rotation.set(0.18, 0.42, -0.22);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.082, 12, 10), catFurMat);
  cranium.scale.set(1.06, 0.92, 0.96);
  cranium.castShadow = true;
  addInkEdges(cranium, 35);

  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), catBellyMat);
  snout.scale.set(1.05, 0.72, 0.88);
  snout.position.set(0, -0.018, 0.066);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.013, 8, 8), catPinkMat);
  nose.position.set(0, -0.007, 0.094);

  [-0.03, 0.03].forEach((eyeX) => {
    const closedLid = makeBox(0.026, 0.007, 0.012, catStripeMat, eyeX, 0.014, 0.072, null);
    closedLid.rotation.z = eyeX > 0 ? -0.15 : 0.15;
    catHead.add(closedLid);
  });

  [-0.05, 0.05].forEach((ex, i) => {
    const sign = i === 0 ? 1 : -1;
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.031, 0.062, 6), catStripeMat);
    ear.position.set(ex, 0.074, -0.005);
    ear.rotation.z = -sign * 0.24;
    addInkEdges(ear, 32);
    catHead.add(ear);
  });

  catHead.add(cranium, snout, nose);
  catGroup.add(catHead);

  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.045, 0.05, -0.145),
    new THREE.Vector3(-0.145, 0.04, -0.065),
    new THREE.Vector3(-0.155, 0.035, 0.055)
  ]);
  const catTail = new THREE.Mesh(
    new THREE.TubeGeometry(tailCurve, 12, 0.019, 7, false),
    catStripeMat
  );
  catTail.castShadow = true;
  addInkEdges(catTail, 32);
  catGroup.add(catTail);

  const catTailTipPivot = new THREE.Group();
  catTailTipPivot.position.set(-0.155, 0.035, 0.055);
  const tipCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.042, 0.004, 0.055),
    new THREE.Vector3(0.095, 0.01, 0.092)
  ]);
  const catTailTip = new THREE.Mesh(
    new THREE.TubeGeometry(tipCurve, 8, 0.016, 7, false),
    catBellyMat
  );
  catTailTip.castShadow = true;
  addInkEdges(catTailTip, 32);
  catTailTipPivot.add(catTailTip);
  catGroup.add(catTailTipPivot);

  registerInteractive(catGroup, {
    id: 'cat',
    badge: 'STREET COMPANION',
    title: 'Puss Puss, Alley Cat',
    body: 'Curled up on a gunny mat between KOKO Gas and Baraka Duka in the coolest patch of shade. Looks fast asleep until a chicken clucks and the tip of her tail twitches.'
  });

  // =========================================================================
  // KIENYEJI CHICKENS
  // =========================================================================
  const chickenPalette = [0xb85d34, 0xf2e6d5, 0x8c4223, 0xd49653];
  const chickenHomes = [
    { x: 1.55, z: 4.55 },
    { x: 2.35, z: 5.25 },
    { x: -1.15, z: 4.65 },
    { x: 6.15, z: 1.65 }
  ];

  chickenHomes.forEach((home, idx) => {
    const ch = new THREE.Group();
    ch.position.set(home.x, 0, home.z);

    const featherMat = wcMat({ color: chickenPalette[idx] ?? 0xb85d34 }, `ch_f_${idx}`);
    const wingMat = wcMat({ color: idx === 1 ? 0xd9cbb8 : 0x6e351c }, `ch_w_${idx}`);
    const combMat = wcMat({ color: 0xd62828 }, 'ch_comb');
    const beakMat = wcMat({ color: 0xf4a226 }, 'ch_beak');

    const pivot = new THREE.Group();
    pivot.position.y = 0.14;

    const body = new THREE.Mesh(new THREE.SphereGeometry(0.125, 14, 12), featherMat);
    body.scale.set(0.88, 0.96, 1.32);
    body.position.set(0, 0.05, 0);
    body.castShadow = true;
    addInkEdges(body, 38);

    [-0.1, 0.1].forEach((wx) => {
      const wing = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), wingMat);
      wing.scale.set(0.45, 0.85, 1.25);
      wing.position.set(wx, 0.055, -0.01);
      pivot.add(wing);
    });

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), featherMat);
    head.scale.set(0.9, 1.15, 1.0);
    head.position.set(0, 0.17, 0.12);
    addInkEdges(head, 38);

    const comb = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), combMat);
    comb.scale.set(0.45, 1.1, 1.45);
    comb.position.set(0, 0.24, 0.12);

    const wattle = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), combMat);
    wattle.position.set(0, 0.12, 0.165);

    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.075, 8), beakMat);
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, 0.165, 0.2);

    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.17, 7), wingMat);
    tail.scale.set(0.45, 1.0, 1.15);
    tail.position.set(0, 0.14, -0.16);
    tail.rotation.x = -0.58;
    addInkEdges(tail, 35);

    pivot.add(body, head, comb, wattle, beak, tail);
    ch.add(pivot);

    [-0.042, 0.042].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.14, 6), beakMat);
      leg.position.set(lx, 0.07, 0);
      const foot = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.06, 4), beakMat);
      foot.rotation.x = Math.PI / 2;
      foot.scale.set(1.2, 1, 0.3);
      foot.position.set(lx, 0.01, 0.02);
      ch.add(leg, foot);
    });

    scene.add(ch);
    chickens.push({
      group: ch,
      pivot,
      homeX: home.x,
      homeZ: home.z,
      prevX: home.x,
      prevZ: home.z,
      phase: idx * 1.7,
      speed: 1.25 + idx * 0.2
    });

    registerInteractive(ch, {
      id: 'chicken',
      badge: 'FREE-RANGE POULTRY',
      title: 'Kienyeji Chickens',
      body: 'Four hens pecking around the yard for stray crumbs from the stall and duka while everyone else works.',
      funFactLabel: 'Word around:',
      funFact:
        'The kids around the corner have names for all four of them, though nobody agrees on the spellings.'
    });
  });

  return { dogHeadGroup, dogTail, catBody, catTailTipPivot };
}
