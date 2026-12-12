import './styles/main.css';
import { initGeometryRamp } from './core/geometry.ts';
import { applyPaperOverlay, createLightingRig } from './core/lighting.ts';
import { createSceneContext } from './core/sceneSetup.ts';
import { createStreetAudioController } from './systems/audio.ts';
import { startAnimationLoop } from './systems/animator.ts';
import { createRaycasterSystem } from './systems/raycaster.ts';
import { initControlsAndPins } from './ui/controls.ts';
import { buildAnimals } from './world/animals.ts';
import { buildCharacters } from './world/characters.ts';
import { buildEnvironment } from './world/environment.ts';
import { buildGroundAndPlatform } from './world/ground.ts';
import { buildFrontKiosks } from './world/kiosksFront.ts';
import { buildRearKiosksAndUtilities } from './world/kiosksRear.ts';
import { buildStreetProps } from './world/streetProps.ts';
import { sceneState } from './state/store.ts';

applyPaperOverlay('paper-grain');

const { scene, camera, renderer, controls } = createSceneContext('canvas-container');
const lighting = createLightingRig(scene, sceneState.timeOfDay);
initGeometryRamp(lighting.watercolorGradientMap);

const platformGroup = buildGroundAndPlatform(scene);
const frontKiosks = buildFrontKiosks(scene, platformGroup);
const rearKiosks = buildRearKiosksAndUtilities(scene);
const streetProps = buildStreetProps(scene);

buildCharacters(
  scene,
  frontKiosks.mbogaGroup,
  frontKiosks.fantaGroup,
  frontKiosks.cokeGroup,
  rearKiosks.gasShopGroup,
  rearKiosks.dukaGroup
);

const animals = buildAnimals(scene);
const environment = buildEnvironment(scene, {
  mbogaRoof: frontKiosks.mbogaRoof,
  fantaRoof: frontKiosks.fantaRoof,
  cokeRoof: frontKiosks.cokeRoof,
  gasRoof: rearKiosks.gasRoof,
  dukaRoof: rearKiosks.dukaRoof
});

const ui = initControlsAndPins(camera, controls, lighting);
createRaycasterSystem(camera, renderer.domElement, ui.showInspectNote);
createStreetAudioController();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

startAnimationLoop(scene, camera, renderer, controls, {
  bananaGroup: frontKiosks.bananaGroup,
  umbrellaPivot: streetProps.umbrellaPivot,
  dogHeadGroup: animals.dogHeadGroup,
  dogTail: animals.dogTail,
  catBody: animals.catBody,
  catTailTipPivot: animals.catTailTipPivot,
  foliageGroup: environment.foliageGroup
});
