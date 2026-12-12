import * as THREE from 'three';
import type { TimeOfDay } from '../types/scene.ts';

export interface TimeOfDayPreset {
  sunColor: number;
  sunIntensity: number;
  sunPosition: [number, number, number];
  hemiSky: number;
  hemiGround: number;
  hemiIntensity: number;
  rimColor: number;
  rimIntensity: number;
  rampStops: [string, string, string, string];
  bodyClass: string | null;
}

export const TIME_OF_DAY_PRESETS: Record<TimeOfDay, TimeOfDayPreset> = {
  morning: {
    sunColor: 0xfff0d4,
    sunIntensity: 1.15,
    sunPosition: [14, 23, 13],
    hemiSky: 0xfff9eb,
    hemiGround: 0xd6c2b0,
    hemiIntensity: 1.05,
    rimColor: 0xdce8f7,
    rimIntensity: 0.35,
    rampStops: ['#c7b6ba', '#e3d8cf', '#f7f2ea', '#ffffff'],
    bodyClass: null
  },
  afternoon: {
    sunColor: 0xfff6e3,
    sunIntensity: 2.0,
    sunPosition: [15, 25, 14],
    hemiSky: 0xfffdf7,
    hemiGround: 0xe5d5c3,
    hemiIntensity: 1.38,
    rimColor: 0xeaf2fc,
    rimIntensity: 0.4,
    rampStops: ['#d7c9c7', '#efe7df', '#faf6ef', '#ffffff'],
    bodyClass: null
  },
  evening: {
    sunColor: 0xff9e44,
    sunIntensity: 1.48,
    sunPosition: [21, 9.5, 11],
    hemiSky: 0xffcb8c,
    hemiGround: 0x9c686e,
    hemiIntensity: 0.88,
    rimColor: 0x8ca6d9,
    rimIntensity: 0.45,
    rampStops: ['#b89fa6', '#d8c3ba', '#f3e4d4', '#fff8eb'],
    bodyClass: 'golden-hour'
  }
};

export interface LightingRig {
  hemiLight: THREE.HemisphereLight;
  sunLight: THREE.DirectionalLight;
  rimLight: THREE.DirectionalLight;
  watercolorGradientMap: THREE.CanvasTexture;
  applyTimeOfDay: (mode: TimeOfDay) => void;
}

export function createLightingRig(
  scene: THREE.Scene,
  initialMode: TimeOfDay = 'afternoon'
): LightingRig {
  const hemiLight = new THREE.HemisphereLight(0xfffdf7, 0xe5d5c3, 1.22);
  hemiLight.position.set(0, 25, 0);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff6e3, 1.48);
  sunLight.position.set(15, 25, 14);
  sunLight.castShadow = true;
  const shadowRes = window.innerWidth < 768 ? 1024 : 2048;
  sunLight.shadow.mapSize.width = shadowRes;
  sunLight.shadow.mapSize.height = shadowRes;
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 65;
  const d = 16;
  sunLight.shadow.camera.left = -d;
  sunLight.shadow.camera.right = d;
  sunLight.shadow.camera.top = d;
  sunLight.shadow.camera.bottom = -d;
  sunLight.shadow.bias = -0.0005;
  scene.add(sunLight);

  const rimLight = new THREE.DirectionalLight(0xeaf2fc, 0.36);
  rimLight.position.set(-14, 10, -10);
  scene.add(rimLight);

  const c = document.createElement('canvas');
  c.width = 4;
  c.height = 1;
  const ctx = c.getContext('2d');
  const watercolorGradientMap = new THREE.CanvasTexture(c);
  watercolorGradientMap.minFilter = THREE.NearestFilter;
  watercolorGradientMap.magFilter = THREE.NearestFilter;

  const paintRamp = (stops: [string, string, string, string]): void => {
    if (!ctx) return;
    stops.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(i, 0, 1, 1);
    });
    watercolorGradientMap.needsUpdate = true;
  };

  const applyTimeOfDay = (mode: TimeOfDay): void => {
    const preset = TIME_OF_DAY_PRESETS[mode];
    sunLight.color.setHex(preset.sunColor);
    sunLight.intensity = preset.sunIntensity;
    sunLight.position.set(...preset.sunPosition);

    hemiLight.color.setHex(preset.hemiSky);
    hemiLight.groundColor.setHex(preset.hemiGround);
    hemiLight.intensity = preset.hemiIntensity;

    rimLight.color.setHex(preset.rimColor);
    rimLight.intensity = preset.rimIntensity;

    paintRamp(preset.rampStops);

    document.body.classList.toggle('golden-hour', preset.bodyClass === 'golden-hour');
  };

  applyTimeOfDay(initialMode);

  return { hemiLight, sunLight, rimLight, watercolorGradientMap, applyTimeOfDay };
}

export function applyPaperOverlay(elementId = 'paper-grain'): void {
  const grainEl = document.getElementById(elementId);
  if (!grainEl) return;

  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#f7f3ea';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const v = 228 + Math.floor(Math.random() * 26);
    ctx.fillStyle = `rgb(${v}, ${v - 4}, ${v - 11})`;
    ctx.fillRect(x, y, 2, 2);
  }

  for (let w = 0; w < 22; w++) {
    const wx = Math.random() * 256;
    const wy = Math.random() * 256;
    const r = 18 + Math.random() * 44;
    const g = ctx.createRadialGradient(wx, wy, 2, wx, wy, r);
    g.addColorStop(0, 'rgba(218, 206, 186, 0.25)');
    g.addColorStop(1, 'rgba(247, 243, 234, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(wx, wy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  grainEl.style.backgroundImage = `url(${c.toDataURL('image/png')})`;
}
