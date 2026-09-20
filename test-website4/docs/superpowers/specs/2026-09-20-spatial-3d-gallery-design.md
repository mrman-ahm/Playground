# MORPH 01 — Fully Spatial 3D Exhibition Architectural Specification

**Date:** 2026-09-20  
**Status:** Approved by User  
**Architecture:** Unified Spatial 3D WebGL Gallery Experience

---

## 1. Overview & Vision
Transform the MORPH 01 digital presence from a standard webpage (HTML layers overlaid onto a background 3D canvas) into a **pure spatial 3D architectural exhibition**. Every element—monumental titles, chapter transitions, technical specifications, and the tactile lighting console—inhabits a physical 3D WebGL environment rendered with Three.js.

The visitor travels along a cinematic 3D camera spline through four distinct architectural gallery chambers, with full freedom to orbit, inspect, and interact with the physical sculpture, volumetric letterforms, and hardware instruments.

---

## 2. Spatial World & Gallery Geometry
* **Gallery Hall:** An immense, light-absorbing dark basalt and concrete hall ($40\text{m} \times 40\text{m} \times 16\text{m}$) with precision millimeter radial calibration floor rings and floor-embedded coordinate markers.
* **Contact & Shadow Dynamics:** Configured with `PCFSoftShadowMap`. The internal Nichia filament serves as a dynamic emissive point source, casting real-time volumetric shadows from the sculpture components and sculptural letterforms across the floor.
* **Caustic Ground Ring:** Dynamic procedural floor projection simulating the refractive light dispersion through the smoked borosilicate glass sleeve.

---

## 3. Volumetric Solid Sculptural Typography
* **3D Geometry Generation:** Major titles (`MORPH`, `01`), chapter declarations (`18 BLADES`, `BILLET 6063`), and edition milestones (`500 ALLOCATIONS`) are instantiated as true 3D extruded polygonal meshes via Three.js `FontLoader` and `TextGeometry`.
  * Depth: $0.25\text{m} - 0.45\text{m}$
  * Beveling: `bevelThickness: 0.035`, `bevelSize: 0.02`, `bevelSegments: 4` for specular edge glints.
  * PBR Material: Machined titanium finish (`metalness: 0.82`, `roughness: 0.32`), casting and receiving shadows in world space.
* **Spatial Chambers:**
  1. **Chamber 01 (Arrival):** Monumental `MORPH` ($8.5\text{m}$ span) standing upright behind the pedestal; `01` rests at a $25^\circ$ angle.
  2. **Chamber 02 (Kinetic Core):** `18 BLADES` and `0.02° PRECISION` rise adjacent to the exposed mechanical blade array.
  3. **Chamber 03 (Materiality):** `BILLET 6063` and `BOROSILICATE` stand vertically as physical metal and glass monuments.
  4. **Chamber 04 (Acquisition):** `500 ALLOCATIONS` stands integrated into the reservation plinth.

---

## 4. Camera Spline Rail & Dual-Mode Navigation
* **Spline Trajectory (`THREE.CatmullRomCurve3`):**
  * `t = 0.00` (Arrival): $(0.0, 1.8, 8.5) \rightarrow$ focal point $(0.0, 1.5, 0.0)$. Monumental upward perspective.
  * `t = 0.28` (Base Horology): $(2.2, 0.8, 3.2) \rightarrow$ focal point $(0.0, 0.5, 0.0)$. Macro inspection of 72 milled teeth and brass collar.
  * `t = 0.52` (Kinetic Core): $(-2.8, 3.2, 3.8) \rightarrow$ focal point $(0.0, 2.8, 0.0)$. Glass sleeve lifts $+2.7\text{m}$ to expose the 18 blades and thermal fins.
  * `t = 0.76` (Material Lab): $(3.8, 2.2, 3.5) \rightarrow$ focal point $(0.8, 2.0, -0.5)$. Focus on glass dispersion and blueprint monolith.
  * `t = 1.00` (Control & Allocation): $(0.0, 2.0, 4.2) \rightarrow$ focal point $(0.0, 1.8, 0.0)$. Settles on tactile control console and reservation pedestal.
* **Dual-Mode Control:**
  * **Scroll Progress:** Drives progression along the spline with cubic lerp smoothing.
  * **Free 360° Orbit:** Pointer drag applies spherical offsets $(\Delta\theta, \Delta\phi)$ around the current spline focal point for free inspection from any vantage point.
  * **Pointer Parallax:** Micro-rotational offset tied to pointer coordinates adds immediate physical presence.

---

## 5. In-Scene Spatial Blueprint Monoliths & Technical Reticles
* **Blueprint Monoliths:** High-resolution dynamic 2D canvas textures (2048x1024) mapped onto physical 3D glass/aluminium monolith tablets standing in the scene.
  * Features laser-etched typography (`#e6edf3` / `#d4a373`), engineering tables, and optical metrics.
  * Participates in scene lighting, specular reflection, and post-processing bloom.
* **Vector Callout Reticles:** 3D line segments connecting physical components to spatial data plaques in world space.

---

## 6. Interactive In-Scene Control Console & Instruments
* **Physical Pedestal Console:** Situated at station 4 $(0.0, 0.4, 1.8)$.
* **Controls:**
  * Rotary Kelvin dial ($1800\text{K} - 6500\text{K}$) with real-time radial scrub.
  * Luminous flux stepper ($0 - 2400\text{lm}$).
  * Blade aperture spread lever ($15^\circ - 180^\circ$).
* **Raycasting:** Three.js `Raycaster` directly captures pointer events on 3D dials and buttons, driving state updates across the scene.

---

## 7. Materials, Post-Processing & Performance
* **PBR Pipeline:** Full PBR for 6063 aluminium, smoked borosilicate glass, brass accents, and basalt floor.
* **Post-Processing:** `EffectComposer` with `RenderPass`, `UnrealBloomPass` (strength: 1.15, radius: 0.48, threshold: 0.80), and `OutputPass` with ACES Filmic Tone Mapping.
* **Performance Budget:** 60fps locked, capped DPR at 2.0, frustum culling, and low memory footprint (<250 kB JS bundle).
