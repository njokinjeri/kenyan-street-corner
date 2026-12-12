import * as THREE from 'three';
import { addInkEdges, makeBox, wcMat } from '../core/geometry.ts';

export interface EnvironmentResult {
  foliageGroup: THREE.Group;
}

export interface RoofMastAnchors {
  mbogaRoof: THREE.Group;
  fantaRoof: THREE.Group;
  cokeRoof: THREE.Group;
  gasRoof: THREE.Group;
  dukaRoof: THREE.Group;
}

export function buildEnvironment(
  scene: THREE.Scene,
  roofAnchors: RoofMastAnchors
): EnvironmentResult {
  const barkMat = wcMat({ color: 0x624933 }, 'bark');
  const steelMat = wcMat({ color: 0x4a4e52 }, 'steel');

  // =========================================================================
  // GREEN KENYAN MANGO/FIG TREE & SHRUBS
  // =========================================================================
  const mangoTreeGroup = new THREE.Group();
  mangoTreeGroup.position.set(-8.25, 0, -2.55);
  scene.add(mangoTreeGroup);

  const lowerTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.48, 1.65, 10), barkMat);
  lowerTrunk.position.set(0, 0.82, 0);
  lowerTrunk.rotation.z = 0.06;
  lowerTrunk.castShadow = true;
  addInkEdges(lowerTrunk, 32);

  const upperTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.28, 1.45, 10), barkMat);
  upperTrunk.position.set(-0.08, 2.25, 0.05);
  upperTrunk.rotation.z = -0.09;
  upperTrunk.castShadow = true;
  addInkEdges(upperTrunk, 32);
  mangoTreeGroup.add(lowerTrunk, upperTrunk);

  [
    { x: -0.58, y: 2.95, z: 0.22, rz: 0.48, rx: 0.18 },
    { x: 0.52, y: 3.05, z: -0.18, rz: -0.44, rx: -0.14 },
    { x: 0.08, y: 3.22, z: 0.48, rz: -0.12, rx: 0.42 },
    { x: -0.22, y: 3.15, z: -0.46, rz: 0.22, rx: -0.38 }
  ].forEach((br) => {
    const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.15, 1.55, 8), barkMat);
    limb.position.set(br.x, br.y, br.z);
    limb.rotation.set(br.rx, 0, br.rz);
    limb.castShadow = true;
    addInkEdges(limb, 32);
    mangoTreeGroup.add(limb);
  });

  const foliageGroup = new THREE.Group();
  foliageGroup.position.set(0, 3.85, 0);
  mangoTreeGroup.add(foliageGroup);

  const greenTreeClusters = [
    { x: 0.0, y: 0.65, z: 0.0, r: 1.55, col: 0x3b7a34 },
    { x: -1.25, y: 0.05, z: 0.48, r: 1.18, col: 0x2d6428 },
    { x: 1.24, y: 0.15, z: -0.38, r: 1.22, col: 0x569e3e },
    { x: 0.28, y: 0.0, z: 1.15, r: 1.12, col: 0x6db344 },
    { x: -0.38, y: 0.12, z: -1.12, r: 1.16, col: 0x234f20 },
    { x: 0.15, y: 1.38, z: 0.12, r: 1.05, col: 0x84c452 },
    { x: -0.82, y: 0.85, z: -0.55, r: 0.92, col: 0x468838 }
  ];
  greenTreeClusters.forEach((fc, idx) => {
    const geo = new THREE.IcosahedronGeometry(fc.r, 1);
    const pos = geo.attributes.position;
    if (pos) {
      for (let v = 0; v < pos.count; v++) {
        const vx = pos.getX(v);
        const vy = pos.getY(v);
        const vz = pos.getZ(v);
        const n = 1 + 0.14 * Math.sin(vx * 3.1 + idx) * Math.cos(vz * 2.9 - idx);
        pos.setXYZ(v, vx * n * 1.14, vy * n * 0.84, vz * n * 1.08);
      }
    }
    geo.computeVertexNormals();
    const puff = new THREE.Mesh(geo, wcMat({ color: fc.col }, `tree_g_${fc.col}`));
    puff.position.set(fc.x, fc.y, fc.z);
    puff.castShadow = true;
    puff.receiveShadow = true;
    addInkEdges(puff, 32);
    foliageGroup.add(puff);
  });

  function createMoundedShrub(x: number, z: number, scale = 1.0): void {
    const sg = new THREE.Group();
    sg.position.set(x, 0, z);
    sg.scale.setScalar(scale);

    const lobes = [
      { x: 0.0, y: 0.34, z: 0.0, r: 0.46, col: 0x3b7a34 },
      { x: -0.32, y: 0.24, z: 0.16, r: 0.34, col: 0x2b5e28 },
      { x: 0.3, y: 0.26, z: -0.14, r: 0.36, col: 0x52963b },
      { x: 0.08, y: 0.48, z: 0.12, r: 0.32, col: 0x6db344 },
      { x: -0.14, y: 0.28, z: -0.26, r: 0.3, col: 0x3b7a34 }
    ];
    lobes.forEach((lb, idx) => {
      const geo = new THREE.IcosahedronGeometry(lb.r, 1);
      const pos = geo.attributes.position;
      if (pos) {
        for (let v = 0; v < pos.count; v++) {
          const vx = pos.getX(v);
          const vy = pos.getY(v);
          const vz = pos.getZ(v);
          const n = 1 + 0.12 * Math.cos(vx * 4.2 + idx);
          pos.setXYZ(v, vx * n * 1.15, vy * n * 0.85, vz * n * 1.1);
        }
      }
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, wcMat({ color: lb.col }, `shrub_${lb.col}`));
      mesh.position.set(lb.x, lb.y, lb.z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      addInkEdges(mesh, 32);
      sg.add(mesh);
    });
    scene.add(sg);
  }

  createMoundedShrub(-7.35, 1.55, 1.08);
  createMoundedShrub(-7.25, -5.65, 0.88);
  createMoundedShrub(3.25, -5.85, 0.96);
  createMoundedShrub(7.85, -0.35, 1.02);

  const grassBladeMat = wcMat({ color: 0x4b8b3b }, 'grass_blade');
  const tuftPositions: [number, number][] = [
    [-6.4, 3.8],
    [-3.8, 4.9],
    [1.2, 5.6],
    [6.6, 5.4],
    [7.4, 1.2],
    [4.8, -4.6],
    [-1.8, -5.8],
    [-7.2, -0.8]
  ];
  tuftPositions.forEach(([tx, tz]) => {
    for (let b = 0; b < 5; b++) {
      const blade = new THREE.Mesh(
        new THREE.ConeGeometry(0.032, 0.24 + (b % 3) * 0.08, 4),
        grassBladeMat
      );
      const ang = (b / 5) * Math.PI * 2;
      blade.position.set(tx + Math.cos(ang) * 0.1, 0.12, tz + Math.sin(ang) * 0.1);
      blade.rotation.z = Math.cos(ang) * 0.24;
      blade.rotation.x = Math.sin(ang) * 0.24;
      scene.add(blade);
    }
  });

  // =========================================================================
  // UTILITY POLES, CROSS-ARMS, CERAMIC INSULATORS & CATENARY WIRES
  // =========================================================================
  const poleMat = wcMat({ color: 0x4f3a27 }, 'elec_pole');
  const insulatorMat = wcMat({ color: 0xe6e1d6 }, 'ceramic_insulator');
  const utilityBoxMat = wcMat({ color: 0x878d94 }, 'utility_box');

  const pole1 = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 6.2, 10), poleMat);
  pole1.position.set(-7.65, 3.1, -5.15);
  pole1.castShadow = true;
  addInkEdges(pole1, 30);

  const pole2 = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 6.2, 10), poleMat);
  pole2.position.set(4.35, 3.1, -5.55);
  pole2.castShadow = true;
  addInkEdges(pole2, 30);
  scene.add(pole1, pole2);

  function attachPoleHardware(
    px: number,
    pz: number,
    yawAngle: number,
    includeJunctionBox = false
  ): void {
    const hwGroup = new THREE.Group();
    hwGroup.position.set(px, 0, pz);
    hwGroup.rotation.y = yawAngle;

    [5.95, 5.45].forEach((armY) => {
      hwGroup.add(makeBox(1.52, 0.095, 0.095, poleMat, 0, armY, 0));

      [-0.32, 0.32].forEach((bx) => {
        const brace = makeBox(0.045, 0.44, 0.035, steelMat, bx * 0.72, armY - 0.17, 0.055);
        brace.rotation.z = bx < 0 ? 0.78 : -0.78;
        hwGroup.add(brace);
      });

      [-0.64, 0.64].forEach((ix) => {
        const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.09, 8), steelMat);
        pin.position.set(ix, armY + 0.08, 0);
        const insulator = new THREE.Mesh(
          new THREE.CylinderGeometry(0.034, 0.044, 0.085, 10),
          insulatorMat
        );
        insulator.position.set(ix, armY + 0.13, 0);
        addInkEdges(insulator, 28);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.034, 10, 8), insulatorMat);
        cap.scale.set(1, 0.65, 1);
        cap.position.set(ix, armY + 0.172, 0);
        hwGroup.add(pin, insulator, cap);
      });
    });

    if (includeJunctionBox) {
      const boxGroup = new THREE.Group();
      boxGroup.position.set(0.24, 4.65, 0.06);
      const mainBox = makeBox(0.36, 0.52, 0.28, utilityBoxMat, 0, 0, 0);
      const topLid = makeBox(0.39, 0.045, 0.31, steelMat, 0, 0.27, 0);
      const latch = makeBox(0.05, 0.12, 0.03, steelMat, 0.12, -0.02, 0.15);
      const bracketTop = makeBox(0.26, 0.045, 0.05, steelMat, -0.14, 0.18, -0.04);
      const bracketBot = makeBox(0.26, 0.045, 0.05, steelMat, -0.14, -0.18, -0.04);
      boxGroup.add(mainBox, topLid, latch, bracketTop, bracketBot);
      hwGroup.add(boxGroup);
    }

    scene.add(hwGroup);
  }

  const spanYaw = -Math.atan2(
    pole2.position.z - pole1.position.z,
    pole2.position.x - pole1.position.x
  );
  attachPoleHardware(-7.65, -5.15, spanYaw, true);
  attachPoleHardware(4.35, -5.55, spanYaw, false);

  function getInsulatorWorldPos(
    px: number,
    pz: number,
    yaw: number,
    localX: number,
    localY: number
  ): THREE.Vector3 {
    return new THREE.Vector3(px + Math.cos(yaw) * localX, localY, pz - Math.sin(yaw) * localX);
  }

  function addRoofMastStandoff(
    parentGroup: THREE.Group,
    lx: number,
    ly: number,
    lz: number,
    mastH = 0.44
  ): THREE.Vector3 {
    const mastGroup = new THREE.Group();
    mastGroup.position.set(lx, ly, lz);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, mastH, 8), steelMat);
    post.position.y = mastH * 0.5;
    addInkEdges(post, 28);
    const insulator = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.038, 0.08, 10),
      insulatorMat
    );
    insulator.position.y = mastH + 0.03;
    addInkEdges(insulator, 28);
    mastGroup.add(post, insulator);
    parentGroup.add(mastGroup);
    mastGroup.updateWorldMatrix(true, false);
    return new THREE.Vector3(0, mastH + 0.04, 0).applyMatrix4(mastGroup.matrixWorld);
  }

  const mbogaMastPt = addRoofMastStandoff(roofAnchors.mbogaRoof, -0.85, 0.08, -0.55, 0.46);
  const fantaMastPt = addRoofMastStandoff(roofAnchors.fantaRoof, -0.22, 0.08, -0.62, 0.46);
  const cokeMastPt = addRoofMastStandoff(roofAnchors.cokeRoof, -0.35, 0.08, -0.68, 0.46);
  const gasMastPt = addRoofMastStandoff(roofAnchors.gasRoof, 0.72, 0.08, 0.42, 0.42);
  const dukaMastPt = addRoofMastStandoff(roofAnchors.dukaRoof, -0.68, 0.08, 0.48, 0.42);

  const wireMat = new THREE.LineBasicMaterial({
    color: 0x26201c,
    transparent: true,
    opacity: 0.78
  });
  function addCatenaryWire(p1: THREE.Vector3, p2: THREE.Vector3, sag = 0.45): void {
    const mid = p1.clone().add(p2).multiplyScalar(0.5);
    mid.y -= sag;
    const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
    const pts = curve.getPoints(22);
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    scene.add(new THREE.Line(geo, wireMat));
  }

  const p1TopL = getInsulatorWorldPos(-7.65, -5.15, spanYaw, -0.64, 6.08);
  const p1TopR = getInsulatorWorldPos(-7.65, -5.15, spanYaw, 0.64, 6.08);
  const p1BotL = getInsulatorWorldPos(-7.65, -5.15, spanYaw, -0.64, 5.58);
  const p1BotR = getInsulatorWorldPos(-7.65, -5.15, spanYaw, 0.64, 5.58);

  const p2TopL = getInsulatorWorldPos(4.35, -5.55, spanYaw, -0.64, 6.08);
  const p2TopR = getInsulatorWorldPos(4.35, -5.55, spanYaw, 0.64, 6.08);
  const p2BotL = getInsulatorWorldPos(4.35, -5.55, spanYaw, -0.64, 5.58);
  const p2BotR = getInsulatorWorldPos(4.35, -5.55, spanYaw, 0.64, 5.58);

  addCatenaryWire(p1TopL, p2TopL, 0.56);
  addCatenaryWire(p1TopR, p2TopR, 0.62);
  addCatenaryWire(p1BotL, p2BotL, 0.68);
  addCatenaryWire(p1BotR, p2BotR, 0.74);

  addCatenaryWire(p1BotR, mbogaMastPt, 0.55);
  addCatenaryWire(p1BotL, gasMastPt, 0.34);
  addCatenaryWire(p2BotL, fantaMastPt, 0.62);
  addCatenaryWire(p2BotR, cokeMastPt, 0.52);
  addCatenaryWire(p2BotL, dukaMastPt, 0.36);

  return { foliageGroup };
}
