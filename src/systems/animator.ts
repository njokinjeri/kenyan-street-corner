import * as THREE from 'three';
import type { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  animatedPeople,
  chickens,
  desiredCamPos,
  desiredTarget,
  fieldNoteEls,
  labelElements,
  outlineEntries,
  puddles,
  roofGroups,
  sceneState,
  smokeWisps
} from '../state/store.ts';
import type { ProjectedPinItem } from '../types/scene.ts';

export interface AnimatedWorldHandles {
  bananaGroup: THREE.Group;
  umbrellaPivot: THREE.Group;
  dogHeadGroup: THREE.Group;
  dogTail: THREE.Mesh;
  catBody: THREE.Mesh;
  catTailTipPivot: THREE.Group;
  foliageGroup: THREE.Group;
}

export function startAnimationLoop(
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  renderer: THREE.WebGLRenderer,
  controls: OrbitControls,
  handles: AnimatedWorldHandles
): void {
  const startTime = performance.now();

  function updateProjectedPins(list: ProjectedPinItem[], isVisible: boolean): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      if (!item) continue;
      if (!isVisible) {
        item.el.classList.add('hidden');
        continue;
      }
      const p = item.pos.clone().project(camera);
      if (p.z > 1) {
        item.el.classList.add('hidden');
        continue;
      }
      const sx = (p.x * 0.5 + 0.5) * w;
      const sy = (-p.y * 0.5 + 0.5) * h;
      if (sx < -60 || sx > w + 60 || sy < -60 || sy > h + 60) {
        item.el.classList.add('hidden');
        continue;
      }
      item.el.classList.remove('hidden');
      item.el.style.left = `${sx.toFixed(1)}px`;
      item.el.style.top = `${sy.toFixed(1)}px`;
    }
  }

  function animate(): void {
    requestAnimationFrame(animate);
    const t = (performance.now() - startTime) * 0.001;

    if (sceneState.camAnimActive) {
      camera.position.lerp(desiredCamPos, 0.08);
      controls.target.lerp(desiredTarget, 0.08);
      if (
        camera.position.distanceTo(desiredCamPos) < 0.03 &&
        controls.target.distanceTo(desiredTarget) < 0.03
      ) {
        sceneState.camAnimActive = false;
      }
    }
    controls.update();

    const roofDiff = sceneState.targetRoofLift - sceneState.currentRoofLift;
    if (Math.abs(roofDiff) < 0.0005) {
      sceneState.currentRoofLift = sceneState.targetRoofLift;
    } else {
      sceneState.currentRoofLift += roofDiff * 0.14;
    }

    roofGroups.forEach((rg) => {
      const baseY = typeof rg.userData.baseY === 'number' ? rg.userData.baseY : rg.position.y;
      rg.position.y = baseY + sceneState.currentRoofLift;
      rg.visible = !sceneState.hideRoofs;
    });

    const outlineActive = sceneState.showInkOutlines && sceneState.inkWeight > 0.01;
    const jitterAmp = 0.011 * sceneState.inkWeight;
    const lineOp = Math.min(0.88, 0.72 * sceneState.inkWeight);
    for (let i = 0; i < outlineEntries.length; i++) {
      const entry = outlineEntries[i];
      if (!entry) continue;
      entry.pass1.visible = outlineActive;
      entry.pass2.visible = outlineActive;
      if (!outlineActive) continue;

      const mat1 = entry.pass1.material as THREE.LineBasicMaterial;
      const mat2 = entry.pass2.material as THREE.LineBasicMaterial;
      mat1.opacity = lineOp;
      mat2.opacity = lineOp * 0.78;

      const pos1 = entry.pass1.geometry.attributes.position;
      const pos2 = entry.pass2.geometry.attributes.position;
      if (!pos1 || !pos2) continue;

      const arr1 = pos1.array as Float32Array;
      const arr2 = pos2.array as Float32Array;
      const base = entry.baseVerts;
      const rdir = entry.randDirs;

      for (let k = 0; k < base.length; k += 3) {
        const b0 = base[k] ?? 0;
        const b1 = base[k + 1] ?? 0;
        const b2 = base[k + 2] ?? 0;
        const r0 = rdir[k] ?? 0;
        const r1 = rdir[k + 1] ?? 0;
        const r2 = rdir[k + 2] ?? 0;

        arr1[k] = b0 + r0 * jitterAmp;
        arr1[k + 1] = b1 + r1 * jitterAmp;
        arr1[k + 2] = b2 + r2 * jitterAmp;

        arr2[k] = b0 - r0 * jitterAmp * 1.25;
        arr2[k + 1] = b1 - r1 * jitterAmp * 1.25;
        arr2[k + 2] = b2 - r2 * jitterAmp * 1.25;
      }
      pos1.needsUpdate = true;
      pos2.needsUpdate = true;
    }

    handles.bananaGroup.rotation.z = Math.sin(t * 1.9) * 0.045;
    handles.bananaGroup.rotation.x = Math.cos(t * 1.5) * 0.03;

    handles.umbrellaPivot.rotation.z = Math.sin(t * 1.35) * 0.032;
    handles.umbrellaPivot.rotation.x = Math.cos(t * 1.1) * 0.024;

    handles.foliageGroup.rotation.z = Math.sin(t * 0.85) * 0.015;
    handles.foliageGroup.rotation.x = Math.cos(t * 0.7) * 0.012;

    handles.dogHeadGroup.rotation.y = Math.sin(t * 1.15) * 0.22;
    handles.dogHeadGroup.rotation.z = Math.cos(t * 0.9) * 0.06;
    handles.dogTail.rotation.z = Math.sin(t * 6.5) * 0.35;

    handles.catBody.scale.y = 0.68 + Math.sin(t * 2.4) * 0.022;
    handles.catTailTipPivot.rotation.y = Math.sin(t * 1.7) * 0.24;

    for (let i = 0; i < animatedPeople.length; i++) {
      const p = animatedPeople[i];
      if (!p) continue;
      p.breathGroup.position.y = Math.sin(t * 1.8 + p.phase) * 0.012;
      p.headGroup.rotation.y = Math.sin(t * 0.95 + p.phase) * (p.conversing ? 0.24 : 0.12);
      if (p.rightArmPivot) {
        p.rightArmPivot.rotation.x = Math.sin(t * 1.4 + p.phase) * 0.08;
      }
    }

    for (let i = 0; i < chickens.length; i++) {
      const ch = chickens[i];
      if (!ch) continue;
      const walkCycle = t * ch.speed + ch.phase;
      const radius = 0.34;
      const nx = ch.homeX + Math.cos(walkCycle * 0.55) * radius;
      const nz = ch.homeZ + Math.sin(walkCycle * 0.42) * radius * 0.8;
      const dx = nx - ch.prevX;
      const dz = nz - ch.prevZ;
      if (dx * dx + dz * dz > 0.000001) {
        ch.group.rotation.y = Math.atan2(dx, dz);
      }
      ch.group.position.x = nx;
      ch.group.position.z = nz;
      ch.prevX = nx;
      ch.prevZ = nz;

      ch.pivot.position.y = 0.14 + Math.abs(Math.sin(walkCycle * 2.2)) * 0.018;
      ch.pivot.rotation.z = Math.sin(walkCycle * 2.2) * 0.07;
      ch.pivot.rotation.x = Math.sin(walkCycle * 4.4) * 0.06;
    }

    for (let i = 0; i < smokeWisps.length; i++) {
      const w = smokeWisps[i];
      if (!w) continue;
      const prog = (w.phase + t * 0.18) % 1;
      w.mesh.position.y = 0.42 + prog * 1.25;
      w.mesh.position.x = w.driftX * prog * 3 + Math.sin(t * 2 + w.phase * 6) * 0.04 * prog;
      w.mesh.position.z = w.driftZ * prog * 3 + Math.cos(t * 1.7 + w.phase * 5) * 0.04 * prog;
      const s = 0.6 + prog * 1.8;
      w.mesh.scale.setScalar(s);
      const mat = w.mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - prog) * 0.32;
    }

    for (let i = 0; i < puddles.length; i++) {
      const pd = puddles[i];
      if (!pd) continue;
      pd.hoverBoost = Math.max(0, pd.hoverBoost - 0.025);
      const pulse = 1 + Math.sin(t * 2.2 + i) * 0.025 + pd.hoverBoost * 0.08;
      pd.mesh.scale.set(pd.baseRx * pulse, pd.baseRz * pulse, 1);

      const rProg = (t * 0.55 + i * 0.33) % 1;
      const rScale = 0.55 + rProg * 0.75;
      pd.ripple.scale.set(pd.baseRx * rScale, pd.baseRz * rScale, 1);
      const rMat = pd.ripple.material as THREE.MeshBasicMaterial;
      const baseOp = pd.hoverBoost > 0.05 ? 0.45 : 0.16;
      rMat.opacity = (1 - rProg) * baseOp;
    }

    updateProjectedPins(labelElements, sceneState.highlightStores);
    updateProjectedPins(fieldNoteEls, sceneState.showFieldNotes);

    const compassNeedle = document.getElementById(
      'compass-needle'
    ) as unknown as SVGSVGElement | null;
    if (compassNeedle) {
      const az = Math.atan2(
        camera.position.x - controls.target.x,
        camera.position.z - controls.target.z
      );
      const deg = -(az * 180) / Math.PI;
      compassNeedle.style.transform = `rotate(${deg.toFixed(1)}deg)`;
    }

    renderer.render(scene, camera);
  }

  animate();
}
