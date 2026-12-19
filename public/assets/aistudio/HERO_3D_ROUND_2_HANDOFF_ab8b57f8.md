# Hero 3D — Round 2 Handoff (Planning Only in Round 1)

## Round 1 prohibition
Do not implement an interactive 3D hero in the first round. Do not install Three.js, React Three Fiber, Drei, WebGL helpers or shader/particle libraries. Do not add hero parallax, animated 3D objects, scroll-driven camera movement, cursor tracking or a fake placeholder scene.

## What Round 1 should prepare
- Keep the hero in a self-contained component, e.g. `src/components/hero/HomeHero.tsx`.
- Separate hero copy, CTA and media from the future 3D visual layer.
- Create a stable media container with predictable aspect ratio and responsive sizing.
- Keep design tokens and CSS variables for background, accent, depth, glow, border and text contrast.
- Keep the 3D scene mount point outside semantic text/CTA markup so the visual can be swapped without rebuilding the page.
- Provide a static poster/fallback (the supplied `studio-control-room.webp`) and ensure the hero is fully usable without JavaScript.
- Add a short `docs/hero-3d-integration-notes.md` describing the future component boundary and accessibility/performance constraints. This is documentation only, not a scene.

## Round 2 expected inputs
The owner will supply the final model/texture/animation assets, desired camera behaviour, art direction, and a separate implementation prompt. Do not guess or invent those assets in Round 1.

## Future technical guardrails
When Round 2 is explicitly requested:
- Dynamically import the 3D scene only on the client and only where supported.
- Provide a static image fallback for low-power devices, data-saver, unsupported WebGL and reduced-motion preferences.
- Load compressed, optimized geometry and textures; avoid oversized textures and unnecessary draw calls.
- Keep text and CTAs as real HTML, not inside the canvas.
- Never autoplay audio.
- Preserve touch scrolling and keyboard access; no scroll hijacking.
- Pause/limit rendering when the tab is hidden or the scene is off-screen.
- Measure mobile performance and confirm a usable first contentful render before the scene is ready.
