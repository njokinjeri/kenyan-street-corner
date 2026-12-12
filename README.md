# KENYAN STREET CORNER

An interactive 3D street built around lived experience and the daily rhythm of Kenyan neighborhood life. Rather than just building out the scene, each store and character has a story, most mirroring real life, because everyone on the corner deserves more than a binary role.

## Scenes

<p align="center">
  <img src="docs/previews/kenyan-street-corner.gif" alt="Street Corner Overview" width="800" />
  <br />
  <em>Street Corner Overview</em>
</p>

|                  Daylight & Afternoon                   |                   Evening Atmosphere                    |
| :-----------------------------------------------------: | :-----------------------------------------------------: |
| ![Daylight Corner](docs/previews/daylight-corner.gif) | ![Evening Corner](docs/previews/evening-corner.gif) |

## Scene & Atmosphere

- **Equatorial Corner World:** Front and rear kiosks, textured ground surfaces, foliage, street props, people, animals, and rising smoke wisps.
- **Three-State Lighting:** Transition between **Morning**, **Afternoon** (default peak sun), and **Evening** lighting presets with `PCFShadowMap` shadows.
- **Tactile & Living Details:** Dual-pass ink outlines, smooth roof lift/settle behavior, hover-boosted puddle ripples, projected pins and field notes, and a live compass needle.

## Interactive Controls

- **Orbit, Pan & Zoom:** Drag to orbit, right-drag or two-finger pan, and scroll to zoom around the corner.
- **Lighting & Scene State:** Switch time-of-day moods, toggle roof visibility, and show or hide store highlights and field notes.
- **Hover & Raycasting:** Move across interactive spots like puddles to boost ripple motion and explore scene elements.

## How It's Structured

- **Procedural Craft (`src/textures/`, `src/core/`):** Surfaces, signage, cached textures, lighting rigs, and geometry helpers are built in code rather than relying on heavy external 3D model packs.
- **World & State (`src/world/`, `src/state/`, `src/data/`):** Modular builders assemble the ground, front/rear kiosks, props, foliage, characters, and animals around shared scene state and lore/field notes.
- **Runtime Systems & UI (`src/systems/`, `src/ui/`, `src/main.ts`):** The animation loop, audio, raycasting, and HUD controls drive real-time motion, camera framing, and user interactions.

## Getting Started

Requires a modern browser with WebGL support and Node.js installed locally.

- `npm install` — Install dependencies
- `npm run dev` — Start the local Vite development server
- `npm run build` — Type-check and build the production bundle into `dist/`

## Explorations & Future Ideas

If you want to tinker or expand on the scene, a few natural rabbit holes to explore:

- **Weather & Surface Shifts:** Add light rain, stronger puddle ripples, or wet-ground roughness changes across lighting states.
- **Sound & Ambience:** Expand `src/systems/audio.ts` with subtle, toggleable street or time-of-day sound layers.
- **More Corner Life & Stories:** Add new kiosk stalls, custom canvas signage, additional characters or animals, or deeper field notes in `src/data/lore.ts`.
- **Camera & Mood Presets:** Introduce guided camera tours, golden-hour transitions, or custom lighting profiles in `src/core/lighting.ts`.

## Contributing & Iterations

This started as a creative hobby build, so feel free to fork it, bend the lighting, swap out signage, add your own props, or take the corner in a completely new direction.

_~ KEEP BUILDING_