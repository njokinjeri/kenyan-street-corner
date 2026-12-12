import * as THREE from 'three';

export type TimeOfDay = 'morning' | 'afternoon' | 'evening';

export type StructureId =
  | 'mboga'
  | 'fanta'
  | 'coke'
  | 'mayai'
  | 'gas'
  | 'duka'
  | 'water'
  | 'toilet'
  | 'stairs'
  | 'vendor_mama'
  | 'customer'
  | 'duka_keeper'
  | 'gas_keeper'
  | 'fanta_vendor'
  | 'coke_vendor'
  | 'mayai_customer'
  | 'boda'
  | 'jiko'
  | 'dog'
  | 'cat'
  | 'chicken';

export interface InspectInfo {
  id: StructureId;
  badge: string;
  title: string;
  est?: string;
  body: string;
  funFactLabel?: string;
  funFact?: string;
}

export interface OutlineEntry {
  pass1: THREE.LineSegments;
  pass2: THREE.LineSegments;
  baseVerts: Float32Array;
  randDirs: Float32Array;
}

export interface PuddleEntry {
  mesh: THREE.Mesh;
  ripple: THREE.Mesh;
  baseRx: number;
  baseRz: number;
  hoverBoost: number;
}

export interface SmokeWispEntry {
  mesh: THREE.Mesh;
  phase: number;
  driftX: number;
  driftZ: number;
}

export interface AnimatedPersonEntry {
  group: THREE.Group;
  breathGroup: THREE.Group;
  headGroup: THREE.Group;
  rightArmPivot: THREE.Object3D | null;
  conversing: boolean;
  phase: number;
}

export interface ChickenEntry {
  group: THREE.Group;
  pivot: THREE.Group;
  homeX: number;
  homeZ: number;
  prevX: number;
  prevZ: number;
  phase: number;
  speed: number;
}

export interface ZoneLabelSpec {
  id: string;
  text: string;
  color: string;
  pos: THREE.Vector3;
  info: InspectInfo;
}

export interface ProjectedPinItem {
  el: HTMLElement;
  pos: THREE.Vector3;
}

export interface RoofGapSealConfig {
  wallTopY: number;
  roofY: number;
  tiltX: number;
  backZ: number | null;
  frontZ: number;
  backWidth: number;
  backThick?: number;
  sideXs?: number[];
  sideThick?: number;
  plankMat?: THREE.Material;
}

export interface PersonOptions {
  seated: boolean;
  stoolHeight?: number;
  skin?: number;
  shirt?: number;
  trouser?: number;
  kitengeTop?: THREE.Material;
  lesoMat?: THREE.Material;
  noLeso?: boolean;
  headWrap?: boolean;
  headWrapMat?: THREE.Material;
  helmet?: boolean;
  reaching?: boolean;
  conversing?: boolean;
}

export interface SceneState {
  targetRoofLift: number;
  currentRoofLift: number;
  hideRoofs: boolean;
  highlightStores: boolean;
  showFieldNotes: boolean;
  inkWeight: number;
  showInkOutlines: boolean;
  goldenHour: boolean;
  camAnimActive: boolean;
}
