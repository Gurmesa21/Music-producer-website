# Hero 3D — Round 2 Integration Notes

## Round 1 status
The homepage hero (`src/components/hero/HomeHero.tsx`) is **strictly static**:
- Zero 3D dependencies installed (`three`, `@react-three/fiber`, `@react-three/drei`, etc. are NOT present)
- Zero `<canvas>`, WebGL, shaders, particles, cursor tracking, parallax, or hero entrance animations
- Semantic HTML headline, supporting copy, and conversion CTAs sit outside the media container
- Static poster fallback displays `/assets/aistudio/studio-control-room_7684bee2.webp`

## Stable Round 2 mount boundary
Inside `src/components/hero/HomeHero.tsx`, the right-hand visual column exposes:

```tsx
<div
  data-hero-media-slot="round-2-3d-boundary"
  className="relative w-full aspect-[4/3] lg:aspect-auto lg:min-h-[460px] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d1017]"
>
```

When Round 2 assets and art direction are provided:
1. Keep all headline copy, buttons, and tagline as real HTML outside the canvas.
2. Dynamically import the 3D scene component strictly on the client so the initial bundle stays fast.
3. Preserve `/assets/aistudio/studio-control-room_7684bee2.webp` as the instant poster/fallback for reduced-motion, low-power devices, or missing WebGL support.
4. Pause rendering when the tab is hidden or the hero scrolls out of view.
5. Do not hijack touch scrolling or autoplay audio.
