# REGRESSION LOG — MORPH 01

Tracks regressions observed across iterations, root causes, severity, and remediation requirements.

| Iteration | Regressed Metric / Area | Severity | Root Cause | Remediation Plan | Resolved In |
|---|---|---|---|---|---|
| Iteration 1 | Chapter boundary typography collisions | High | Standard vertical document flow allowed adjacent chapters to overlap during scroll | Migrated to fixed editorial stage with scroll-progress chapter cross-fades | Iteration 2 |
| Iteration 1 | Mobile text overflow on `BOROSILICATE GLASS` | High | Fixed font size `text-3xl sm:text-5xl` exceeded 320-375px mobile viewport width | Replaced with responsive fluid clamp `text-[6.5vw] sm:text-4xl` | Iteration 2 |
| Iteration 1 | HUD toggle button collision on mobile | Low | Floating button at `bottom-3 right-3` overlapped bottom navigation bar on touch viewports | Restricted button display to `hidden md:block` | Iteration 2 |
| Iteration 1 | Internal optical core illumination too dim | Medium | Smoked glass opacity and low point-light intensity obscured internal blades | Increased transmission to 0.92, boosted internal point light to 48 intensity, added additive filament glow | Iteration 2 |
