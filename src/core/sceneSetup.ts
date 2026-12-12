import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { HERO_POS, HERO_TARGET, sceneState } from '../state/store.ts';

export interface SceneContext {
  container: HTMLElement;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  controls: OrbitControls;
}

export function createSceneContext(containerId = 'canvas-container'): SceneContext {
  const el = document.getElementById(containerId);
  if (!el) {
    throw new Error(`Missing #${containerId} element`);
  }

  THREE.ColorManagement.enabled = true;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(31, window.innerWidth / window.innerHeight, 0.1, 160);
  camera.position.copy(HERO_POS);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  el.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(HERO_TARGET);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.screenSpacePanning = true;
  controls.minPolarAngle = 0.04;
  controls.maxPolarAngle = Math.PI * 0.475;
  controls.minDistance = 2.8;
  controls.maxDistance = 38;

  function clampCameraAboveGround(): void {
    const minTargetY = 0.35;
    const maxTargetY = 7.5;
    if (controls.target.y < minTargetY) {
      const deltaY = minTargetY - controls.target.y;
      controls.target.y = minTargetY;
      camera.position.y += deltaY;
    }
    if (controls.target.y > maxTargetY) {
      controls.target.y = maxTargetY;
    }
    controls.target.x = THREE.MathUtils.clamp(controls.target.x, -12, 12);
    controls.target.z = THREE.MathUtils.clamp(controls.target.z, -12, 12);

    const minCamY = Math.max(0.85, controls.target.y + 0.42);
    if (camera.position.y < minCamY) {
      camera.position.y = minCamY;
    }
  }

  controls.addEventListener('change', clampCameraAboveGround);
  controls.update();

  renderer.domElement.addEventListener('pointerdown', () => {
    sceneState.camAnimActive = false;
  });

  return { container: el, scene, camera, renderer, controls };
}
