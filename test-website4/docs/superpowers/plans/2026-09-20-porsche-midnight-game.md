# 3D Porsche 992 GT3 R Midnight Game Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an uncompromising, browser-based 3D playable car game starring the Porsche 992 GT3 R with responsive arcade-sim drift physics, peak midnight wet-track lighting, volumetric headlights, glowing carbon-ceramic brakes, and multiple camera views.

**Architecture:** Three.js standalone WebGL game loop, custom Ackermann vehicle physics engine, volumetric spotlight cones, wet asphalt shader, dynamic spring chase/cockpit cameras, Web Audio engine synthesis, and Next.js 15 App Router.

**Tech Stack:** Next.js 15, React 19, TypeScript, Three.js 0.174.0, TailwindCSS, Web Audio API.

**Spec:** [`docs/superpowers/specs/2026-09-20-porsche-midnight-game-design.md`](file:///home/mmm/Projects/Playground/test-website4/docs/superpowers/specs/2026-09-20-porsche-midnight-game-design.md)

## Global Constraints
- Target Porsche GLB: `/home/mmm/Projects/3dcar/public/models/porsche-992-gt3-r.glb`.
- Locked 60fps WebGL render loop with capped DPR at 2.0.
- Peak midnight lighting: dual volumetric headlights, wet road reflections, glowing brake calipers on heavy braking, UnrealBloomPass.
- Dynamic camera system: Chase camera with spring inertia and FOV punch, Cockpit interior camera, Bumper camera.
- Playable controls: WASD / Arrow keys (throttle/brake/steer), Spacebar (handbrake drift), C (camera toggle), M (audio mute).

## Review Focus
1. **Model Loading & Memory:** The 39MB GLB must load with clean loading progression and proper material caching.
2. **Coordinate & Scale Calibration:** Porsche root transform must match measured dimensions (width 2.05m, length 4.77m, ground offset -0.0202m).
3. **Drift Stability:** Transitioning from grip to slip must be smooth, predictable, and counter-steerable without spin-outs.
4. **Lighting Performance:** Dual shadow-casting headlights plus bloom must maintain stable 60fps on modern GPUs.
5. **Interior Cockpit View:** Camera in cockpit view must look clearly through the windshield without clipping geometry.

---

### Task 1: Asset Ingestion & Model Calibration Pipeline

**Files:**
- Copy: `/home/mmm/Projects/3dcar/public/models/porsche-992-gt3-r.glb` -> `public/models/porsche-992-gt3-r.glb`
- Create: `src/lib/game/carModelCalibration.ts`
- Test: `tests/game/modelCalibration.test.ts`

**Interfaces:**
- Consumes: Three.js `GLTFLoader`, `Group`, `Mesh`.
- Produces: `calibratePorscheModel(gltfScene: THREE.Group): { root: THREE.Group, wheels: { fl: THREE.Object3D, fr: THREE.Object3D, rl: THREE.Object3D, rr: THREE.Object3D }, brakeDiscs: THREE.Mesh[], headlights: THREE.SpotLight[] }`

- [ ] **Step 1: Copy Porsche model into public/models/**
Run: `mkdir -p public/models && cp /home/mmm/Projects/3dcar/public/models/porsche-992-gt3-r.glb public/models/porsche-992-gt3-r.glb`

- [ ] **Step 2: Write test for model calibration parameters**
Create `tests/game/modelCalibration.test.ts` verifying ground offset (-0.0202m), wheel coordinates, and bounding box.

- [ ] **Step 3: Run test to verify it fails**
Run: `node --experimental-strip-types tests/game/modelCalibration.test.ts`
Expected: FAIL.

- [ ] **Step 4: Implement model calibration module**
Create `src/lib/game/carModelCalibration.ts` identifying wheel sub-nodes, body paint materials, and brake discs.

- [ ] **Step 5: Run test to verify it passes**
Run: `node --experimental-strip-types tests/game/modelCalibration.test.ts`
Expected: PASS.

- [ ] **Step 6: Commit**
```bash
git add src/lib/game/carModelCalibration.ts tests/game/modelCalibration.test.ts public/models/
git commit -m "feat(game): add Porsche 992 GT3 R model ingestion and calibration"
```

---

### Task 2: Vehicle Dynamics & Arcade-Sim Drift Engine

**Files:**
- Create: `src/lib/game/VehiclePhysics.ts`
- Test: `tests/game/vehiclePhysics.test.ts`

**Interfaces:**
- Consumes: Input state `{ throttle: number, brake: number, steer: number, handbrake: boolean }`, deltaTime.
- Produces: `VehicleState { position: THREE.Vector3, velocity: THREE.Vector3, speedKmh: number, rpm: number, gear: number, steerAngle: number, slipAngle: number, isDrifting: boolean, brakeHeat: number }`

- [ ] **Step 1: Write test for vehicle physics**
Create `tests/game/vehiclePhysics.test.ts` testing acceleration curve, 6-speed gear transitions, speed-sensitive steering angle, and handbrake slip initiation.

- [ ] **Step 2: Run test to verify it fails**
Run: `node --experimental-strip-types tests/game/vehiclePhysics.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement VehiclePhysics class**
Create `src/lib/game/VehiclePhysics.ts` with Ackermann steering, torque curve up to 9,000 RPM, lateral slip friction, and brake rotor thermal accumulation.

- [ ] **Step 4: Run test to verify it passes**
Run: `node --experimental-strip-types tests/game/vehiclePhysics.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**
```bash
git add src/lib/game/VehiclePhysics.ts tests/game/vehiclePhysics.test.ts
git commit -m "feat(game): implement responsive vehicle physics and drift engine"
```

---

### Task 3: Midnight Racetrack Circuit & Wet Asphalt

**Files:**
- Create: `src/lib/game/Racetrack.ts`
- Test: `tests/game/racetrack.test.ts`

**Interfaces:**
- Consumes: Three.js `Scene`, `TextureLoader`.
- Produces: `RacetrackInstance { group: THREE.Group, checkBounds(pos: THREE.Vector3): { onTrack: boolean, normal: THREE.Vector3 } }`

- [ ] **Step 1: Write test for racetrack bounds**
Create `tests/game/racetrack.test.ts` testing track spline path, road surface generation, and boundary detection.

- [ ] **Step 2: Run test to verify it fails**
Run: `node --experimental-strip-types tests/game/racetrack.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement Racetrack circuit with wet asphalt reflections**
Create `src/lib/game/Racetrack.ts` with high-grip asphalt, red/white FIA kerbs, Armco barriers, and night stadium floodlights.

- [ ] **Step 4: Run test to verify it passes**
Run: `node --experimental-strip-types tests/game/racetrack.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**
```bash
git add src/lib/game/Racetrack.ts tests/game/racetrack.test.ts
git commit -m "feat(game): add midnight wet racetrack circuit and barriers"
```

---

### Task 4: Peak Lighting, Volumetric Cones & Visual Effects

**Files:**
- Create: `src/lib/game/LightingSystem.ts`
- Create: `src/lib/game/TireSmokeEmitter.ts`
- Test: `tests/game/lighting.test.ts`

**Interfaces:**
- Consumes: Vehicle chassis `THREE.Group`, brake heat, slip status.
- Produces: `LightingSystem { update(state: VehicleState): void }`

- [ ] **Step 1: Write test for lighting and brake disc heating**
Create `tests/game/lighting.test.ts` testing spotlight aiming, volumetric cone geometry, and brake color calculation.

- [ ] **Step 2: Run test to verify it fails**
Run: `node --experimental-strip-types tests/game/lighting.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement LightingSystem & TireSmokeEmitter**
Create `src/lib/game/LightingSystem.ts` with dual headlights, volumetric light beam mesh, taillight flare, glowing brake discs, and particle tire smoke.

- [ ] **Step 4: Run test to verify it passes**
Run: `node --experimental-strip-types tests/game/lighting.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**
```bash
git add src/lib/game/LightingSystem.ts src/lib/game/TireSmokeEmitter.ts tests/game/lighting.test.ts
git commit -m "feat(game): implement volumetric headlights, brake glow, and tire smoke"
```

---

### Task 5: Dynamic Camera System (Chase, Cockpit, Bumper)

**Files:**
- Create: `src/lib/game/GameCamera.ts`
- Test: `tests/game/camera.test.ts`

**Interfaces:**
- Consumes: `camera: THREE.PerspectiveCamera`, `VehicleState`, `CameraMode ('chase' | 'cockpit' | 'bumper')`.
- Produces: `GameCamera { update(state: VehicleState, delta: number): void, setMode(mode: CameraMode): void, toggleMode(): CameraMode }`

- [ ] **Step 1: Write test for camera modes and spring damping**
Create `tests/game/camera.test.ts` verifying chase lag, cockpit position match, and FOV dilation.

- [ ] **Step 2: Run test to verify it fails**
Run: `node --experimental-strip-types tests/game/camera.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement GameCamera class**
Create `src/lib/game/GameCamera.ts` with spring-damped chase physics, lookahead targeting, and interior driver cockpit alignment.

- [ ] **Step 4: Run test to verify it passes**
Run: `node --experimental-strip-types tests/game/camera.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**
```bash
git add src/lib/game/GameCamera.ts tests/game/camera.test.ts
git commit -m "feat(game): implement multi-camera system with dynamic spring chase and cockpit"
```

---

### Task 6: Procedural Web Audio Engine Sound

**Files:**
- Create: `src/lib/game/AudioEngine.ts`
- Test: `tests/game/audio.test.ts`

**Interfaces:**
- Consumes: `AudioContext`, `VehicleState`.
- Produces: `AudioEngine { start(): void, update(state: VehicleState): void, toggleMute(): boolean }`

- [ ] **Step 1: Write test for audio engine modulation**
Create `tests/game/audio.test.ts` testing frequency calculation from RPM and tire screech activation on slip.

- [ ] **Step 2: Run test to verify it fails**
Run: `node --experimental-strip-types tests/game/audio.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement procedural AudioEngine**
Create `src/lib/game/AudioEngine.ts` synthesizing flat-six exhaust tones, throttle growl, gear shift pop, and tire screeches.

- [ ] **Step 4: Run test to verify it passes**
Run: `node --experimental-strip-types tests/game/audio.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**
```bash
git add src/lib/game/AudioEngine.ts tests/game/audio.test.ts
git commit -m "feat(game): implement procedural flat-six audio synthesis and tire screech"
```

---

### Task 7: Game Canvas, Racing HUD & Page Orchestration

**Files:**
- Create: `src/components/PorscheGameCanvas.tsx`
- Create: `src/components/RacingHud.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: All game subsystems, user keyboard/touch events.
- Produces: Complete playable browser game at `/`.

- [ ] **Step 1: Implement Racing HUD**
Create `src/components/RacingHud.tsx` rendering tachometer (up to 9,000 RPM), digital speedometer (km/h), gear indicator, drift score, and camera/audio controls.

- [ ] **Step 2: Implement PorscheGameCanvas**
Create `src/components/PorscheGameCanvas.tsx` assembling Three.js renderer, EffectComposer with UnrealBloomPass, loaded Porsche GLB, racetrack, physics loop, and lighting.

- [ ] **Step 3: Wire into page.tsx**
Update `src/app/page.tsx` to mount the game with responsive loading overlay and keyboard event listeners.

- [ ] **Step 4: Build check**
Run: `pnpm build`
Expected: SUCCESS with zero errors.

- [ ] **Step 5: Commit**
```bash
git add src/components/PorscheGameCanvas.tsx src/components/RacingHud.tsx src/app/page.tsx
git commit -m "feat(game): assemble playable 3D Porsche midnight game with racing HUD"
```

---

### Task 8: Verification, Headless Captures & Evaluation

**Files:**
- Create: `scripts/capture-porsche-game.mjs`
- Create: `.ai-design/screenshots/porsche_*`

- [ ] **Step 1: Create automated capture script for gameplay**
Create `scripts/capture-porsche-game.mjs` verifying chase camera, cockpit view, headlight volumetric beams, and glowing brakes under load.

- [ ] **Step 2: Run production server & captures**
Run: `pnpm start -p 3000` and `node scripts/capture-porsche-game.mjs`.

- [ ] **Step 3: Inspect captures and verify 60fps locked performance**
View captures to confirm peak lighting, PBR reflections, and cockpit integration.

- [ ] **Step 4: Commit**
```bash
git add scripts/capture-porsche-game.mjs .ai-design/
git commit -m "chore(game): verify and document 3D Porsche midnight racing game"
```
