# ZEMA SOUND LAB — Gemini AI Studio Build Kit

**Purpose:** Build a premium, production-ready music producer / recording studio website in **Next.js**, using the MotionSite **ECHO Studio** template as the mandatory visual reference.

## Use this kit

1. Upload this ZIP into **Gemini AI Studio → Build app mode** (not Antigravity / Agent mode).
2. Paste the complete content of `GEMINI_MASTER_PROMPT.md` as the first build instruction.
3. Tell Gemini to inspect `https://motionsite.ai/templates/echo-studio` before it creates components. The reference lock in this kit is mandatory.
4. Let Gemini generate the actual complete Next.js project, install dependencies, run tests, fix issues, and provide a complete project ZIP/repository. **This kit is the build specification and asset pack; it is not the finished website source code.**
5. Replace demo business details, sample artists/projects, social handles, images and Sanity credentials before the client launch.

## Non-negotiable first-round boundary

This is **Round 1**. Build every page and normal interaction, CMS, form, SEO, multilingual support, responsive layout, and deployment setup. Build the hero as a **static visual composition only**. Do not implement a 3D hero, Three.js, React Three Fiber, WebGL, shader, particle, parallax, cursor-follow or hero animation. Round 2 will add the interactive 3D hero after the owner supplies the final 3D assets and prompt. See `HERO_3D_ROUND_2_HANDOFF.md`.

## Demo identity and data

The included content uses **ZEMA SOUND LAB**, a fictional studio concept in Addis Ababa, Ethiopia. All artist names, releases, testimonials, service details and contact values are demo data. They are for realistic layout/testing only and must be replaced or verified before launch. Do not publish demo testimonials or contact placeholders as real business claims.

## Package contents

- `GEMINI_MASTER_PROMPT.md` — paste this into Gemini AI Studio Build app mode.
- `01_PROJECT_BRIEF.md` — purpose, audience and objectives.
- `02_WEBSITE_REQUIREMENTS.md` — routes, sections and interactions.
- `03_REFERENCE_LOCK.md` — the strict ECHO Studio visual matching procedure.
- `04_CONTENT_AND_DATA.md` — content rules and the Ethiopian-context demo data.
- `05_TECH_STACK_AND_DEPLOYMENT.md` — Next.js, Sanity, Web3Forms and Cloudflare Pages.
- `06_SEO_I18N_PERFORMANCE_TESTS.md` — multilingual, SEO, accessibility, performance and test gates.
- `HERO_3D_ROUND_2_HANDOFF.md` — preparation only; no Round 1 3D hero code.
- `content/demo-content.json` — structured content fixtures with English, Amharic and Afaan Oromoo values.
- `cms/sanity-schema-blueprint.ts` — CMS content type blueprint.
- `config/.env.example` — configuration key names; no secrets included.
- `assets/` — original generated placeholder images, logo, icon and three original demo audio loops; `OPTIONAL_STOCK_PHOTO_SOURCES.md` includes additional free-photo source links.
- `assets/previews/visual-assets-contact-sheet.jpg` — visual asset overview.

## Important

Do not claim the client’s real business identity, rates, reviews, catalogue, address, phone number, social profiles or equipment list. Keep all unverified details marked as sample/demo or use a clear configuration placeholder.
