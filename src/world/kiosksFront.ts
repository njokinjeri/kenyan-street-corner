import * as THREE from 'three';
import {
  addInkEdges,
  buildDetailedMabatiRoof,
  makeBox,
  makeHingedDoor,
  registerInteractive,
  sealSlopedRoofGaps,
  wcMat
} from '../core/geometry.ts';
import { cokeInfo, fantaInfo, mbogaInfo } from '../data/lore.ts';
import { highlightMeshes, roofGroups } from '../state/store.ts';
import {
  makeCardboardSign,
  makeCocaColaTexture,
  makeFantaFrontTexture,
  makeFantaHeaderBoard,
  makeFantaSideTexture,
  makeJumboHeaderBoard,
  makeMbogaSignBoard
} from '../textures/signage.ts';
import {
  makeFruitSkinTexture,
  makeMabatiTexture,
  makeWeatheredWallTexture,
  makeWoodTexture
} from '../textures/surfaces.ts';

export interface FrontKiosksResult {
  mbogaGroup: THREE.Group;
  fantaGroup: THREE.Group;
  cokeGroup: THREE.Group;
  mbogaRoof: THREE.Group;
  fantaRoof: THREE.Group;
  cokeRoof: THREE.Group;
  bananaGroup: THREE.Group;
}

