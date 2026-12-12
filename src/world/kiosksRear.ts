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
import { dukaInfo, gasShopInfo, toiletInfo, waterInfo } from '../data/lore.ts';
import { highlightMeshes, roofGroups } from '../state/store.ts';
import {
  makeDukaExteriorPriceBoard,
  makeDukaSignBoard,
  makeGasPriceBoard,
  makeKokoHeaderBoard,
  makeToiletSign,
  makeWallPoster
} from '../textures/signage.ts';
import {
  makeChippedGasCylinderTexture,
  makeMabatiTexture,
  makeWeatheredWallTexture,
  makeWoodTexture
} from '../textures/surfaces.ts';

export interface RearKiosksResult {
  gasShopGroup: THREE.Group;
  dukaGroup: THREE.Group;
  waterYardGroup: THREE.Group;
  toiletGroup: THREE.Group;
  gasRoof: THREE.Group;
  dukaRoof: THREE.Group;
  toiletRoof: THREE.Group;
}

export function buildRearKiosksAndUtilities(scene: THREE.Scene): RearKiosksResult {
  const woodMat = wcMat({ map: makeWoodTexture('#966f49', '#5a3d24') }, 'wood');
  const darkWoodMat = wcMat({ map: makeWoodTexture('#6e4e32', '#3f2b1a') }, 'dark_wood');
  const postMat = wcMat({ color: 0x5c422c }, 'post');
  const barkMat = wcMat({ color: 0x624933 }, 'bark');
  const steelMat = wcMat({ color: 0x4a4e52 }, 'steel');
  const stoneMat = wcMat({ color: 0x9c9286 }, 'stone');
  const mabatiMat = wcMat({ map: makeMabatiTexture(0.72) }, 'mabati');
  const cleanMabatiMat = wcMat({ map: makeMabatiTexture(0.38) }, 'clean_mabati');

  // =========================================================================
  // SHOP 4 (REAR LEFT, FACING BACK STREET -Z): KOKO GAS DEPOT
  // =========================================================================
  const gasShopGroup = new THREE.Group();
  gasShopGroup.position.set(-5.25, 0, -4.45);
  gasShopGroup.rotation.y = Math.PI - 0.16;
  scene.add(gasShopGroup);

  const gasWallMat = wcMat({ map: makeWeatheredWallTexture('#356391') }, 'gas_wall');
  const gasBack = makeBox(3.25, 2.68, 0.12, gasWallMat, 0, 1.34, -1.07);
  const gasLeft = makeBox(0.12, 2.68, 2.25, gasWallMat, -1.56, 1.34, 0);
  const gasRight = makeBox(0.12, 2.68, 2.25, gasWallMat, 1.56, 1.34, 0);
  const gasFrontBot = makeBox(3.25, 0.88, 0.12, gasWallMat, 0, 0.44, 1.07);
  const gasFrontTop = makeBox(3.25, 0.48, 0.12, gasWallMat, 0, 2.44, 1.07);
  const gasFrontLeftPillar = makeBox(0.22, 1.32, 0.12, gasWallMat, -1.51, 1.54, 1.07);
  const gasFrontRightPillar = makeBox(1.06, 1.32, 0.12, gasWallMat, 1.09, 1.54, 1.07);
  gasShopGroup.add(
    gasBack,
    gasLeft,
    gasRight,
    gasFrontBot,
    gasFrontTop,
    gasFrontLeftPillar,
    gasFrontRightPillar
  );
  highlightMeshes.gas?.push(gasBack, gasFrontBot, gasFrontTop);

  gasShopGroup.add(makeBox(1.96, 0.06, 0.28, woodMat, -0.42, 0.9, 1.08));

  const gasDoor = makeHingedDoor(
    0.86,
    1.98,
    0.06,
    wcMat({ color: 0x224363 }, 'gas_door'),
    1.06,
    0.02,
    1.13,
    0.0
  );
  gasShopGroup.add(gasDoor);

  const gasFrontPoster = makeBox(
    0.46,
    0.64,
    0.03,
    wcMat({ map: makeWallPoster('KOKO', 'SMART FUEL', '#2f7f9e', '#d64522') }),
    1.64,
    1.48,
    0.35
  );
  gasFrontPoster.rotation.y = Math.PI / 2;
  gasShopGroup.add(gasFrontPoster);

  const cylColors = [0xe86c24, 0x2574a9, 0xc82333, 0x2e8b57];
  const cylGroup = new THREE.Group();
  cylGroup.position.set(-0.46, 0, 1.44);
  gasShopGroup.add(cylGroup);

  const cylTextures = [
    wcMat({ map: makeChippedGasCylinderTexture('#e86c24', 'PRO GAS', '#b8430c') }, 'cyl_pro'),
    wcMat({ map: makeChippedGasCylinderTexture('#2574a9', 'AFRI GAS', '#154c73') }, 'cyl_afri'),
    wcMat({ map: makeChippedGasCylinderTexture('#c82333', 'TOTAL GAS', '#8c121e') }, 'cyl_tot'),
    wcMat({ map: makeChippedGasCylinderTexture('#2e8b57', 'K-GAS', '#1b5735') }, 'cyl_kgas')
  ];

  for (let row = 0; row < 2; row++) {
    const count = 4 - row;
    const cH = row === 0 ? 0.38 : 0.3;
    const cR = row === 0 ? 0.13 : 0.115;
    const baseY = row === 0 ? 0 : 0.38;

    for (let c = 0; c < count; c++) {
      const cx = -(count - 1) * (cR * 1.12) + c * (cR * 2.24);
      const colIdx = (row + c) % cylTextures.length;
      const cMat = cylTextures[colIdx] ?? cylTextures[0]!;
      const guardMat = wcMat({ color: cylColors[colIdx] ?? cylColors[0]! }, `guard_${colIdx}`);

      const body = new THREE.Mesh(new THREE.CylinderGeometry(cR, cR, cH * 0.78, 14), cMat);
      body.position.set(cx, baseY + cH * 0.39, 0);
      body.rotation.y = row * 0.7 + c * 0.5;
      body.castShadow = true;
      addInkEdges(body, 32);

      const collarRing = new THREE.Mesh(new THREE.TorusGeometry(cR * 0.65, 0.022, 6, 12), guardMat);
      collarRing.rotation.x = Math.PI / 2;
      collarRing.position.set(cx, baseY + cH * 0.84, 0);

      const valve = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018, 0.024, 0.06, 8),
        wcMat({ color: 0xd4af37 }, 'brass')
      );
      valve.position.set(cx, baseY + cH * 0.88, 0);

      cylGroup.add(body, collarRing, valve);
    }
  }

  const gasPriceSign = makeBox(
    0.74,
    0.94,
    0.04,
    wcMat({ map: makeGasPriceBoard() }),
    -1.52,
    0.5,
    1.44
  );
  gasPriceSign.rotation.x = -0.14;
  gasPriceSign.rotation.y = 0.16;
  gasShopGroup.add(gasPriceSign);

  const gasTable = makeBox(0.78, 0.06, 0.46, woodMat, -0.92, 0.76, 0.32);
  gasShopGroup.add(
    gasTable,
    makeBox(0.06, 0.74, 0.06, postMat, -1.24, 0.37, 0.14),
    makeBox(0.06, 0.74, 0.06, postMat, -0.6, 0.37, 0.14),
    makeBox(0.06, 0.74, 0.06, postMat, -1.24, 0.37, 0.5),
    makeBox(0.06, 0.74, 0.06, postMat, -0.6, 0.37, 0.5)
  );
  const ledgerCover = makeBox(
    0.28,
    0.025,
    0.2,
    wcMat({ color: 0x1b5735 }, 'ledger_cov'),
    -0.92,
    0.805,
    0.32
  );
  const ledgerPages = makeBox(
    0.25,
    0.02,
    0.18,
    wcMat({ color: 0xfcf8ee }, 'ledger_pg'),
    -0.92,
    0.82,
    0.32
  );
  const ledgerPen = makeBox(
    0.14,
    0.014,
    0.014,
    wcMat({ color: 0x1d4ed8 }, 'pen_b'),
    -0.75,
    0.8,
    0.38
  );
  ledgerPen.rotation.y = 0.45;
  gasShopGroup.add(ledgerCover, ledgerPages, ledgerPen);

  gasShopGroup.add(makeBox(2.65, 0.07, 0.38, steelMat, -0.1, 1.15, -0.82));
  gasShopGroup.add(makeBox(2.65, 0.07, 0.38, steelMat, -0.1, 1.72, -0.82));
  gasShopGroup.add(makeBox(2.65, 0.05, 0.05, steelMat, -0.1, 1.52, -0.65));
  for (let sc = 0; sc < 4; sc++) {
    const sx = -1.05 + sc * 0.62;
    const spareCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.13, 0.38, 12),
      cylTextures[sc % cylTextures.length] ?? cylTextures[0]!
    );
    spareCyl.position.set(sx, 1.38, -0.82);
    addInkEdges(spareCyl, 32);
    gasShopGroup.add(spareCyl);

    const boxMat = wcMat({ color: sc % 2 === 0 ? 0x2f7f9e : 0xd64522 }, `koko_box_${sc % 2}`);
    gasShopGroup.add(makeBox(0.38, 0.24, 0.26, boxMat, sx, 1.88, -0.82));
  }
  for (let fc = 0; fc < 3; fc++) {
    const floorCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.15, 0.48, 12),
      cylTextures[(fc + 1) % cylTextures.length] ?? cylTextures[0]!
    );
    floorCyl.position.set(0.55 + fc * 0.36, 0.24, -0.78);
    addInkEdges(floorCyl, 32);
    gasShopGroup.add(floorCyl);
  }

  const gasRoof = buildDetailedMabatiRoof(3.65, 2.75, 2.77, 0.07, -0.015, mabatiMat, 0x224363);
  const kokoSign = makeBox(
    2.35,
    0.64,
    0.08,
    wcMat({ map: makeKokoHeaderBoard() }),
    0.25,
    0.44,
    0.76
  );
  gasRoof.add(kokoSign);

  sealSlopedRoofGaps(gasShopGroup, {
    wallTopY: 2.68,
    roofY: 2.77,
    tiltX: 0.07,
    backZ: -1.07,
    frontZ: 1.07,
    backWidth: 3.25,
    backThick: 0.12,
    sideXs: [-1.56, 1.56],
    sideThick: 0.12,
    plankMat: woodMat
  });

  gasShopGroup.add(gasRoof);
  roofGroups.push(gasRoof);
  registerInteractive(gasShopGroup, gasShopInfo);

  // =========================================================================
  // SHOP 5 (REAR RIGHT, FACING BACK STREET -Z): BARAKA MINI DUKA
  // =========================================================================
  const dukaGroup = new THREE.Group();
  dukaGroup.position.set(0.65, 0, -4.65);
  dukaGroup.rotation.y = Math.PI + 0.14;
  scene.add(dukaGroup);

  const dukaWallMat = wcMat({ map: makeWeatheredWallTexture('#368f55') }, 'duka_wall');
  const dukaBack = makeBox(2.95, 2.48, 0.12, dukaWallMat, 0, 1.24, -0.96);
  const dukaLeft = makeBox(0.12, 2.48, 2.04, dukaWallMat, -1.42, 1.24, 0);
  const dukaRight = makeBox(0.12, 2.48, 2.04, dukaWallMat, 1.42, 1.24, 0);
  const dukaFrontBot = makeBox(2.95, 0.88, 0.12, dukaWallMat, 0, 0.44, 0.96);
  const dukaFrontTop = makeBox(2.95, 0.42, 0.12, dukaWallMat, 0, 2.27, 0.96);
  const dukaPillarL = makeBox(0.22, 1.18, 0.12, dukaWallMat, -1.36, 1.47, 0.96);
  const dukaPillarR = makeBox(1.02, 1.18, 0.12, dukaWallMat, 0.96, 1.47, 0.96);
  dukaGroup.add(
    dukaBack,
    dukaLeft,
    dukaRight,
    dukaFrontBot,
    dukaFrontTop,
    dukaPillarL,
    dukaPillarR
  );
  highlightMeshes.duka?.push(dukaBack, dukaFrontBot, dukaFrontTop);

  dukaGroup.add(makeBox(1.72, 0.06, 0.28, woodMat, -0.39, 0.9, 0.98));

  const grilleGroup = new THREE.Group();
  grilleGroup.position.set(-0.39, 0.92, 0.97);
  const grilleMat = wcMat({ color: 0x2a2f33 }, 'duka_grille');
  const winW = 1.66;
  const winH = 1.12;

  grilleGroup.add(makeBox(winW, 0.028, 0.028, grilleMat, 0, winH - 0.014, 0));
  grilleGroup.add(makeBox(winW, 0.028, 0.028, grilleMat, 0, 0.014, 0));
  grilleGroup.add(makeBox(0.028, winH, 0.028, grilleMat, -winW * 0.5 + 0.014, winH * 0.5, 0));
  grilleGroup.add(makeBox(0.028, winH, 0.028, grilleMat, winW * 0.5 - 0.014, winH * 0.5, 0));

  const hatchHalfW = 0.46;
  const hatchTopY = 0.84;
  grilleGroup.add(makeBox(hatchHalfW * 2 + 0.03, 0.026, 0.026, grilleMat, 0, hatchTopY, 0));
  grilleGroup.add(makeBox(0.026, hatchTopY, 0.026, grilleMat, -hatchHalfW, hatchTopY * 0.5, 0));
  grilleGroup.add(makeBox(0.026, hatchTopY, 0.026, grilleMat, hatchHalfW, hatchTopY * 0.5, 0));

  [-0.68, -0.57, 0.57, 0.68].forEach((bx) => {
    grilleGroup.add(makeBox(0.018, winH - 0.03, 0.018, grilleMat, bx, winH * 0.5, 0));
  });
  [-0.3, -0.15, 0.0, 0.15, 0.3].forEach((bx) => {
    const upperH = winH - hatchTopY - 0.02;
    grilleGroup.add(makeBox(0.018, upperH, 0.018, grilleMat, bx, hatchTopY + upperH * 0.5, 0));
  });

  [0.28, 0.56, 0.84].forEach((by) => {
    const wingW = winW * 0.5 - hatchHalfW;
    grilleGroup.add(makeBox(wingW, 0.018, 0.018, grilleMat, -hatchHalfW - wingW * 0.5, by, 0));
    grilleGroup.add(makeBox(wingW, 0.018, 0.018, grilleMat, hatchHalfW + wingW * 0.5, by, 0));
  });
  dukaGroup.add(grilleGroup);

  const dukaPriceBoard = makeBox(
    1.24,
    0.72,
    0.045,
    wcMat({ map: makeDukaExteriorPriceBoard() }),
    -0.39,
    0.44,
    1.045
  );
  dukaGroup.add(dukaPriceBoard);

  dukaGroup.add(makeBox(0.05, 0.06, 0.38, postMat, -1.24, 1.5, -0.78));
  dukaGroup.add(makeBox(0.05, 0.06, 0.38, postMat, 1.24, 1.5, -0.78));
  dukaGroup.add(makeBox(2.55, 0.08, 0.42, woodMat, 0, 1.55, -0.78));

  dukaGroup.add(makeBox(0.05, 0.06, 0.38, postMat, -1.24, 1.93, -0.78));
  dukaGroup.add(makeBox(0.05, 0.06, 0.38, postMat, 1.24, 1.93, -0.78));
  dukaGroup.add(makeBox(2.55, 0.08, 0.42, woodMat, 0, 1.98, -0.78));

  const stockColors = [0xf4c430, 0xe63946, 0x2b6cb0, 0x2e8b57, 0xf26518];
  for (let s = 0; s < 10; s++) {
    const sx = -1.05 + (s % 5) * 0.52;
    const shelfTopY = s < 5 ? 1.59 : 2.02;
    const boxH = 0.22;
    const dStock = makeBox(
      0.32,
      boxH,
      0.24,
      wcMat({ color: stockColors[s % stockColors.length] }, `stk_${s % 5}`),
      sx,
      shelfTopY + boxH * 0.5,
      -0.78
    );
    dStock.add(makeBox(0.33, 0.03, 0.25, darkWoodMat, 0, boxH * 0.5 - 0.01, 0, 24));
    dukaGroup.add(dStock);
  }

  const dukaDoor = makeHingedDoor(
    0.82,
    1.94,
    0.06,
    wcMat({ color: 0x15452a }, 'duka_door'),
    0.84,
    0.02,
    1.03,
    0.0
  );
  dukaGroup.add(dukaDoor);

  const dukaPoster = makeBox(
    0.42,
    0.58,
    0.03,
    wcMat({ map: makeWallPoster('DUKA', 'KARIBU', '#39a845', '#d62828') }),
    -1.49,
    1.52,
    0.35
  );
  dukaPoster.rotation.y = -Math.PI / 2;
  dukaGroup.add(dukaPoster);

  const dukaRoof = buildDetailedMabatiRoof(3.25, 2.55, 2.57, 0.07, 0.015, cleanMabatiMat, 0x15452a);
  const dukaSign = makeBox(2.45, 0.62, 0.08, wcMat({ map: makeDukaSignBoard() }), 0, 0.42, 0.7);
  dukaRoof.add(dukaSign);

  sealSlopedRoofGaps(dukaGroup, {
    wallTopY: 2.48,
    roofY: 2.57,
    tiltX: 0.07,
    backZ: -0.96,
    frontZ: 0.96,
    backWidth: 2.95,
    backThick: 0.12,
    sideXs: [-1.42, 1.42],
    sideThick: 0.12,
    plankMat: woodMat
  });

  dukaGroup.add(dukaRoof);
  roofGroups.push(dukaRoof);
  registerInteractive(dukaGroup, dukaInfo);

  // =========================================================================
  // REAR WATER POINT: JOJO WATER TANKS & OUTWARD-FACING TAP STAND
  // =========================================================================
  const waterYardGroup = new THREE.Group();
  waterYardGroup.position.set(6.85, 0, -2.35);
  waterYardGroup.rotation.y = -0.24;
  scene.add(waterYardGroup);

  const plinth = makeBox(2.45, 0.36, 2.35, stoneMat, 0, 0.18, 0);
  waterYardGroup.add(plinth);
  highlightMeshes.water?.push(plinth);

  function buildBlackRibbedTank(radius: number, height: number): THREE.Group {
    const tg = new THREE.Group();
    const blackTankMat = wcMat({ color: 0x26292e }, 'jojo_tank');
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, height, 18),
      blackTankMat
    );
    body.position.y = height / 2;
    body.castShadow = true;
    addInkEdges(body, 32);
    tg.add(body);

    for (let r = 1; r <= 6; r++) {
      const ribY = (r / 7) * height;
      const rib = new THREE.Mesh(
        new THREE.TorusGeometry(radius + 0.015, 0.022, 6, 18),
        blackTankMat
      );
      rib.rotation.x = Math.PI / 2;
      rib.position.y = ribY;
      tg.add(rib);
    }

    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.35),
      blackTankMat
    );
    dome.position.y = height - radius * 0.42;
    tg.add(dome);

    const lid = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.28, radius * 0.3, 0.14, 12),
      blackTankMat
    );
    lid.position.y = height + 0.22;
    addInkEdges(lid, 30);
    tg.add(lid);

    return tg;
  }

  const lowerTank = buildBlackRibbedTank(0.72, 1.48);
  lowerTank.position.set(0, 0.36, 0);
  waterYardGroup.add(lowerTank);

  const towerPosts: [number, number][] = [
    [-0.95, -0.95],
    [0, -0.95],
    [0.95, -0.95],
    [-0.95, 0.95],
    [0, 0.95],
    [0.95, 0.95]
  ];
  towerPosts.forEach(([px, pz]) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.082, 2.32, 8), barkMat);
    pole.position.set(px, 1.52, pz);
    pole.castShadow = true;
    addInkEdges(pole, 30);
    waterYardGroup.add(pole);
  });

  [1.48, 2.58].forEach((beamY) => {
    [-0.95, 0.95].forEach((pz) => {
      const frontBackBeam = makeBox(2.04, 0.09, 0.09, barkMat, 0, beamY, pz);
      waterYardGroup.add(frontBackBeam);
    });
    [-0.95, 0.95].forEach((px) => {
      const sideBeam = makeBox(0.09, 0.09, 2.04, barkMat, px, beamY, 0);
      waterYardGroup.add(sideBeam);
    });
  });

  const bracePairs = [
    { x: -0.48, y: 2.03, z: 0.95, rx: 0, rz: 0.68, len: 1.32 },
    { x: 0.48, y: 2.03, z: 0.95, rx: 0, rz: -0.68, len: 1.32 },
    { x: -0.48, y: 2.03, z: -0.95, rx: 0, rz: 0.68, len: 1.32 },
    { x: 0.48, y: 2.03, z: -0.95, rx: 0, rz: -0.68, len: 1.32 },
    { x: -0.62, y: 0.95, z: 0.95, rx: 0, rz: 0.78, len: 0.85 },
    { x: 0.62, y: 0.95, z: 0.95, rx: 0, rz: -0.78, len: 0.85 },
    { x: -0.62, y: 0.95, z: -0.95, rx: 0, rz: 0.78, len: 0.85 },
    { x: 0.62, y: 0.95, z: -0.95, rx: 0, rz: -0.78, len: 0.85 },
    { x: -0.95, y: 2.03, z: 0, rx: 0.68, rz: 0, len: 1.98 },
    { x: -0.95, y: 2.03, z: 0, rx: -0.68, rz: 0, len: 1.98 },
    { x: 0.95, y: 2.03, z: 0, rx: 0.68, rz: 0, len: 1.98 },
    { x: 0.95, y: 2.03, z: 0, rx: -0.68, rz: 0, len: 1.98 }
  ];
  bracePairs.forEach((b) => {
    const strut = makeBox(0.065, b.len, 0.065, barkMat, b.x, b.y, b.z);
    strut.rotation.set(b.rx, 0, b.rz);
    waterYardGroup.add(strut);
  });

  for (let i = -0.92; i <= 0.93; i += 0.23) {
    const deckPlank = makeBox(2.08, 0.08, 0.19, woodMat, 0, 2.65, i);
    waterYardGroup.add(deckPlank);
  }

  const upperTank = buildBlackRibbedTank(0.62, 1.32);
  upperTank.position.set(0, 2.69, 0);
  waterYardGroup.add(upperTank);

  const pvcMat = wcMat({ color: 0x2e8b57 }, 'pvc');
  const brassMat = wcMat({ color: 0xd4af37 }, 'brass');
  waterYardGroup.add(makeBox(0.04, 3.55, 0.04, pvcMat, -0.78, 2.06, 0.42));
  waterYardGroup.add(makeBox(0.32, 0.04, 0.04, pvcMat, -0.64, 3.8, 0.42));

  const tapStandGroup = new THREE.Group();
  tapStandGroup.position.set(0.0, 0, 1.48);
  waterYardGroup.add(tapStandGroup);

  tapStandGroup.add(makeBox(0.34, 0.92, 0.3, stoneMat, 0, 0.46, -0.14));
  tapStandGroup.add(makeBox(0.045, 0.72, 0.045, pvcMat, 0, 0.4, 0.04));
  tapStandGroup.add(makeBox(0.04, 0.04, 0.22, brassMat, 0, 0.73, 0.15));
  tapStandGroup.add(makeBox(0.03, 0.07, 0.03, brassMat, 0, 0.69, 0.24));
  tapStandGroup.add(
    makeBox(0.11, 0.025, 0.03, wcMat({ color: 0xc82333 }, 'tap_handle'), 0, 0.78, 0.17)
  );

  tapStandGroup.add(makeBox(1.05, 0.14, 0.82, stoneMat, 0, 0.07, 0.34));
  tapStandGroup.add(
    makeBox(0.86, 0.03, 0.64, wcMat({ color: 0x4b9cd3 }, 'water_pool'), 0, 0.15, 0.34, null)
  );

  [0.98, 1.48].forEach((sz, idx) => {
    tapStandGroup.add(makeBox(0.62, 0.06, 0.34, stoneMat, idx % 2 === 0 ? -0.05 : 0.08, 0.03, sz));
  });
  [
    { x: -0.44, z: 0.78, col: 0xf4c430 },
    { x: 0.46, z: 0.84, col: 0x266dd3 }
  ].forEach((jc) => {
    tapStandGroup.add(
      makeBox(0.24, 0.36, 0.18, wcMat({ color: jc.col }, `jcan_${jc.col}`), jc.x, 0.18, jc.z)
    );
  });

  registerInteractive(waterYardGroup, waterInfo);

  // =========================================================================
  // PUBLIC WASHROOM / TOILET BLOCK (SEPARATED FAR REAR-RIGHT)
  // =========================================================================
  const toiletGroup = new THREE.Group();
  toiletGroup.position.set(9.25, 0, -6.35);
  toiletGroup.rotation.y = -0.48;
  scene.add(toiletGroup);

  toiletGroup.add(makeBox(2.35, 0.16, 1.45, stoneMat, 0, 0.08, 0));
  const toiletWallMat = wcMat({ map: makeMabatiTexture(0.45) }, 'toilet_wall');
  const toiletBody = makeBox(2.25, 2.15, 1.32, toiletWallMat, 0, 1.235, 0);
  toiletGroup.add(toiletBody);
  toiletGroup.add(makeBox(2.18, 2.12, 0.08, darkWoodMat, 0, 1.22, -0.58));
  toiletGroup.add(makeBox(0.08, 2.12, 1.24, darkWoodMat, -1.04, 1.22, 0));
  toiletGroup.add(makeBox(0.08, 2.12, 1.24, darkWoodMat, 1.04, 1.22, 0));
  toiletGroup.add(makeBox(0.08, 2.12, 1.24, darkWoodMat, 0, 1.22, 0));
  highlightMeshes.toilet?.push(toiletBody);

  toiletGroup.add(makeBox(0.1, 2.18, 0.1, postMat, 0, 1.24, 0.68));

  const doorFemale = makeHingedDoor(
    0.84,
    1.85,
    0.055,
    wcMat({ color: 0x8f3a5c }, 'door_f'),
    -0.54,
    0.16,
    0.67,
    0.0
  );
  const doorMale = makeHingedDoor(
    0.84,
    1.85,
    0.055,
    wcMat({ color: 0x2c5d8f }, 'door_m'),
    0.54,
    0.16,
    0.67,
    0.0
  );
  toiletGroup.add(doorFemale, doorMale);

  toiletGroup.add(
    makeBox(0.82, 0.3, 0.04, wcMat({ map: makeToiletSign('FEMALE', '#b5336a') }), -0.54, 2.16, 0.71)
  );
  toiletGroup.add(
    makeBox(0.82, 0.3, 0.04, wcMat({ map: makeToiletSign('MALE', '#1e6091') }), 0.54, 2.16, 0.71)
  );

  const toiletRoof = buildDetailedMabatiRoof(2.58, 1.72, 2.38, 0.08, -0.015, mabatiMat, 0x5c422c);
  sealSlopedRoofGaps(toiletGroup, {
    wallTopY: 2.31,
    roofY: 2.38,
    tiltX: 0.08,
    backZ: -0.61,
    frontZ: 0.61,
    backWidth: 2.25,
    backThick: 0.1,
    sideXs: [-1.07, 1.07],
    sideThick: 0.1,
    plankMat: darkWoodMat
  });
  toiletGroup.add(toiletRoof);
  roofGroups.push(toiletRoof);
  registerInteractive(toiletGroup, toiletInfo);

  return {
    gasShopGroup,
    dukaGroup,
    waterYardGroup,
    toiletGroup,
    gasRoof,
    dukaRoof,
    toiletRoof
  };
}
