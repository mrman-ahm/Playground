# Spatial 3D Gallery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform MORPH 01 into a unified spatial 3D architectural exhibition where volumetric sculptural typography, blueprint monoliths, tactile control instruments, and the kinetic sculpture inhabit a single WebGL universe navigated via a scroll-driven camera spline rail with free 360° orbit.

**Architecture:** Three.js scene with Catmull-Rom camera spline rail, procedural/FontLoader volumetric extruded letterforms, in-scene canvas-textured blueprint monoliths, raycasted 3D control console, and post-processing bloom pass (`UnrealBloomPass`).

**Tech Stack:** Next.js 15 (App Router), React 19, TypeScript, Three.js 0.174.0, TailwindCSS, Puppeteer.

**Spec:** [`docs/superpowers/specs/2026-09-20-spatial-3d-gallery-design.md`](file:///home/mmm/Projects/Playground/test-website4/docs/superpowers/specs/2026-09-20-spatial-3d-gallery-design.md)

## Global Constraints
- All typography and content must live directly inside the 3D scene; no 2D card overlays.
- Production JS first load bundle must stay under 250 kB.
- Locked 60fps render loop with capped DPR at 2.0.
- Preserves post-processing bloom (`UnrealBloomPass`) and contact shadow maps.
- Strict zero-tolerance for cards, eyebrows, bento grids, or arbitrary gradient blurs.

## Review Focus
1. **Volumetric Text Offline Availability:** Font glyph definitions must load deterministically offline without third-party network fetches.
2. **Raycasting Hit Accuracy:** Pointer interaction on the 3D console must distinguish between scrubbing the Kelvin dial and orbiting the camera.
3. **Camera Spline Continuity:** Camera trajectory must not gimbal-lock or jump abruptly between $t \in [0.0, 1.0]$.
4. **Mobile Touch Handling:** Touch scrolling must smoothly advance the rail while two-finger or drag gesture permits orbit inspection.
5. **Memory Leak Prevention:** Disposing geometries, textures, and render targets cleanly on unmount.

---

### Task 1: 3D Typeface Assets & Volumetric Sculptural Text Factory

**Files:**
- Create: `src/lib/three/fontDefinition.ts`
- Create: `src/lib/three/createVolumetricText.ts`
- Test: `tests/three/textFactory.test.ts`

**Interfaces:**
- Consumes: Three.js `BufferGeometry`, `MeshStandardMaterial`, `FontLoader`, `TextGeometry`.
- Produces: `createVolumetricMesh(text: string, size: number, depth: number, material: THREE.Material): THREE.Mesh`

- [ ] **Step 1: Write test for volumetric text factory**
Create `tests/three/textFactory.test.ts` verifying geometry creation, bounding box calculation, and center alignment.

- [ ] **Step 2: Run test to verify it fails**
Run: `node --test tests/three/textFactory.test.ts`
Expected: FAIL (module not found).

- [ ] **Step 3: Implement font definition & volumetric mesh generator**
Create `src/lib/three/fontDefinition.ts` containing the geometric font JSON definition, and `src/lib/three/createVolumetricText.ts` with beveled extrusion, chamfer normals, and shadow flags.

- [ ] **Step 4: Run test to verify it passes**
Run: `node --test tests/three/textFactory.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**
```bash
git add src/lib/three/ tests/three/
git commit -m "feat(3d): add volumetric sculptural text factory and font definition"
```

---

### Task 2: In-Scene Spatial Blueprint Monoliths & Vector Reticles

**Files:**
- Create: `src/lib/three/createBlueprintMonolith.ts`
- Test: `tests/three/monolith.test.ts`

**Interfaces:**
- Consumes: Three.js `CanvasTexture`, `MeshPhysicalMaterial`, `LineSegments`.
- Produces: `createBlueprintMonolith(title: string, specPairs: [string, string][], width: number, height: number): THREE.Group`

- [ ] **Step 1: Write test for blueprint monolith**
Create `tests/three/monolith.test.ts` testing canvas resolution (2048x1024), material transmission, and coordinate anchoring.

- [ ] **Step 2: Run test to verify it fails**
Run: `node --test tests/three/monolith.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement blueprint monolith & vector callouts**
Create `src/lib/three/createBlueprintMonolith.ts` rendering crisp laser-etched typography, micro-grid markings, and metallic frame with vector connection reticles.

- [ ] **Step 4: Run test to verify it passes**
Run: `node --test tests/three/monolith.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**
```bash
git add src/lib/three/createBlueprintMonolith.ts tests/three/monolith.test.ts
git commit -m "feat(3d): add in-scene spatial blueprint monoliths and reticles"
```

---

### Task 3: Interactive In-Scene 3D Control Console & Raycasting

**Files:**
- Create: `src/lib/three/createSpatialConsole.ts`
- Test: `tests/three/spatialConsole.test.ts`

**Interfaces:**
- Consumes: Three.js `CylinderGeometry`, `BoxGeometry`, `Raycaster`.
- Produces: `createSpatialConsole(state: LightingState, onChange: (update: Partial<LightingState>) => void): { group: THREE.Group, update: (state: LightingState) => void, handlePointer: (event: PointerEvent, raycaster: THREE.Raycaster) => boolean }`

- [ ] **Step 1: Write test for spatial console raycasting**
Create `tests/three/spatialConsole.test.ts` verifying dial rotation calculation from raycasted intersection point.

- [ ] **Step 2: Run test to verify it fails**
Run: `node --test tests/three/spatialConsole.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement tactile 3D console with rotary Kelvin dial and tactile toggles**
Create `src/lib/three/createSpatialConsole.ts` with CNC milled aluminium body, brass dial collar, LED temperature indicator ring, and raycasting handler.

- [ ] **Step 4: Run test to verify it passes**
Run: `node --test tests/three/spatialConsole.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**
```bash
git add src/lib/three/createSpatialConsole.ts tests/three/spatialConsole.test.ts
git commit -m "feat(3d): add interactive in-scene 3D lighting console and raycasting"
```

---

### Task 4: Camera Spline Rail & Dual-Mode Orbit Controller

**Files:**
- Create: `src/lib/three/CameraSplineRail.ts`
- Test: `tests/three/cameraRail.test.ts`

**Interfaces:**
- Consumes: Three.js `CatmullRomCurve3`, `PerspectiveCamera`, `Vector3`.
- Produces: `CameraSplineRail(camera: THREE.PerspectiveCamera): { update(scrollProgress: number, orbitAngles: { theta: number, phi: number }): void, getActiveChamber(): number }`

- [ ] **Step 1: Write test for camera rail**
Create `tests/three/cameraRail.test.ts` verifying monotonic waypoint progression, lookAt vector stability, and orbit delta clamping.

- [ ] **Step 2: Run test to verify it fails**
Run: `node --test tests/three/cameraRail.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement CatmullRom spline rail with spring-damped orbit blending**
Create `src/lib/three/CameraSplineRail.ts` defining the 5 major waypoints, smooth curve sampling, and inertia damping.

- [ ] **Step 4: Run test to verify it passes**
Run: `node --test tests/three/cameraRail.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**
```bash
git add src/lib/three/CameraSplineRail.ts tests/three/cameraRail.test.ts
git commit -m "feat(3d): implement camera spline rail and dual-mode orbit controller"
```

---

### Task 5: Orchestrate Spatial MorphCanvas & Post-Processing Bloom

**Files:**
- Modify: `src/components/MorphCanvas.tsx`
- Test: Manual verification + Puppeteer headless render

**Interfaces:**
- Consumes: `createVolumetricMesh`, `createBlueprintMonolith`, `createSpatialConsole`, `CameraSplineRail`, `UnrealBloomPass`.
- Produces: React component `<MorphCanvas />` rendering the complete 3D spatial world.

- [ ] **Step 1: Integrate volumetric typography into the 4 spatial chambers**
Place `MORPH` and `01` in Chamber 1, `18 BLADES` in Chamber 2, `BILLET 6063` in Chamber 3, and `500 ALLOCATIONS` in Chamber 4.

- [ ] **Step 2: Mount spatial blueprint monoliths & interactive console**
Anchor blueprint tablets for optics and materiality, and place the tactile console at $(0.0, 0.4, 1.8)$.

- [ ] **Step 3: Connect camera spline rail to scroll & pointer drag**
Bind scroll progress and mouse/touch drag deltas to `CameraSplineRail`.

- [ ] **Step 4: Build check**
Run: `pnpm build`
Expected: SUCCESS with zero TypeScript/bundle errors.

- [ ] **Step 5: Commit**
```bash
git add src/components/MorphCanvas.tsx
git commit -m "feat(3d): assemble unified spatial 3D gallery with bloom and in-scene instruments"
```

---

### Task 6: Page Orchestration & Minimal Spatial HUD

**Files:**
- Modify: `src/app/page.tsx`
- Modify: `src/components/Navigation.tsx`
- Modify: `src/components/ReservationModal.tsx`

**Interfaces:**
- Consumes: `<MorphCanvas />`, scroll track, minimal spatial status overlays.
- Produces: Pure 3D landing page experience with seamless reservation modal.

- [ ] **Step 1: Streamline page layout to 100% spatial canvas**
Set up the 500vh virtual scroll container driving the spatial camera rail. Remove 2D text cards.

- [ ] **Step 2: Update minimal spatial HUD**
Provide unobtrusive gallery coordinates, active Kelvin gauge, sound toggle, and reservation trigger.

- [ ] **Step 3: Build & run**
Run: `pnpm build`
Expected: PASS.

- [ ] **Step 4: Commit**
```bash
git add src/app/page.tsx src/components/
git commit -m "refactor(ui): streamline page to unified spatial 3D exhibition with minimal HUD"
```

---

### Task 7: Visual Verification, Puppeteer Captures & Critic Audit

**Files:**
- Modify: `scripts/capture.mjs`
- Create: `.ai-design/screenshots/*`
- Modify: `.ai-design/scorecard.json`
- Modify: `.ai-design/reward-ledger.jsonl`

- [ ] **Step 1: Update capture script for spatial chambers**
Capture Chamber 01 (Arrival with volumetric MORPH), Chamber 02 (Kinetic Core), Chamber 03 (Materiality & Blueprint), Chamber 04 (3D Console & Allocation).

- [ ] **Step 2: Execute capture script**
Run: `node scripts/capture.mjs`
Expected: 12 high-resolution captures generated in `.ai-design/screenshots/`.

- [ ] **Step 3: Inspect captures and score against 100-point rubric**
Evaluate volumetric typography, shadows, bloom, and spatial integration.

- [ ] **Step 4: Update reward ledger and scorecard**
Commit finalized scorecard and visual captures.

- [ ] **Step 5: Commit**
```bash
git add .ai-design/
git commit -m "chore(audit): verify and score spatial 3D exhibition iteration"
```