export function buildFrontKiosks(
  scene: THREE.Scene,
  platformGroup: THREE.Group
): FrontKiosksResult {
  const woodMat = wcMat({ map: makeWoodTexture('#966f49', '#5a3d24') }, 'wood');
  const darkWoodMat = wcMat({ map: makeWoodTexture('#6e4e32', '#3f2b1a') }, 'dark_wood');
  const postMat = wcMat({ color: 0x5c422c }, 'post');
  const mabatiMat = wcMat({ map: makeMabatiTexture(0.72) }, 'mabati');
  const sackMat = wcMat({ color: 0xc2a378 }, 'sack_burlap');

  // =========================================================================
  // SHOP 1 (LEFT FRONT): MAMA MBOGA FRESH FRUITS
  // =========================================================================
  const mbogaGroup = new THREE.Group();
  mbogaGroup.position.set(-4.85, 0, 1.85);
  mbogaGroup.rotation.y = 0.34;
  scene.add(mbogaGroup);

  const backWall = makeBox(3.75, 2.45, 0.1, darkWoodMat, 0, 1.225, -1.05);
  mbogaGroup.add(backWall);
  highlightMeshes.mboga?.push(backWall);

  const blueWall = makeBox(
    0.08,
    2.2,
    1.85,
    wcMat({ map: makeWeatheredWallTexture('#2b6cb0') }, 'mboga_blue'),
    -1.85,
    1.1,
    -0.15
  );
  mbogaGroup.add(blueWall);

  const mbogaPosts: [number, number][] = [
    [-1.82, -1.0],
    [0, -1.0],
    [1.82, -1.0],
    [-1.82, 1.35],
    [1.82, 1.35]
  ];
  mbogaPosts.forEach(([px, pz], idx) => {
    const h = idx < 3 ? 2.66 : 2.25;
    const adjX = idx === 4 ? px - 0.14 : px;
    const adjZ = idx === 4 ? pz - 0.12 : pz;
    mbogaGroup.add(makeBox(0.11, h, 0.11, postMat, adjX, h / 2, adjZ));
  });

  const greenTarpMat = wcMat({ color: 0x1e824c }, 'green_tarp');
  const shelf1 = makeBox(3.6, 0.08, 0.85, woodMat, 0, 1.25, -0.45);
  shelf1.rotation.x = 0.16;
  const tarp1 = makeBox(3.64, 0.03, 0.88, greenTarpMat, 0, 1.28, -0.45);
  tarp1.rotation.x = 0.16;

  const shelf2 = makeBox(3.6, 0.08, 0.85, woodMat, 0, 0.9, 0.35);
  shelf2.rotation.x = 0.18;
  const tarp2 = makeBox(3.64, 0.03, 0.88, greenTarpMat, 0, 0.93, 0.35);
  tarp2.rotation.x = 0.18;

  const shelf3 = makeBox(3.6, 0.08, 0.85, woodMat, 0, 0.54, 1.12);
  shelf3.rotation.x = 0.16;
  const tarp3 = makeBox(3.64, 0.03, 0.88, greenTarpMat, 0, 0.57, 1.12);
  tarp3.rotation.x = 0.16;

  mbogaGroup.add(shelf1, tarp1, shelf2, tarp2, shelf3, tarp3);
  highlightMeshes.mboga?.push(tarp1, tarp2, tarp3);

  function makeProduceContainer(
    type: 'crate' | 'basin' | 'sack',
    w: number,
    h: number,
    d: number,
    colorHex: number,
    x: number,
    y: number,
    z: number,
    tiltX = 0.16
  ): THREE.Group {
    const cont = new THREE.Group();
    cont.position.set(x, y, z);
    cont.rotation.x = tiltX;
    const mat = wcMat({ color: colorHex }, `cont_${colorHex}`);

    if (type === 'crate') {
      cont.add(makeBox(w, 0.03, d, mat, 0, 0.015, 0, null));
      cont.add(makeBox(w, h, 0.03, mat, 0, h / 2, d / 2, 30));
      cont.add(makeBox(w, h, 0.03, mat, 0, h / 2, -d / 2, 30));
      cont.add(makeBox(0.03, h, d, mat, -w / 2, h / 2, 0, 30));
      cont.add(makeBox(0.03, h, d, mat, w / 2, h / 2, 0, 30));
    } else if (type === 'basin') {
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.52, w * 0.38, h, 14), mat);
      bowl.position.y = h / 2;
      bowl.castShadow = true;
      addInkEdges(bowl, 35);
      cont.add(bowl);
    } else if (type === 'sack') {
      const sack = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.48, w * 0.52, h, 12), mat);
      sack.position.y = h / 2;
      sack.castShadow = true;
      addInkEdges(sack, 38);
      const rolledCuff = new THREE.Mesh(new THREE.TorusGeometry(w * 0.47, 0.04, 6, 12), mat);
      rolledCuff.rotation.x = Math.PI / 2;
      rolledCuff.position.y = h;
      cont.add(sack, rolledCuff);
    }
    mbogaGroup.add(cont);
    return cont;
  }

  const melonMat = wcMat(
    { map: makeFruitSkinTexture('#7cb342', 'rgba(46, 125, 50, 0.35)', '#1b5e20') },
    'melon'
  );
  const mangoMats = [
    wcMat({ map: makeFruitSkinTexture('#ffb703', 'rgba(230, 57, 70, 0.55)') }, 'mango1'),
    wcMat({ map: makeFruitSkinTexture('#fb8500', 'rgba(106, 153, 78, 0.45)') }, 'mango2')
  ];
  const orangeMat = wcMat(
    { map: makeFruitSkinTexture('#ff7b00', 'rgba(255, 183, 3, 0.35)') },
    'orange'
  );
  const tomatoMat = wcMat(
    { map: makeFruitSkinTexture('#e63946', 'rgba(255, 107, 107, 0.3)') },
    'tomato'
  );
  const pineMat = wcMat(
    { map: makeFruitSkinTexture('#d4a32a', 'rgba(138, 90, 20, 0.45)', '#7f5513') },
    'pine'
  );
  const crownMat = wcMat({ color: 0x2d6a32 }, 'pine_crown');

  const melonCrate = makeProduceContainer(
    'crate',
    2.45,
    0.22,
    0.76,
    0x8a623c,
    -0.58,
    1.41,
    -0.45,
    0.16
  );
  const melonGeo = new THREE.SphereGeometry(0.175, 14, 12);
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 5; i++) {
      const m = new THREE.Mesh(melonGeo, melonMat);
      m.scale.set(1.22, 0.92, 0.95);
      m.rotation.y = (i + row) * 0.4;
      m.position.set(-0.92 + i * 0.42, 0.18 + row * 0.2, -0.14 + row * 0.22);
      m.castShadow = true;
      addInkEdges(m, 38);
      melonCrate.add(m);
    }
  }

  const sliceTray = makeProduceContainer(
    'crate',
    0.85,
    0.12,
    0.45,
    0xf2eee4,
    -1.35,
    1.35,
    -0.05,
    0.22
  );
  const sliceMat = wcMat({ color: 0xe63946 }, 'melon_slice');
  const rindMat = wcMat({ color: 0x2b7a3d }, 'melon_rind');
  for (let i = 0; i < 4; i++) {
    const slice = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.15, 0.042, 12, 1, false, 0, Math.PI),
      sliceMat
    );
    const rind = new THREE.Mesh(
      new THREE.CylinderGeometry(0.165, 0.165, 0.044, 12, 1, true, 0, Math.PI),
      rindMat
    );
    slice.add(rind);
    slice.rotation.z = Math.PI / 2;
    slice.rotation.y = 0.25;
    slice.position.set(-0.24 + i * 0.16, 0.12, 0);
    addInkEdges(slice, 32);
    sliceTray.add(slice);
  }

  const pineCrate = makeProduceContainer(
    'crate',
    1.15,
    0.22,
    0.76,
    0x3b7a47,
    1.28,
    1.41,
    -0.45,
    0.16
  );
  const pineGeo = new THREE.SphereGeometry(0.115, 12, 10);
  const crownGeo = new THREE.ConeGeometry(0.11, 0.18, 7);
  for (let i = 0; i < 4; i++) {
    const px = -0.35 + (i % 2) * 0.34;
    const pz = -0.14 + Math.floor(i / 2) * 0.28;
    const pBody = new THREE.Mesh(pineGeo, pineMat);
    pBody.scale.set(0.95, 1.32, 0.95);
    pBody.position.set(px, 0.18, pz);
    addInkEdges(pBody, 35);
    const pCrown = new THREE.Mesh(crownGeo, crownMat);
    pCrown.position.set(px, 0.36, pz);
    pineCrate.add(pBody, pCrown);
  }

  const mangoCrate = makeProduceContainer(
    'crate',
    1.45,
    0.22,
    0.76,
    0x9c6f44,
    -1.12,
    1.05,
    0.35,
    0.18
  );
  const mangoGeo = new THREE.SphereGeometry(0.095, 12, 10);
  for (let i = 0; i < 18; i++) {
    const mg = new THREE.Mesh(mangoGeo, mangoMats[i % mangoMats.length] ?? mangoMats[0]!);
    mg.scale.set(1.24, 0.88, 0.94);
    mg.rotation.set(0.2, i * 0.5, 0.1);
    const col = i % 6;
    const row = Math.floor(i / 6);
    mg.position.set(-0.55 + col * 0.22, 0.14 + (row === 1 ? 0.08 : 0.03), -0.22 + row * 0.22);
    mangoCrate.add(mg);
  }

  const orangeCrate = makeProduceContainer(
    'crate',
    1.25,
    0.22,
    0.76,
    0x2b5998,
    0.28,
    1.05,
    0.35,
    0.18
  );
  const orangeGeo = new THREE.SphereGeometry(0.082, 12, 10);
  for (let i = 0; i < 20; i++) {
    const orng = new THREE.Mesh(orangeGeo, orangeMat);
    const col = i % 5;
    const row = Math.floor(i / 5);
    orng.position.set(
      -0.44 + col * 0.22,
      0.14 + (row === 1 || row === 2 ? 0.07 : 0.02),
      -0.24 + row * 0.16
    );
    orangeCrate.add(orng);
  }

  const potatoSack = makeProduceContainer(
    'sack',
    0.78,
    0.34,
    0.78,
    0xc2a378,
    1.42,
    1.02,
    0.36,
    0.14
  );
  const potatoMat = wcMat(
    { map: makeFruitSkinTexture('#bc8a5f', 'rgba(111, 78, 55, 0.35)') },
    'potato'
  );
  const potGeo = new THREE.SphereGeometry(0.078, 10, 8);
  for (let p = 0; p < 14; p++) {
    const pot = new THREE.Mesh(potGeo, potatoMat);
    pot.scale.set(1.25, 0.85, 0.9);
    const ang = (p / 14) * Math.PI * 2;
    const r = (p % 3) * 0.1;
    pot.position.set(Math.cos(ang) * r, 0.33 + (2 - (p % 3)) * 0.03, Math.sin(ang) * r);
    potatoSack.add(pot);
  }

  const limeBasin = makeProduceContainer(
    'basin',
    0.82,
    0.24,
    0.82,
    0xd62828,
    -1.35,
    0.68,
    1.12,
    0.16
  );
  const limeMat = wcMat(
    { map: makeFruitSkinTexture('#8ac926', 'rgba(56, 102, 65, 0.35)') },
    'lime'
  );
  const limeGeo = new THREE.SphereGeometry(0.08, 10, 8);
  for (let i = 0; i < 16; i++) {
    const lm = new THREE.Mesh(limeGeo, limeMat);
    const ang = (i / 16) * Math.PI * 2;
    const r = (i % 3) * 0.11;
    lm.position.set(Math.cos(ang) * r, 0.21 + (2 - (i % 3)) * 0.03, Math.sin(ang) * r);
    limeBasin.add(lm);
  }

  const tomatoCrate = makeProduceContainer(
    'crate',
    1.25,
    0.22,
    0.74,
    0x2b5998,
    -0.22,
    0.69,
    1.12,
    0.16
  );
  const tomGeo = new THREE.SphereGeometry(0.078, 10, 8);
  for (let i = 0; i < 20; i++) {
    const tm = new THREE.Mesh(tomGeo, tomatoMat);
    tm.scale.set(1.06, 0.92, 1.06);
    const col = i % 5;
    const row = Math.floor(i / 5);
    tm.position.set(
      -0.44 + col * 0.22,
      0.14 + (row === 1 || row === 2 ? 0.06 : 0.02),
      -0.22 + row * 0.15
    );
    tomatoCrate.add(tm);
  }

  const greensBasin = makeProduceContainer(
    'basin',
    0.76,
    0.24,
    0.76,
    0xe84393,
    0.85,
    0.68,
    1.12,
    0.16
  );
  const sukumaMat = wcMat({ color: 0x2d6a4f }, 'sukuma');
  const leafGeo = new THREE.SphereGeometry(0.11, 10, 8);
  for (let g = 0; g < 9; g++) {
    const leaf = new THREE.Mesh(leafGeo, sukumaMat);
    leaf.scale.set(1.2, 0.75, 1.1);
    const ang = (g / 9) * Math.PI * 2;
    leaf.position.set(Math.cos(ang) * 0.14, 0.22 + (g % 2) * 0.04, Math.sin(ang) * 0.14);
    greensBasin.add(leaf);
  }

  const onionSack = makeProduceContainer(
    'sack',
    0.74,
    0.32,
    0.74,
    0xc2a378,
    1.32,
    0.67,
    1.02,
    0.14
  );
  const onionMat = wcMat(
    { map: makeFruitSkinTexture('#9d4edd', 'rgba(89, 13, 34, 0.45)') },
    'onion'
  );
  const onionGeo = new THREE.SphereGeometry(0.072, 10, 8);
  for (let o = 0; o < 15; o++) {
    const on = new THREE.Mesh(onionGeo, onionMat);
    const ang = (o / 15) * Math.PI * 2;
    const r = (o % 3) * 0.1;
    on.position.set(Math.cos(ang) * r, 0.31 + (2 - (o % 3)) * 0.03, Math.sin(ang) * r);
    onionSack.add(on);
  }

  makeProduceContainer('crate', 0.62, 0.24, 0.46, 0x8a623c, -2.28, 0.0, 0.65, 0);
  makeProduceContainer('crate', 0.62, 0.24, 0.46, 0x9c6f44, -2.26, 0.24, 0.68, 0);

  [
    { price: '50/=', x: -0.25, y: 1.56, z: -0.28 },
    { price: '30/=', x: -1.12, y: 1.24, z: 0.42 },
    { price: '20/=', x: -1.35, y: 0.9, z: 1.12 }
  ].forEach((s) => {
    const signHolder = new THREE.Group();
    signHolder.position.set(s.x, s.y, s.z);
    signHolder.rotation.y = 0.08;
    const stick = makeBox(0.02, 0.24, 0.02, postMat, 0, 0.04, -0.012);
    const signMesh = makeBox(
      0.24,
      0.26,
      0.018,
      wcMat({ map: makeCardboardSign(s.price) }),
      0,
      0.2,
      0
    );
    signHolder.add(stick, signMesh);
    mbogaGroup.add(signHolder);
  });

  const bananaGroup = new THREE.Group();
  bananaGroup.position.set(1.52, 2.02, 0.95);
  const bananaMat = wcMat({ color: 0xf7d02c }, 'banana');
  const banGeo = new THREE.CylinderGeometry(0.022, 0.018, 0.22, 8);
  for (let b = 0; b < 7; b++) {
    const ban = new THREE.Mesh(banGeo, bananaMat);
    const angle = (b / 7) * Math.PI * 2;
    ban.position.set(Math.cos(angle) * 0.055, -0.15, Math.sin(angle) * 0.055);
    ban.rotation.z = Math.cos(angle) * 0.28;
    ban.rotation.x = Math.sin(angle) * 0.28;
    addInkEdges(ban, 30);
    bananaGroup.add(ban);
  }
  mbogaGroup.add(bananaGroup);

  const mbogaRoof = buildDetailedMabatiRoof(4.15, 2.65, 2.66, 0.17, 0.02, mabatiMat, 0x3b7a47);
  const mbogaSign = makeBox(2.48, 0.64, 0.08, wcMat({ map: makeMbogaSignBoard() }), 0, 0.45, 0.72);
  mbogaRoof.add(mbogaSign);

  sealSlopedRoofGaps(mbogaGroup, {
    wallTopY: 2.45,
    roofY: 2.66,
    tiltX: 0.17,
    backZ: -1.05,
    frontZ: 0.75,
    backWidth: 3.75,
    backThick: 0.1,
    sideXs: [-1.85],
    sideThick: 0.08,
    plankMat: darkWoodMat
  });

  const awningGroup = new THREE.Group();
  awningGroup.position.set(0, -0.28, 1.38);
  awningGroup.rotation.x = 0.45;
  const stripeCount = 14;
  const stripeW = 3.85 / stripeCount;
  for (let i = 0; i < stripeCount; i++) {
    const sMat = wcMat(
      { color: i % 2 === 0 ? 0x4ca64c : 0xe9f5e6 },
      i % 2 === 0 ? 'awn_g' : 'awn_w'
    );
    awningGroup.add(
      makeBox(stripeW, 0.03, 1.15, sMat, -1.925 + stripeW * (i + 0.5), 0, 0.52, null)
    );
  }
  mbogaRoof.add(awningGroup);
  mbogaGroup.add(mbogaRoof);
  roofGroups.push(mbogaRoof);
  registerInteractive(mbogaGroup, mbogaInfo);

  // =========================================================================
  // SHOP 2 (CENTER FRONT): MAMA MORAA FANTA KIOSK
  // =========================================================================
  const fantaGroup = new THREE.Group();
  fantaGroup.position.set(-0.75, 0, 0.92);
  fantaGroup.rotation.y = 0.035;
  scene.add(fantaGroup);

  const fantaFrontMat = wcMat({ map: makeFantaFrontTexture() }, 'fanta_front_mat');
  const fantaSideMat = wcMat({ map: makeFantaSideTexture() }, 'fanta_side_mat');
  const fantaOrangeMat = wcMat({ map: makeWeatheredWallTexture('#f26518') }, 'fanta_wall');

  const fantaBack = makeBox(2.45, 2.45, 0.12, fantaOrangeMat, 0, 1.225, -0.97);
  const fantaLeft = makeBox(0.12, 2.45, 2.05, fantaOrangeMat, -1.17, 1.225, 0);
  const fantaRight = makeBox(0.12, 2.45, 2.05, fantaOrangeMat, 1.17, 1.225, 0);
  const fantaFrontBot = makeBox(2.45, 0.88, 0.12, fantaOrangeMat, 0, 0.44, 0.97);
  const fantaFrontTop = makeBox(2.45, 0.4, 0.12, fantaOrangeMat, 0, 2.25, 0.97);
  const fantaPillarL = makeBox(0.2, 1.17, 0.12, fantaOrangeMat, -1.13, 1.465, 0.97);
  const fantaPillarR = makeBox(0.2, 1.17, 0.12, fantaOrangeMat, 1.13, 1.465, 0.97);
  fantaGroup.add(
    fantaBack,
    fantaLeft,
    fantaRight,
    fantaFrontBot,
    fantaFrontTop,
    fantaPillarL,
    fantaPillarR
  );
  highlightMeshes.fanta?.push(fantaBack, fantaFrontBot, fantaFrontTop);

  fantaGroup.add(makeBox(2.47, 0.84, 0.04, fantaFrontMat, 0, 0.42, 1.03));
  fantaGroup.add(makeBox(0.04, 2.35, 1.95, fantaSideMat, -1.24, 1.22, 0));

  const fantaSideDoor = makeHingedDoor(
    0.76,
    1.85,
    0.05,
    wcMat({ color: 0xd95b16 }, 'fanta_door'),
    1.23,
    0.05,
    -0.25,
    0.0
  );
  fantaSideDoor.rotation.y = Math.PI / 2;
  fantaGroup.add(fantaSideDoor);

  fantaGroup.add(makeBox(2.55, 0.08, 0.44, fantaOrangeMat, 0, 0.9, 1.12));

  fantaGroup.add(makeBox(0.05, 0.06, 0.34, postMat, -1.04, 1.27, -0.74));
  fantaGroup.add(makeBox(0.05, 0.06, 0.34, postMat, 1.04, 1.27, -0.74));
  fantaGroup.add(makeBox(2.15, 0.07, 0.36, woodMat, 0, 1.32, -0.74));

  fantaGroup.add(makeBox(0.05, 0.06, 0.34, postMat, -1.04, 1.73, -0.74));
  fantaGroup.add(makeBox(0.05, 0.06, 0.34, postMat, 1.04, 1.73, -0.74));
  fantaGroup.add(makeBox(2.15, 0.07, 0.36, woodMat, 0, 1.78, -0.74));

  const fantaShelfColors = [0xf4c430, 0x2e8b57, 0x26539c, 0xd62828, 0xf26518];
  for (let i = 0; i < 8; i++) {
    const bx = -0.84 + (i % 4) * 0.56;
    const shelfTopY = i < 4 ? 1.355 : 1.815;
    const boxH = 0.22;
    const goodsBox = makeBox(
      0.34,
      boxH,
      0.24,
      wcMat({ color: fantaShelfColors[i % fantaShelfColors.length] }, `f_stk_${i % 5}`),
      bx,
      shelfTopY + boxH * 0.5,
      -0.74
    );
    goodsBox.add(makeBox(0.35, 0.03, 0.25, woodMat, 0, boxH * 0.5 - 0.01, 0, 24));
    fantaGroup.add(goodsBox);
  }

  [-0.78, -0.44].forEach((sx, sIdx) => {
    const sackH = 0.38;
    const sack = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, sackH, 10), sackMat);
    sack.position.set(sx, sackH * 0.5, -0.62 + sIdx * 0.04);
    sack.castShadow = true;
    sack.receiveShadow = true;
    addInkEdges(sack, 34);
    const sackTop = new THREE.Mesh(new THREE.SphereGeometry(0.145, 10, 8), sackMat);
    sackTop.scale.set(1.0, 0.35, 1.0);
    sackTop.position.set(sx, sackH, -0.62 + sIdx * 0.04);
    fantaGroup.add(sack, sackTop);
  });

  const crateShellMat = wcMat({ color: 0xe85d04 }, 'fanta_crate');
  const crateBlueMat = wcMat({ color: 0x1d4ed8 }, 'fanta_crate_blue');
  const bottleGeo = new THREE.CylinderGeometry(0.026, 0.032, 0.22, 8);

  fantaGroup.add(makeBox(0.56, 0.56, 0.48, woodMat, 0.66, 0.28, 0.36));
  [0, 1].forEach((tier) => {
    const fantaCrate = new THREE.Group();
    fantaCrate.position.set(0.66, 0.56 + tier * 0.22, 0.36);
    fantaCrate.add(
      makeBox(0.46, 0.22, 0.34, tier === 0 ? crateBlueMat : crateShellMat, 0, 0.11, 0)
    );
    for (let b = 0; b < 8; b++) {
      const bx = -0.15 + (b % 4) * 0.1;
      const bz = -0.07 + Math.floor(b / 4) * 0.14;
      const bMat = wcMat(
        { color: b % 2 === 0 ? 0xff7b00 : 0xd62828 },
        b % 2 === 0 ? 'soda_orange' : 'soda_red'
      );
      const bottle = new THREE.Mesh(bottleGeo, bMat);
      bottle.position.set(bx, 0.24, bz);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.022, 0.05, 8), bMat);
      neck.position.set(bx, 0.37, bz);
      fantaCrate.add(bottle, neck);
    }
    fantaGroup.add(fantaCrate);
  });

  const fantaRoof = buildDetailedMabatiRoof(2.95, 2.75, 2.63, 0.14, -0.02, mabatiMat, 0xd95b16);
  const fantaHeader = makeBox(
    2.44,
    0.68,
    0.08,
    wcMat({ map: makeFantaHeaderBoard() }),
    0,
    0.46,
    0.72
  );
  fantaRoof.add(fantaHeader);

  sealSlopedRoofGaps(fantaGroup, {
    wallTopY: 2.45,
    roofY: 2.63,
    tiltX: 0.14,
    backZ: -0.97,
    frontZ: 0.97,
    backWidth: 2.45,
    backThick: 0.12,
    sideXs: [-1.17, 1.17],
    sideThick: 0.12,
    plankMat: woodMat
  });

  const fantaTyre = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.11, 10, 18),
    wcMat({ color: 0x2c2a29 }, 'tyre')
  );
  fantaTyre.rotation.x = Math.PI / 2;
  fantaTyre.position.set(-0.55, 0.16, -0.45);
  fantaTyre.castShadow = true;
  addInkEdges(fantaTyre, 35);
  fantaRoof.add(fantaTyre);

  fantaGroup.add(fantaRoof);
  roofGroups.push(fantaRoof);
  registerInteractive(fantaGroup, fantaInfo);

  // =========================================================================
  // SHOP 3 (ELEVATED RIGHT): JUMBO COCA-COLA KIOSK
  // =========================================================================
  const cokeGroup = new THREE.Group();
  cokeGroup.position.set(0, 0.86, 0);
  platformGroup.add(cokeGroup);

  const cokeMat = wcMat({ map: makeCocaColaTexture() }, 'coke_front_mat');
  const cokeRedMat = wcMat({ map: makeWeatheredWallTexture('#c81d25') }, 'coke_wall');

  const cokeBack = makeBox(2.85, 2.85, 0.12, cokeRedMat, 0, 1.425, -1.12);
  const cokeLeft = makeBox(0.12, 2.85, 2.35, cokeRedMat, -1.36, 1.425, 0);
  const cokeRight = makeBox(0.12, 2.85, 2.35, cokeRedMat, 1.36, 1.425, 0);
  const cokeFrontBot = makeBox(2.85, 0.9, 0.12, cokeRedMat, 0, 0.45, 1.12);
  const cokeFrontTop = makeBox(2.85, 0.65, 0.12, cokeRedMat, 0, 2.525, 1.12);
  const cokePillarL = makeBox(0.22, 1.3, 0.12, cokeRedMat, -1.31, 1.55, 1.12);
  const cokePillarR = makeBox(0.22, 1.3, 0.12, cokeRedMat, 1.31, 1.55, 1.12);
  cokeGroup.add(
    cokeBack,
    cokeLeft,
    cokeRight,
    cokeFrontBot,
    cokeFrontTop,
    cokePillarL,
    cokePillarR
  );
  highlightMeshes.coke?.push(cokeBack, cokeFrontBot, cokeFrontTop);

  cokeGroup.add(makeBox(2.87, 0.88, 0.04, cokeMat, 0, 0.44, 1.18));
  cokeGroup.add(makeBox(2.65, 0.07, 0.36, woodMat, 0, 0.92, 1.14));

  const cokeSideDoor = makeHingedDoor(
    0.8,
    1.92,
    0.05,
    wcMat({ color: 0x9e161d }, 'coke_door'),
    -1.42,
    0.04,
    0.56,
    0.0
  );
  cokeSideDoor.rotation.y = -Math.PI / 2;
  cokeGroup.add(cokeSideDoor);

  cokeGroup.add(makeBox(0.05, 0.06, 0.34, postMat, -1.19, 1.43, -0.88));
  cokeGroup.add(makeBox(0.05, 0.06, 0.34, postMat, 1.19, 1.43, -0.88));
  cokeGroup.add(makeBox(2.45, 0.07, 0.36, woodMat, 0, 1.48, -0.88));

  cokeGroup.add(makeBox(0.05, 0.06, 0.34, postMat, -1.19, 1.91, -0.88));
  cokeGroup.add(makeBox(0.05, 0.06, 0.34, postMat, 1.19, 1.91, -0.88));
  cokeGroup.add(makeBox(2.45, 0.07, 0.36, woodMat, 0, 1.96, -0.88));

  const cokeShelfColors = [0xf8fafc, 0xc81d25, 0x2e8b57, 0xf4c430, 0x1d4ed8];
  for (let i = 0; i < 10; i++) {
    const bx = -1.0 + (i % 5) * 0.5;
    const shelfTopY = i < 5 ? 1.515 : 1.995;
    const boxH = 0.22;
    const cBox = makeBox(
      0.32,
      boxH,
      0.24,
      wcMat({ color: cokeShelfColors[i % cokeShelfColors.length] }, `c_stk_${i % 5}`),
      bx,
      shelfTopY + boxH * 0.5,
      -0.88
    );
    cBox.add(makeBox(0.33, 0.03, 0.25, darkWoodMat, 0, boxH * 0.5 - 0.01, 0, 24));
    cokeGroup.add(cBox);
  }

  [0.65, 0.98].forEach((sx, idx) => {
    const sackH = idx === 0 ? 0.42 : 0.34;
    const sack = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, sackH, 10), sackMat);
    sack.position.set(sx, sackH * 0.5, -0.72);
    sack.castShadow = true;
    sack.receiveShadow = true;
    addInkEdges(sack, 34);
    cokeGroup.add(sack);
  });

  const cokeCrateMat = wcMat({ color: 0xb91c1c }, 'coke_crate');
  const spriteCrateMat = wcMat({ color: 0x15803d }, 'sprite_crate');
  cokeGroup.add(makeBox(0.56, 0.62, 0.48, woodMat, -0.68, 0.31, 0.45));
  [0, 1].forEach((tier) => {
    const cokeCrate = new THREE.Group();
    cokeCrate.position.set(-0.68, 0.62 + tier * 0.22, 0.45);
    cokeCrate.add(
      makeBox(0.46, 0.22, 0.34, tier === 0 ? spriteCrateMat : cokeCrateMat, 0, 0.11, 0)
    );
    for (let b = 0; b < 8; b++) {
      const bx = -0.15 + (b % 4) * 0.1;
      const bz = -0.07 + Math.floor(b / 4) * 0.14;
      const bMat = wcMat(
        { color: b % 3 === 0 ? 0x2e8b57 : 0x231d19 },
        b % 3 === 0 ? 'soda_sprite' : 'soda_coke'
      );
      const bottle = new THREE.Mesh(bottleGeo, bMat);
      bottle.position.set(bx, 0.24, bz);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.022, 0.05, 8), bMat);
      neck.position.set(bx, 0.37, bz);
      cokeCrate.add(bottle, neck);
    }
    cokeGroup.add(cokeCrate);
  });

  const cokeRoof = buildDetailedMabatiRoof(3.4, 2.95, 3.0, 0.11, 0.025, mabatiMat, 0x9e161d);
  const jumboHeader = makeBox(
    2.52,
    0.64,
    0.08,
    wcMat({ map: makeJumboHeaderBoard() }),
    -0.18,
    0.45,
    0.78
  );
  cokeRoof.add(jumboHeader);

  const cokeTyre = new THREE.Mesh(
    new THREE.TorusGeometry(0.35, 0.12, 10, 18),
    wcMat({ color: 0x2c2a29 }, 'tyre')
  );
  cokeTyre.rotation.x = Math.PI / 2;
  cokeTyre.position.set(0.75, 0.18, -0.35);
  cokeTyre.castShadow = true;
  addInkEdges(cokeTyre, 35);
  cokeRoof.add(cokeTyre);

  sealSlopedRoofGaps(cokeGroup, {
    wallTopY: 2.85,
    roofY: 3.0,
    tiltX: 0.11,
    backZ: -1.12,
    frontZ: 1.12,
    backWidth: 2.85,
    backThick: 0.12,
    sideXs: [-1.36, 1.36],
    sideThick: 0.12,
    plankMat: woodMat
  });

  cokeGroup.add(cokeRoof);
  roofGroups.push(cokeRoof);
  registerInteractive(cokeGroup, cokeInfo);

  return {
    mbogaGroup,
    fantaGroup,
    cokeGroup,
    mbogaRoof,
    fantaRoof,
    cokeRoof,
    bananaGroup
  };
}
