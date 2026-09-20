# DESIGN — MORPH 01

## 1. Aesthetic Thesis
MORPH 01 rejects the disposable, hyperactive visual conventions of SaaS web design: no gradient pills, no glassmorphic floating cards, no bento grids, no colorful pastel blobs, and no boilerplate icons.

Instead, the design embodies:
- **Architectural Brutalism & Haute Horlogerie**: Precision engineering, stark material contrasts, monumental typographic presence.
- **Cinematic Chiaroscuro**: Deep negative space (`#080808`), controlled optical reflections, sculptural light falloff.
- **Physical/Product-Centric Dominance**: The programmable light sculpture is the single persistent hero world across all chapters.

## 2. Color System
- **Deep Obsidian (Canvas)**: `#080808`
- **Dark Studio Void**: `#0D0D0D`
- **Warm Bone (Primary Text & Precision Lines)**: `#E9E5DC`
- **Milled Aluminium (Secondary Technical Copy)**: `#A6A19A`
- **Light Source / Filament Peak**: `#FAF6EE`
- **Tungsten Warm Emitter (2700K)**: `#F4B266` / `#E89D48`
- **Daylight Cool Emitter (6500K)**: `#D8E2EC` / `#B0C4DE`
- **Hairline Border Rule**: `rgba(233, 229, 220, 0.12)`
- **Hairline Active Rule**: `rgba(233, 229, 220, 0.35)`

*Rule: No decorative ambient UI gradients. All color saturation on the screen must originate physically from the sculpture's light emitters and their reflections.*

## 3. Typographic System
- **Display Typeface**: `Syne` (Google Fonts, weights 700, 800)
  - Rationale: Sculptural, monumental curves, architectural geometry with modern high-contrast glyph structure.
  - Scale: Extreme scale (`clamp(2.5rem, 13vw, 12rem)`), tracking `-0.04em` to `+0.12em` depending on context.
- **Body Typeface**: `Manrope` (Google Fonts, weights 300, 400, 500)
  - Rationale: Hyper-legible, geometric humanist proportions, engineered technical neutrality.
  - Scale: 12px to 16px, line-height `1.6`, tracking `+0.01em`.
- **Technical / Monospace Typeface**: `Space Mono` (Google Fonts, weights 400, 700)
  - Rationale: Authentic industrial calibration indexing, coordinates, Kelvin readouts, tolerance measurements.
  - Scale: 10px to 12px, uppercase, tracking `+0.15em` to `+0.25em`.
- **Loading Strategy**: High-priority Google Fonts preconnect, `font-display: swap`, subset to latin.

## 4. Layout & Compositional Rules
1. **Asymmetric Grid**: Off-axis compositions that guide the gaze across negative space toward the illuminated sculpture.
2. **One Dominant Visual Idea Per Viewport**: Never crowd sections with competing widgets.
3. **Containers Banned**: Information attaches spatially through hairline reference rules, coordinates, and typography—never inside rounded card containers.
4. **Edge Navigation Anchor**: Fixed minimal edge system (`MORPH / 01`, chapter index `01 / 07`, interactive light status).
5. **Fixed Cinematic Editorial Stage**: Use a virtual scroll track coupled with cross-fading viewport stages rather than stacking content in standard vertical flow to completely eliminate inter-chapter collisions.

## 5. Motion & Spatial Choreography
- **Personality**: Premium (Deliberate, mechanical, physical, zero overshoot).
- **Physics**: Timing curves inspired by precision CNC gantry movements and optical apertures (`cubic-bezier(0.16, 1, 0.3, 1)` and high-inertia vector lerp).
- **3D World Continuity**: A single WebGL Canvas covers the viewport. As the user scrolls through the chapters, the camera trajectory, sculpture articulation (glass separation, blade louver rotation), and environmental lighting transition seamlessly without re-instantiation.
- **Reduced Motion**: Full graceful fallback respecting `prefers-reduced-motion: reduce`.

## 6. Learned Design Principles (Living Knowledge Base)
- *Principle 01 (Spatial Authority)*: Engineering metadata must attach spatially to real 3D geometric coordinates via hairline callouts rather than floating in UI cards.
- *Principle 02 (Direct Physical Feedback)*: Interactivity must directly affect the physical simulation (e.g. changing Kelvin slider updates the Three.js directional and point lights in real time).
- *Principle 03 (Architectural Typography)*: Typography must feel physically printed or etched onto the architectural void, scaling responsively with fluid clamp units so long words never break or overflow small viewports.
- *Principle 04 (Viewport Exclusivity)*: In cinematic editorial storytelling, each narrative chapter must own the viewport exclusively during its active window; progressive cross-fading yields a higher perception of polish than standard vertical scrolling bleeding.
