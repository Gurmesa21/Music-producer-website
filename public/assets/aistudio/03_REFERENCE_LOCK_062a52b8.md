# 03 — Mandatory UI Reference Lock: MotionSite ECHO Studio

## Reference URL
https://motionsite.ai/templates/echo-studio?utm_source=chatgpt.com

The listing describes **ECHO Studio** as a responsive creative-agency template with a **dark and vibrant visual palette**, smooth animations, interactive elements and **glassmorphism**. Its listed stack is React, TypeScript, Tailwind CSS, Framer Motion, GSAP and Lucide React. The live public listing is descriptive and may not expose every page or full-page preview in a text-only browser.

## Inspection is mandatory before design/code
Gemini must open the exact URL in its available browser/preview environment before writing UI components.

Inspect the rendered website at desktop width (approximately 1440px) and mobile width (approximately 390px). Scroll through the entire reference page. Record actual observations in a generated file such as `docs/reference-audit.md`:

- Header height, alignment, logo placement, navigation, CTA and mobile-menu pattern.
- Exact hero composition, headline scale, line breaks, image/video treatment and CTA layout.
- Page/container width, column grid, section spacing, asymmetry and rhythm.
- Typeface family/weight, heading scale, letter spacing, text widths and line heights.
- Backgrounds, contrast, accent colour(s), gradients, glass blur, border opacity, radii and shadows.
- Card shapes, image ratios, hover/scroll interactions, buttons, dividers and decorative motifs.
- Footer structure, responsive collapse rules and any other visible sections.

Do not fabricate an inspection report. If a preview or page is not accessible, explicitly record that limitation, then use the verified public description and any accessible listing visuals as the fallback. Do not pretend to have seen hidden pages or sections.

## Hard visual constraints
1. **ECHO Studio is the source of truth.** This is not a generic “music producer website” prompt. Treat the template as the actual design system and port its structure to this business.
2. Recreate its visual architecture: hierarchy, layout composition, spacing, scale, contrast, component geometry, glass treatment, card style, decorative language and responsive behaviour.
3. Adapt the template’s sections to music production content; do not discard its layout and substitute a typical music theme with a centered title, neon waveform, equalizer bars, vinyl disc, generic purple gradients or stock headphone hero.
4. Do not reuse MotionSite proprietary code or any asset whose rights are not included. Reimplement the visible design patterns from scratch in the required Next.js application and use the supplied original placeholder assets.
5. Keep every inner page consistent with the reference’s visual system. Do not let each route look like a different template.
6. Avoid “improving” the reference into a different aesthetic. If a creative adaptation is needed, keep its composition and visual grammar intact.
7. Do not change the required Next.js stack to Vite, plain HTML, a static template generator or another framework.

## Fallback if the interactive preview cannot be opened
Use only what is verified in the public listing: dark + vibrant palette, glassmorphism, responsive layout, smooth but restrained interactions, and reusable creative-agency components. Use the wordmark and media pack in this ZIP. Do **not** invent specific template sections, exact fonts or exact colours. Make a compact note in `docs/reference-audit.md` that the exact preview was not accessible and that the styling fallback came from the official listing description.

## Required visual QA
After building the first pass, compare every page screenshot with the reference. Check the top fold and at least two lower sections at desktop and mobile. Fix mismatches in typography, spacing, composition, card style and contrast before adding optional decoration. Deliver a screenshot comparison set with the generated project.
