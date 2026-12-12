import * as THREE from 'three';
import { addInkEdges, makeBox, registerInteractive, wcMat } from '../core/geometry.ts';
import { animatedPeople } from '../state/store.ts';
import { makeKitengeTexture, makeWoodTexture } from '../textures/surfaces.ts';
import type { PersonOptions } from '../types/scene.ts';

export function buildCharacters(
  scene: THREE.Scene,
  mbogaGroup: THREE.Group,
  fantaGroup: THREE.Group,
  cokeGroup: THREE.Group,
  gasShopGroup: THREE.Group,
  dukaGroup: THREE.Group
): void {
  const darkWoodMat = wcMat({ map: makeWoodTexture('#6e4e32', '#3f2b1a') }, 'dark_wood');
  const postMat = wcMat({ color: 0x5c422c }, 'post');

  const kitengeWarmMat = wcMat(
    { map: makeKitengeTexture('#c84b28', '#f4a226', '#2b5998') },
    'kit_warm'
  );
  const kitengeCoolMat = wcMat(
    { map: makeKitengeTexture('#1b5735', '#f8c332', '#9d174d') },
    'kit_cool'
  );
  const kitengeBlueMat = wcMat(
    { map: makeKitengeTexture('#26539c', '#f4c430', '#e63946') },
    'kit_blue'
  );

  function createPerson(opts: PersonOptions): THREE.Group {
    const pg = new THREE.Group();
    const skinMat = wcMat({ color: opts.skin || 0x5c3824 }, `skin_${opts.skin || 'def'}`);
    const shirtMat = opts.kitengeTop
      ? opts.kitengeTop
      : wcMat({ color: opts.shirt ?? 0x2b6cb0 }, `shirt_${opts.shirt ?? 0x2b6cb0}`);
    const trouserMat = wcMat(
      { color: opts.trouser ?? 0x3b2c20 },
      `trouser_${opts.trouser ?? 0x3b2c20}`
    );
    const hairMat = wcMat({ color: 0x1e1916 }, 'hair');

    const breathGroup = new THREE.Group();
    pg.add(breathGroup);

    const headGroup = new THREE.Group();
    let rightArmPivot: THREE.Object3D | null = null;

    if (opts.seated) {
      const stoolH = opts.stoolHeight || 0.42;
      const stoolTopY = stoolH;
      const stool = makeBox(0.34, stoolH, 0.28, darkWoodMat, 0, stoolH * 0.5, -0.03);
      pg.add(stool);

      const pelvisY = stoolTopY + 0.03;
      const pelvis = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 10), trouserMat);
      pelvis.scale.set(1.06, 0.62, 0.94);
      pelvis.position.set(0, pelvisY, -0.02);
      breathGroup.add(pelvis);

      const kneeZ = 0.18;
      const kneeY = pelvisY - 0.02;
      const shinLen = Math.max(0.16, kneeY - 0.03);
      [-0.072, 0.072].forEach((lx) => {
        const thigh = makeBox(0.078, 0.072, 0.21, trouserMat, lx, kneeY, 0.08);
        const shin = makeBox(0.07, shinLen, 0.07, trouserMat, lx, 0.03 + shinLen * 0.5, kneeZ);
        const footRestY = opts.stoolHeight ? 0.16 : 0.0225;
        const shoe = makeBox(
          0.078,
          0.045,
          0.13,
          wcMat({ color: 0x2c241e }, 'sandal'),
          lx,
          footRestY,
          kneeZ + 0.03
        );
        breathGroup.add(thigh, shin, shoe);
      });

      if (opts.stoolHeight) {
        pg.add(makeBox(0.32, 0.03, 0.04, postMat, 0, 0.14, kneeZ + 0.02));
      }

      if (!opts.noLeso) {
        const lesoMat = opts.lesoMat || kitengeWarmMat;
        const lapCover = new THREE.Mesh(
          new THREE.CylinderGeometry(0.155, 0.175, 0.11, 16),
          lesoMat
        );
        lapCover.scale.set(1.06, 1.0, 1.48);
        lapCover.position.set(0, pelvisY + 0.025, 0.07);
        lapCover.castShadow = true;
        addInkEdges(lapCover, 36);

        const skirtDropH = pelvisY - 0.05;
        const skirtDrape = new THREE.Mesh(
          new THREE.CylinderGeometry(0.162, 0.195, skirtDropH, 16, 1, false),
          lesoMat
        );
        skirtDrape.scale.set(1.06, 1.0, 1.32);
        skirtDrape.position.set(0, 0.06 + skirtDropH * 0.5, 0.09);
        skirtDrape.castShadow = true;
        addInkEdges(skirtDrape, 36);

        const lesoSash = new THREE.Mesh(new THREE.TorusGeometry(0.142, 0.024, 8, 16), lesoMat);
        lesoSash.rotation.x = Math.PI / 2;
        lesoSash.scale.set(1.06, 1.12, 1.0);
        lesoSash.position.set(0, pelvisY + 0.08, -0.01);
        breathGroup.add(lapCover, skirtDrape, lesoSash);
      }

      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.118, 0.44, 12), shirtMat);
      torso.scale.set(1.15, 1.0, 0.78);
      torso.position.set(0, pelvisY + 0.28, -0.02);
      torso.castShadow = true;
      addInkEdges(torso, 35);
      breathGroup.add(torso);

      [-0.17, 0.17].forEach((ax) => {
        const armGroup = new THREE.Group();
        armGroup.position.set(ax, pelvisY + 0.43, 0.02);
        const upperArm = makeBox(0.068, 0.23, 0.068, skinMat, 0, -0.07, 0.02);
        upperArm.rotation.x = -0.45;
        const foreArm = makeBox(0.058, 0.21, 0.058, skinMat, -ax * 0.1, -0.21, 0.15);
        foreArm.rotation.x = -1.05;
        armGroup.add(upperArm, foreArm);
        breathGroup.add(armGroup);
        if (ax > 0) rightArmPivot = armGroup;
      });

      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 0.08, 10), skinMat);
      neck.position.set(0, pelvisY + 0.52, -0.01);
      breathGroup.add(neck);

      headGroup.position.set(0, pelvisY + 0.63, 0.01);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.098, 14, 12), skinMat);
      head.scale.set(0.92, 1.08, 0.98);
      head.castShadow = true;
      addInkEdges(head, 35);
      headGroup.add(head);

      if (opts.headWrap) {
        const headWrap = new THREE.Mesh(
          new THREE.SphereGeometry(0.105, 12, 10),
          opts.headWrapMat || kitengeWarmMat
        );
        headWrap.scale.set(1.04, 0.86, 1.08);
        headWrap.position.set(0, 0.04, -0.015);
        headGroup.add(headWrap);
      } else {
        const hair = new THREE.Mesh(new THREE.SphereGeometry(0.102, 12, 10), hairMat);
        hair.position.set(0, 0.03, -0.015);
        headGroup.add(hair);
      }
      breathGroup.add(headGroup);
    } else {
      const pelvis = makeBox(0.26, 0.12, 0.16, trouserMat, 0, 0.84, 0);
      breathGroup.add(pelvis);

      [-0.075, 0.075].forEach((lx) => {
        const leg = makeBox(0.088, 0.78, 0.095, trouserMat, lx, 0.42, 0);
        const shoe = makeBox(
          0.09,
          0.055,
          0.16,
          wcMat({ color: 0x241f1c }, 'shoe_p'),
          lx,
          0.03,
          0.03
        );
        breathGroup.add(leg, shoe);
      });

      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.12, 0.48, 12), shirtMat);
      torso.scale.set(1.18, 1.0, 0.76);
      torso.position.set(0, 1.12, 0);
      torso.castShadow = true;
      addInkEdges(torso, 35);
      breathGroup.add(torso);

      const leftUpper = makeBox(0.068, 0.26, 0.068, skinMat, -0.19, 1.2, 0);
      const leftFore = makeBox(0.058, 0.24, 0.058, skinMat, -0.19, 0.98, 0.03);
      leftFore.rotation.x = -0.18;
      breathGroup.add(leftUpper, leftFore);

      if (opts.reaching) {
        const armGroup = new THREE.Group();
        armGroup.position.set(0.19, 1.28, 0.0);
        const rightUpper = makeBox(0.068, 0.24, 0.068, skinMat, 0, -0.07, 0.07);
        rightUpper.rotation.x = -0.58;
        const rightFore = makeBox(0.058, 0.21, 0.058, skinMat, -0.02, -0.15, 0.21);
        rightFore.rotation.x = -0.95;
        armGroup.add(rightUpper, rightFore);
        breathGroup.add(armGroup);
        rightArmPivot = armGroup;
      } else {
        const rightUpper = makeBox(0.068, 0.26, 0.068, skinMat, 0.19, 1.2, 0);
        const rightFore = makeBox(0.058, 0.24, 0.058, skinMat, 0.19, 0.98, 0.03);
        breathGroup.add(rightUpper, rightFore);
      }

      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 0.08, 10), skinMat);
      neck.position.set(0, 1.39, 0);
      breathGroup.add(neck);

      headGroup.position.set(0, 1.51, 0);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.098, 14, 12), skinMat);
      head.scale.set(0.92, 1.08, 0.98);
      head.castShadow = true;
      addInkEdges(head, 35);
      headGroup.add(head);

      if (opts.helmet) {
        const helmet = new THREE.Mesh(
          new THREE.SphereGeometry(0.115, 14, 12),
          wcMat({ color: 0xc81d25 }, 'helmet')
        );
        helmet.position.set(0, 0.02, -0.01);
        addInkEdges(helmet, 32);
        const visor = makeBox(
          0.17,
          0.055,
          0.06,
          wcMat({ color: 0x1e242b }, 'visor'),
          0,
          0.01,
          0.095
        );
        headGroup.add(helmet, visor);
      } else {
        const hair = new THREE.Mesh(new THREE.SphereGeometry(0.102, 12, 10), hairMat);
        hair.position.set(0, 0.03, -0.015);
        headGroup.add(hair);
      }
      breathGroup.add(headGroup);
    }

    animatedPeople.push({
      group: pg,
      breathGroup,
      headGroup,
      rightArmPivot,
      conversing: Boolean(opts.conversing),
      phase: Math.random() * Math.PI * 2
    });

    return pg;
  }

  const vendorMama = createPerson({
    seated: true,
    shirt: 0x2b6cb0,
    trouser: 0x3b2c20,
    headWrap: true,
    headWrapMat: kitengeWarmMat,
    lesoMat: kitengeWarmMat,
    noLeso: false
  });
  vendorMama.position.set(2.38, 0, 0.92);
  vendorMama.rotation.y = 0.25;
  mbogaGroup.add(vendorMama);
  registerInteractive(vendorMama, {
    id: 'vendor_mama',
    badge: 'STREET LIFE • VENDOR',
    title: 'Mama Mboga (Stall Owner)',
    body: "Sits on her stool beside the tiers in a kitenge leso, with extra hands when things get busy. She knows every regular's usual order and prices bundles faster than most people can count coins."
  });

  const customerFanta = createPerson({
    seated: false,
    shirt: 0xf4c430,
    trouser: 0x264653,
    reaching: true,
    conversing: true
  });
  customerFanta.position.set(-0.65, 0, 2.48);
  customerFanta.rotation.y = Math.PI;
  scene.add(customerFanta);
  registerInteractive(customerFanta, {
    id: 'customer',
    badge: 'STREET LIFE • CUSTOMER',
    title: 'Customer at the Fanta Kiosk',
    body: 'Stops by on the way home with the same bottle order and a folded note ready.',
    funFactLabel: 'Gossip:',
    funFact: 'Claims he is only stopping for two minutes, then stays for twenty.'
  });

  const dukaKeeper = createPerson({
    seated: true,
    stoolHeight: 0.72,
    kitengeTop: kitengeCoolMat,
    trouser: 0x231d19,
    noLeso: true,
    headWrap: false
  });
  dukaKeeper.position.set(-0.39, 0.0, 0.44);
  dukaGroup.add(dukaKeeper);
  registerInteractive(dukaKeeper, {
    id: 'duka_keeper',
    badge: 'SHOP 05 • SHOPKEEPER',
    title: 'Mzee Kamau, Baraka Duka Keeper',
    body: 'Sits on his wooden stool behind the grille from morning until late, weighing out staples and jotting credit notes in a small exercise book. That little book keeps track of more neighbourhood history than any sign on the wall.'
  });

  const gasKeeper = createPerson({
    seated: true,
    stoolHeight: 0.72,
    shirt: 0x1d4ed8,
    trouser: 0x23201e,
    noLeso: true,
    headWrap: false
  });
  gasKeeper.position.set(-0.38, 0.0, 0.46);
  gasShopGroup.add(gasKeeper);
  registerInteractive(gasKeeper, {
    id: 'gas_keeper',
    badge: 'SHOP 04 • DEPOT ATTENDANT',
    title: 'Juma, Gas Depot Attendant',
    body: 'Works by the ledger table near the cylinders, checking valve seals before anyone rides off. One quick lift of a tank usually tells him how much gas is left, and he keeps a soapy sponge close to test connections.'
  });

  const fantaVendor = createPerson({
    seated: true,
    stoolHeight: 0.74,
    kitengeTop: kitengeWarmMat,
    trouser: 0x3b2c20,
    headWrap: true,
    headWrapMat: kitengeBlueMat,
    lesoMat: kitengeBlueMat,
    noLeso: false,
    conversing: true
  });
  fantaVendor.position.set(0.0, 0.0, 0.46);
  fantaGroup.add(fantaVendor);
  registerInteractive(fantaVendor, {
    id: 'fanta_vendor',
    badge: 'SHOP 02 • KIOSK VENDOR',
    title: 'Mama Moraa, Fanta Kiosk Vendor',
    body: 'Stays by the serving window shifting crates so the coldest bottles sit up front. Her bottle opener is tied to a string so it stops disappearing every month.'
  });

  const cokeVendor = createPerson({
    seated: true,
    stoolHeight: 0.74,
    shirt: 0xf8fafc,
    trouser: 0x1e293b,
    noLeso: true,
    headWrap: false
  });
  cokeVendor.position.set(0.12, 0.0, 0.56);
  cokeGroup.add(cokeVendor);
  registerInteractive(cokeVendor, {
    id: 'coke_vendor',
    badge: 'SHOP 03 • KIOSK VENDOR',
    title: 'Brian, Jumbo Kiosk Vendor',
    body: 'Keeps watch from the raised window with afternoon radio playing softly inside and a clear view of the yard.',
    funFactLabel: 'Known fact:',
    funFact:
      'Bottle caps from the counter go into a tin under his stool for local kids to play with.'
  });

  const mayaiCustomer = createPerson({
    seated: false,
    shirt: 0x1d4ed8,
    trouser: 0x23201e,
    helmet: true,
    reaching: true
  });
  mayaiCustomer.position.set(2.55, 0, 4.15);
  mayaiCustomer.rotation.y = 2.15;
  scene.add(mayaiCustomer);
  registerInteractive(mayaiCustomer, {
    id: 'mayai_customer',
    badge: 'STREET LIFE • RIDER',
    title: 'Boda Rider at the Mayai Cart',
    body: 'Stops for a fast boiled egg and kachumbari between fares without taking his helmet off. Flipping the visor up saves time when you are trying to catch the next ride.'
  });
}
