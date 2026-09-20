# 3D Porsche 992 GT3 R — Midnight Racetrack Game Specification

**Date:** 2026-09-20  
**Status:** Approved by User  
**Target:** Browser-based 3D playable car game with peak lighting and responsive physics

---

## 1. Overview & Objectives
Create a browser-based 3D car game featuring the calibrated **Porsche 992 GT3 R** asset from `~/Projects/3dcar`. Set on a nocturnal wet racetrack circuit under stadium floodlights, the game delivers "peak lighting" aesthetics—photorealistic PBR car paint reflections, dual volumetric projector headlights cutting through night mist, glowing red-hot carbon-ceramic brakes on deceleration, continuous LED taillight bloom, wet asphalt puddles, and fluid arcade-sim drift physics.

---

## 2. Asset Pipeline & Coordinate Calibration
* **Source Asset:** `/home/mmm/Projects/3dcar/public/models/porsche-992-gt3-r.glb` (39 MB, 151 meshes, 89 materials).
* **Target Location:** `public/models/porsche-992-gt3-r.glb` in `test-website4`.
* **Track Assets:** `/home/mmm/Projects/3dcar/public/models/track-straight.glb` plus procedural continuous asphalt circuit with FIA red/white apex kerbs and Armco crash barriers.
* **Coordinate Convention:**
  * $+Z = \text{front}$
  * $+Y = \text{up}$
  * $+X = \text{left / driver side}$
  * $-X = \text{right / passenger side}$
  * Ground offset: $Y = -0.0202\text{m}$ (grounding tire contact patches firmly on asphalt).
* **Wheel Articulation Targets:**
  * Front-Left Wheel node: `(0.841, 0.340, 1.301)` (steers $\pm 28^\circ$ and rotates with wheel speed)
  * Front-Right Wheel node: `(-0.841, 0.340, 1.301)` (steers $\pm 28^\circ$ and rotates with wheel speed)
  * Rear-Left Wheel node: `(0.834, 0.355, -1.215)` (rotates with drive axle speed)
  * Rear-Right Wheel node: `(-0.820, 0.355, -1.215)` (rotates with drive axle speed)

---

## 3. Vehicle Dynamics & Driving Physics Engine
* **Steering Dynamics:**
  * Ackermann steering geometry with speed-dependent angle reduction ($28^\circ$ at $0\text{ km/h} \rightarrow 8^\circ$ at $250\text{ km/h}$).
  * Auto-centering spring behavior with smooth counter-steering response.
* **Powertrain & Gearbox:**
  * Sequential 6-speed dual-clutch transmission emulation (R, N, 1, 2, 3, 4, 5, 6).
  * 4.0L naturally aspirated flat-six power curve (redline at 9,000 RPM).
  * Automatic downshifting and reverse transition when holding brake from rest.
* **Tire Friction & Drift Mechanics:**
  * Non-linear Pacejka-style slip curve. Exceeding lateral grip initiates progressive oversteer.
  * Handbrake (`Spacebar`) locks rear axle, breaking traction immediately for tight drift initiation.
  * Aerodynamic downforce: $F_{\text{downforce}} \propto v^2$, increasing high-speed lateral grip and braking stability.
* **Particle Effects:**
  * Real-time instanced tire smoke emitter generating volumetric billows behind rear tires during wheelspin, power slides, and threshold lockups.

---

## 4. Peak Midnight Lighting & Shader Pipeline
* **Dual Projector Headlights:**
  * Two Three.js `SpotLight`s attached to front light clusters $(X = \pm 0.65\text{m}, Y = 0.63\text{m}, Z = 1.80\text{m})$.
  * $42^\circ$ beam spread, $65\text{m}$ throw distance, casting real-time soft shadow maps.
  * **Volumetric Light Cones:** Cone meshes with additive blending and quadratic depth falloff, simulating visible light beams slicing through night fog.
* **Dynamic Brake Glow:**
  * Front and rear brake disc materials dynamically heat up from black/gunmetal to glowing incandescent red-orange (`#ff4400`, `emissiveIntensity: 4.5`) under continuous threshold deceleration, dissipating heat on acceleration.
* **Taillight Flare:**
  * Rear LED lightbar with normal running glow (`intensity: 1.5`) flaring instantly to `intensity: 8.0` on brake pedal depression.
* **Wet Asphalt Shader:**
  * High-res asphalt normal maps with specular roughness variation, simulating wet reflective sheen, standing rainwater puddles, and reflective roadside markers.
* **Post-Processing:**
  * `EffectComposer` with `RenderPass`, `UnrealBloomPass` (`strength: 0.85`, `radius: 0.38`, `threshold: 0.82`), and ACES Filmic Tone Mapping.

---

## 5. Multi-Camera System
* **1. Dynamic Chase Camera (Default):**
  * Trailing offset $(0, 2.2, -6.5)$ relative to vehicle chassis.
  * Dual-spring damping for pitch (acceleration squat / braking dive) and yaw (drift lag).
  * Speed-dependent FOV stretching ($65^\circ \rightarrow 82^\circ$ at top speed).
* **2. Cockpit Interior Camera:**
  * Calibrated to driver eye location $(0.306, 0.765, 0.480)$ looking over the GT3 R steering wheel, digital dashboard, and roll-cage netting.
* **3. Bumper / Splitter Camera:**
  * Low-slung front splitter viewpoint for high-speed sensation.
* Keybinding: `C` toggles between camera views.

---

## 6. Racing Instrument Cluster & Audio
* **HUD Overlay:**
  * Digital Speedometer ($\text{km/h}$ / $\text{mph}$).
  * Sweeping analog RPM tachometer with redline shift lights (Green $\rightarrow$ Amber $\rightarrow$ Flashing Red at 9,000 RPM).
  * Current Gear indicator (R, N, 1–6).
  * Drift Score counter measuring slip angle $\times$ speed duration with combo multipliers.
  * Input indicator & camera toggle button.
* **Procedural Web Audio Engine:**
  * Real-time multi-harmonic engine sound synthesizer driven by RPM and engine load.
  * Tire friction screech audio modulated by tire slip ratio.
  * Toggleable mute button.

---

## 7. Performance & Compatibility Targets
* 60fps locked on modern desktop browsers (Chromium, Firefox, Safari).
* Max DPR capped at 2.0.
* Graceful loading screen while the 39MB Porsche GLB streams and initializes.
