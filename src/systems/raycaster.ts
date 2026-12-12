import * as THREE from 'three';
import { interactiveTargets, puddles } from '../state/store.ts';
import type { InspectInfo } from '../types/scene.ts';

export function createRaycasterSystem(
  camera: THREE.PerspectiveCamera,
  rendererDom: HTMLElement,
  onSelectInspect: (info: InspectInfo) => void
): void {
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pointerDownPos = { x: 0, y: 0 };

  rendererDom.addEventListener('pointerdown', (e: PointerEvent) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
  });

  rendererDom.addEventListener('pointermove', (e: PointerEvent) => {
    const rect = rendererDom.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    puddles.forEach((pd) => {
      const hit = raycaster.intersectObject(pd.mesh, false);
      if (hit.length > 0) {
        pd.hoverBoost = Math.min(1.0, pd.hoverBoost + 0.14);
        const rippleMat = pd.ripple.material as THREE.MeshBasicMaterial;
        if (rippleMat) {
          rippleMat.opacity = 0.55;
        }
      }
    });
  });

  rendererDom.addEventListener('pointerup', (e: PointerEvent) => {
    const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    if (dist > 6) return;

    const rect = rendererDom.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    const hits = raycaster.intersectObjects(interactiveTargets, false);
    if (hits.length > 0) {
      const hit = hits[0];
      const info = hit?.object.userData.inspectInfo as InspectInfo | undefined;
      if (info) {
        onSelectInspect(info);
      }
    }
  });
}
