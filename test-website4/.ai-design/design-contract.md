# DESIGN CONTRACT — MORPH

## 1. Primary Experience
Cinematic industrial-product narrative revolving around **MORPH 01**, a fictional programmable light sculpture.

## 2. Dominant Object
The MORPH 01 sculpture rendered in photorealistic, physically-based materials (CNC aluminium, smoked borosilicate glass, articulating light blades, optoelectronic emitter).

## 3. Composition
- Asymmetric architectural layouts.
- Radical negative space (over 50% void in key viewports).
- One dominant visual statement per viewport.
- Never stack Title + Paragraph + CTA in a formulaic centered column.

## 4. Typography
- Monumental architectural display (`Syne`) at extreme scale.
- Restrained, legible body typography (`Manrope`).
- Authentic technical mono indexing (`Space Mono`).
- Typography must feel integrated with the physical object in space.

## 5. Surfaces
- Zero rounded cards or floating bento boxes.
- Zero decorative glassmorphic backdrops.
- Technical callouts must use hairline datum lines and coordinate tags.

## 6. Motion
- Deliberate, mechanical, high-inertia, zero bounce.
- 400ms–800ms easing curves (`cubic-bezier(0.16, 1, 0.3, 1)`).
- Continuous spatial camera journey linking all 7 chapters without jarring cuts.
- Full `prefers-reduced-motion` compliance.

## 7. 3D Architecture
- Single persistent WebGL canvas.
- Continuous camera spline interpolation keyed to scroll progress.
- Dynamic scene lighting that reacts instantaneously to interactive lighting controls (2700K - 6500K, 0% - 100% intensity).

## 8. Hard Prohibitions (Zero Tolerance)
- Centered generic SaaS heroes with dual CTA buttons.
- Bento grids with icons and cards.
- Feature cards with rounded corners and drop shadows.
- Decorative purple/blue/cyan gradient blobs or glowing orbs.
- Gratuitous background blur (`backdrop-blur-md` on arbitrary containers).
- Generic Lucide or Heroicon bullet lists.
- Meaningless springy bounce animations.
- Cluttered SaaS headers or marketing popups.
