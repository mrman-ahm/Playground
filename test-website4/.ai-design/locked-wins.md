# LOCKED DESIGN WINS — MORPH 01

This document records irrevocable design decisions that have been tested, proven effective, and locked against future regressions.

---

## 1. Asymmetric Monumental Typography (`Syne` + `Space Mono`)
**STATUS: LOCKED**
- *Rationale*: Setting `MORPH` at `15vw` and manifesto statements like `LIGHT, GIVEN FORM.` and `AN OBJECT AFTER DARK.` in high-contrast `Syne` with negative letter-spacing creates an uncompromising architectural voice that belongs in an art installation or luxury publication rather than a tech product page.
- *Protection*: Never substitute with rounded, playful, or generic neo-grotesk fonts (e.g. Inter or Roboto). Never center-align into a generic SaaS header stack.

## 2. Zero-Container Material & Spec Presentation
**STATUS: LOCKED**
- *Rationale*: Eliminating cards, rounded containers, and drop-shadow widgets in Chapter 04 (Material) allows the engineering specifications (`CNC ALUMINIUM`, `BOROSILICATE GLASS`, `2.8 KG`, `24 W`) to interact directly with the spatial chiaroscuro void.
- *Protection*: Never reintroduce card containers, bento boxes, or floating widget wrappers around technical metrics.

## 3. Persistent Single-World WebGL Stage with Chapter Cross-Fading
**STATUS: LOCKED**
- *Rationale*: Driving a single Three.js Canvas via a 700vh virtual scroll track with smooth chapter state cross-fading eliminates vertical scrolling text collisions while preserving continuous camera spline choreography from Arrival to Finale.
- *Protection*: Do not revert to standard vertical document-flow stacking where elements bleed into adjacent viewports.

## 4. Direct Two-Way Physical Simulation Lighting Control
**STATUS: LOCKED**
- *Rationale*: The tactile sliders (Luminous Flux and Correlated Color Temperature 2700K–6500K) directly re-render the Three.js point lights and emissive filament materials in real time, validating MORPH as a tangible, programmable physical instrument.
- *Protection*: Do not disconnect UI controls from the WebGL simulation.
