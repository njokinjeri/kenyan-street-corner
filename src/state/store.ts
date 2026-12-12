import * as THREE from 'three';
import type {
  AnimatedPersonEntry,
  ChickenEntry,
  OutlineEntry,
  PuddleEntry,
  ProjectedPinItem,
  SmokeWispEntry,
  TimeOfDay
} from '../types/scene.ts';

export const HERO_POS = new THREE.Vector3(14.8, 11.6, 18.2);
export const HERO_TARGET = new THREE.Vector3(0.0, 1.55, -0.45);

export const desiredCamPos = HERO_POS.clone();
export const desiredTarget = HERO_TARGET.clone();

export const sceneState = {
  camAnimActive: false,
  targetRoofLift: 0,
  currentRoofLift: 0,
  hideRoofs: false,
  highlightStores: false,
  showFieldNotes: false,
  showInkOutlines: true,
  inkWeight: 1.0,
  timeOfDay: 'afternoon' as TimeOfDay,
  goldenHour: false
};

export const outlineEntries: OutlineEntry[] = [];
export const roofGroups: THREE.Group[] = [];
export const interactiveTargets: THREE.Mesh[] = [];
export const puddles: PuddleEntry[] = [];
export const smokeWisps: SmokeWispEntry[] = [];
export const animatedPeople: AnimatedPersonEntry[] = [];
export const chickens: ChickenEntry[] = [];

export const labelElements: ProjectedPinItem[] = [];
export const fieldNoteEls: ProjectedPinItem[] = [];

export const highlightMeshes: Record<string, THREE.Mesh[]> = {
  mboga: [],
  fanta: [],
  coke: [],
  mayai: [],
  gas: [],
  duka: [],
  water: [],
  toilet: []
};
