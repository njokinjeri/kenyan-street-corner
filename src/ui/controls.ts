import * as THREE from 'three';
import type { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { LightingRig } from '../core/lighting.ts';
import { allStructures, fieldNoteSpecs, zoneLabelSpecs } from '../data/lore.ts';
import {
  desiredCamPos,
  desiredTarget,
  fieldNoteEls,
  HERO_POS,
  HERO_TARGET,
  highlightMeshes,
  labelElements,
  sceneState
} from '../state/store.ts';
import type { InspectInfo, TimeOfDay } from '../types/scene.ts';

export interface ControlsHandle {
  showInspectNote: (info: InspectInfo) => void;
}

const TIME_ORDER: TimeOfDay[] = ['morning', 'afternoon', 'evening'];

const TIME_LABELS: Record<TimeOfDay, string> = {
  morning: 'Morning',
  afternoon: 'Afternoon',
  evening: 'Evening'
};

export function initControlsAndPins(
  _camera: THREE.PerspectiveCamera,
  controls: OrbitControls,
  lighting: LightingRig
): ControlsHandle {
  const labelsLayer = document.getElementById('labels-layer');

  const noteCard = document.getElementById('note-card');
  const noteBadge = document.getElementById('note-badge');
  const noteTitle = document.getElementById('note-title');
  const noteBody = document.getElementById('note-body');
  const noteEst = document.getElementById('note-est');
  const noteFunfact = document.getElementById('note-funfact');
  const btnCloseNote = document.getElementById('btn-close-note');
  const btnNextStruct = document.getElementById('btn-next-structure');

  const inspectPanel = document.getElementById('inspect-panel');
  const btnInspect = document.getElementById('btn-inspect');
  const btnCloseInspect = document.getElementById('btn-close-inspect');
  const btnModeOrbit = document.getElementById('btn-mode-orbit');
  const btnOriginalView = document.getElementById('btn-original-view');
  const btnFieldNotes = document.getElementById('btn-field-notes');
  const btnCompass = document.getElementById('btn-compass');
  const btnGoldenHour = document.getElementById('btn-golden-hour');
  const hintEl = document.getElementById('controls-hint');

  const iconMorning = document.getElementById('icon-time-morning');
  const iconAfternoon = document.getElementById('icon-time-afternoon');
  const iconEvening = document.getElementById('icon-time-evening');
  const timeToast = document.getElementById('time-toast');

  const toggleHideRoofs = document.getElementById('toggle-hide-roofs');
  const toggleHighlightStores = document.getElementById('toggle-highlight-stores');
  const toggleInkOutlines = document.getElementById('toggle-ink-outlines');
  const sliderRoofLift = document.getElementById('slider-roof-lift') as HTMLInputElement | null;
  const valRoofLift = document.getElementById('val-roof-lift');
  const sliderInkWeight = document.getElementById('slider-ink-weight') as HTMLInputElement | null;
  const valInkWeight = document.getElementById('val-ink-weight');
  const btnResetInspect = document.getElementById('btn-reset-inspect');

  let currentStructIndex = 0;
  let toastTimer: number | null = null;

  function showInspectNote(info: InspectInfo): void {
    if (!info || !noteCard || !noteBadge || !noteTitle || !noteBody || !noteEst || !noteFunfact) {
      return;
    }
    const foundIdx = allStructures.findIndex((s) => s.id === info.id);
    if (foundIdx !== -1) currentStructIndex = foundIdx;

    noteBadge.textContent = info.badge;
    noteTitle.textContent = info.title;
    noteBody.textContent = info.body;
    noteEst.textContent = info.est || '';
    noteEst.style.display = info.est ? 'block' : 'none';

    if (info.funFact) {
      noteFunfact.innerHTML = `<strong>${info.funFactLabel || 'Corner gossip:'}</strong> ${info.funFact}`;
      noteFunfact.style.display = 'block';
    } else {
      noteFunfact.style.display = 'none';
    }

    noteCard.classList.remove('hidden');
  }

  btnCloseNote?.addEventListener('click', () => {
    noteCard?.classList.add('hidden');
  });

  btnNextStruct?.addEventListener('click', () => {
    currentStructIndex = (currentStructIndex + 1) % allStructures.length;
    const nextInfo = allStructures[currentStructIndex];
    if (nextInfo) showInspectNote(nextInfo);
  });

  zoneLabelSpecs.forEach((spec) => {
    if (!labelsLayer) return;
    const el = document.createElement('div');
    el.className = 'zone-label hidden';
    el.innerHTML = `<div class="zone-tag" style="background:${spec.color}"><span class="zone-dot"></span><span>${spec.text}</span></div>`;
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      showInspectNote(spec.info);
    });
    labelsLayer.appendChild(el);
    labelElements.push({ el, pos: spec.pos });
  });

  fieldNoteSpecs.forEach((fn) => {
    if (!labelsLayer) return;
    const el = document.createElement('div');
    el.className = 'field-note-pin hidden';
    el.textContent = fn.text;
    labelsLayer.appendChild(el);
    fieldNoteEls.push({ el, pos: fn.pos });
  });

  function setToggleVisual(el: HTMLElement | null, active: boolean): void {
    if (!el) return;
    el.classList.toggle('active', active);
    el.setAttribute('aria-checked', String(active));
  }

  function applyHighlightState(enabled: boolean): void {
    Object.values(highlightMeshes).forEach((meshArr) => {
      meshArr.forEach((m) => {
        const mat = m.material as THREE.MeshToonMaterial;
        if (enabled) {
          if (mat.emissive) mat.emissive.setHex(0x3a2410);
          mat.emissiveIntensity = 0.24;
        } else {
          if (mat.emissive) mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 0;
        }
      });
    });
  }

  function toggleInspectDrawer(forceState?: boolean): void {
    const isOpen =
      typeof forceState === 'boolean' ? forceState : !inspectPanel?.classList.contains('open');
    inspectPanel?.classList.toggle('open', isOpen);
    btnInspect?.classList.toggle('active', isOpen);
  }

  btnInspect?.addEventListener('click', () => toggleInspectDrawer());
  btnCloseInspect?.addEventListener('click', () => toggleInspectDrawer(false));

  function setTimeOfDay(mode: TimeOfDay, announce = false): void {
    sceneState.timeOfDay = mode;
    sceneState.goldenHour = mode === 'evening';
    lighting.applyTimeOfDay(mode);

    if (iconMorning) iconMorning.style.display = mode === 'morning' ? 'block' : 'none';
    if (iconAfternoon) iconAfternoon.style.display = mode === 'afternoon' ? 'block' : 'none';
    if (iconEvening) iconEvening.style.display = mode === 'evening' ? 'block' : 'none';

    const label = TIME_LABELS[mode];
    if (btnGoldenHour) {
      btnGoldenHour.dataset.time = mode;
      btnGoldenHour.title = `${label} — Click to cycle time of day`;
      btnGoldenHour.setAttribute('aria-label', `${label} — Click to cycle time of day`);
      btnGoldenHour.classList.toggle('active', mode !== 'morning');
    }

    document.querySelectorAll<HTMLElement>('[data-time-of-day]').forEach((chip) => {
      const active = chip.dataset.timeOfDay === mode;
      chip.classList.toggle('active', active);
      chip.setAttribute('aria-pressed', String(active));
    });

    if (announce && timeToast) {
      timeToast.textContent = label;
      timeToast.classList.add('visible');
      if (toastTimer !== null) window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        timeToast.classList.remove('visible');
      }, 1600);
    }
  }

  setTimeOfDay(sceneState.timeOfDay, false);

  btnGoldenHour?.addEventListener('click', () => {
    const nextIndex = (TIME_ORDER.indexOf(sceneState.timeOfDay) + 1) % TIME_ORDER.length;
    const nextMode = TIME_ORDER[nextIndex] ?? 'afternoon';
    setTimeOfDay(nextMode, true);
  });

  document.querySelectorAll<HTMLElement>('[data-time-of-day]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const mode = chip.dataset.timeOfDay as TimeOfDay | undefined;
      if (mode) setTimeOfDay(mode, true);
    });
  });

  function resetCameraToHero(): void {
    desiredCamPos.copy(HERO_POS);
    desiredTarget.copy(HERO_TARGET);
    sceneState.camAnimActive = true;
    btnModeOrbit?.classList.add('active');
  }

  btnModeOrbit?.addEventListener('click', () => {
    sceneState.camAnimActive = false;
    controls.enableRotate = true;
    controls.enableZoom = true;
    controls.enablePan = true;
    btnModeOrbit.classList.add('active');
  });

  btnOriginalView?.addEventListener('click', resetCameraToHero);
  btnCompass?.addEventListener('click', resetCameraToHero);

  btnFieldNotes?.addEventListener('click', () => {
    sceneState.showFieldNotes = !sceneState.showFieldNotes;
    btnFieldNotes.classList.toggle('active', sceneState.showFieldNotes);
  });

  function handleHideRoofsToggle(): void {
    sceneState.hideRoofs = !sceneState.hideRoofs;
    setToggleVisual(toggleHideRoofs, sceneState.hideRoofs);
  }
  toggleHideRoofs?.addEventListener('click', handleHideRoofsToggle);
  toggleHideRoofs?.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      handleHideRoofsToggle();
    }
  });

  function handleHighlightStoresToggle(): void {
    sceneState.highlightStores = !sceneState.highlightStores;
    setToggleVisual(toggleHighlightStores, sceneState.highlightStores);
    applyHighlightState(sceneState.highlightStores);
  }
  toggleHighlightStores?.addEventListener('click', handleHighlightStoresToggle);
  toggleHighlightStores?.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      handleHighlightStoresToggle();
    }
  });

  function handleInkOutlinesToggle(): void {
    sceneState.showInkOutlines = !sceneState.showInkOutlines;
    setToggleVisual(toggleInkOutlines, sceneState.showInkOutlines);
  }
  toggleInkOutlines?.addEventListener('click', handleInkOutlinesToggle);
  toggleInkOutlines?.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      handleInkOutlinesToggle();
    }
  });

  sliderRoofLift?.addEventListener('input', (e: Event) => {
    const target = e.currentTarget as HTMLInputElement;
    const pct = Number(target.value);
    sceneState.targetRoofLift = (pct / 100) * 1.45;
    if (valRoofLift) valRoofLift.textContent = `${pct}%`;
    target.setAttribute('aria-valuetext', `${pct}%`);
  });

  sliderInkWeight?.addEventListener('input', (e: Event) => {
    const target = e.currentTarget as HTMLInputElement;
    const pct = Number(target.value);
    sceneState.inkWeight = pct / 100;
    if (valInkWeight) valInkWeight.textContent = `${pct}%`;
    target.setAttribute('aria-valuetext', `${pct}%`);
  });

  btnResetInspect?.addEventListener('click', () => {
    sceneState.hideRoofs = false;
    sceneState.highlightStores = false;
    sceneState.showFieldNotes = false;
    sceneState.showInkOutlines = true;
    sceneState.targetRoofLift = 0;
    sceneState.inkWeight = 1.0;

    setToggleVisual(toggleHideRoofs, false);
    setToggleVisual(toggleHighlightStores, false);
    setToggleVisual(toggleInkOutlines, true);
    btnFieldNotes?.classList.remove('active');
    applyHighlightState(false);

    if (sliderRoofLift) {
      sliderRoofLift.value = '0';
      sliderRoofLift.setAttribute('aria-valuetext', '0%');
    }
    if (valRoofLift) valRoofLift.textContent = '0%';

    if (sliderInkWeight) {
      sliderInkWeight.value = '100';
      sliderInkWeight.setAttribute('aria-valuetext', '100%');
    }
    if (valInkWeight) valInkWeight.textContent = '100%';
  });

  window.setTimeout(() => {
    if (hintEl) hintEl.style.opacity = '0';
  }, 6500);

  return { showInspectNote };
}
