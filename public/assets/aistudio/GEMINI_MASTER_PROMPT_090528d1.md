# GEMINI AI STUDIO — MASTER IMPLEMENTATION PROMPT

You are acting as a senior creative director, product designer, Next.js engineer and QA lead. Build a complete, polished, production-ready music producer / recording studio website. You must use the supplied ZIP as the project specification and asset library. Do not merely audit it or return a plan: implement the complete working website, test it, refine it and package the finished source project.

## 0. MANDATORY TEMPLATE — OPEN THIS FIRST

**Primary UI reference (must inspect before designing):**
https://motionsite.ai/templates/echo-studio?utm_source=chatgpt.com

This reference is not optional. The user has previously received generic websites when the AI ignored the provided template. Do not repeat that failure.

Before writing UI code:
1. Open the exact ECHO Studio URL in your available browser/preview environment.
2. Inspect the rendered reference at desktop and mobile widths and scroll the full page.
3. Record the actual header, hero composition, section order, grid, type scale, spacing, background/accent colours, glassmorphism, card shapes, image treatments, buttons, hover/scroll details, footer and responsive changes.
4. Create `docs/reference-audit.md` in the generated app with real observations. Do not claim you viewed parts that were inaccessible.
5. Use that actual structure as the visual source of truth. Adapt the component content to a music studio; do not replace it with a generic recording-studio template.

The public listing describes ECHO Studio as a dark, vibrant, responsive creative-agency design with glassmorphism, smooth animations and interactive elements. It lists React, TypeScript, Tailwind CSS, Framer Motion, GSAP and Lucide React. If the full preview is inaccessible, state that limitation honestly in the audit and follow the verified description plus `03_REFERENCE_LOCK.md`. Do not invent exact template colours, fonts or hidden sections.

**Hard design rule:** The finished website must look recognizably based on ECHO Studio’s layout and visual grammar. Preserve its real composition, hierarchy, typography, spacing, contrast, glass treatment, cards, image proportions, CTA patterns and mobile behaviour. Re-map its structure to music production content. Do not create a familiar generic dark music template with a random purple gradient, neon equalizer, vinyl record, waveform hero, centered headline and unrelated service cards. Do not silently switch to a different template or aesthetic. All routes must share one consistent reference-derived design system.

Do not reuse proprietary source code or unlicensed MotionSite assets. Rebuild the visual patterns in the new Next.js project and use the original supplied media assets.

## 1. READ THE WHOLE BUILD KIT

Read these files before coding:
- `START_HERE.md`
- `01_PROJECT_BRIEF.md`
- `02_WEBSITE_REQUIREMENTS.md`
- `03_REFERENCE_LOCK.md`
- `04_CONTENT_AND_DATA.md`
- `05_TECH_STACK_AND_DEPLOYMENT.md`
- `06_SEO_I18N_PERFORMANCE_TESTS.md`
- `HERO_3D_ROUND_2_HANDOFF.md`
- `content/demo-content.json`
- `cms/sanity-schema-blueprint.ts`
- `config/.env.example`
- asset usage notes and every file in `assets/`

Use the provided images, logo, icon and audio files as the actual local assets in the application. Copy image assets into `public/images/`, audio into `public/audio/`, the wordmark into `public/brand/` and the favicon into the application’s favicon location. Do not merely reference assets in documentation. Do not use Lorem Ipsum.

## 2. PROJECT IDENTITY / MARKET CONTEXT

Use **ZEMA SOUND LAB** as the fictional demo brand until the real client data is supplied. It represents a premium music production studio in Addis Ababa, Ethiopia. Make the website feel internationally competitive while retaining an authentic Ethiopian creative context.

Content should reflect local and regional musical breadth—contemporary Ethiopian pop, Ethio-jazz textures, Afro-fusion, hip-hop, gospel, Afaan Oromoo music, acoustic/live recordings, traditional-instrument tracking, podcasts and commercial audio where appropriate. Do not overuse cultural symbols or make assumptions about the studio’s real equipment, clients or expertise.

Use realistic Ethiopian sample content from the JSON: local context, Addis Ababa, appropriate local artist/project naming, sample genres and ETB only if pricing is displayed. Demo artist names, releases and testimonials are fictional. Label them as demo in the CMS/sample data and never present fictional testimonials, awards, customer counts or equipment claims as verified facts.

The content and UI must support **English (default), Amharic and Afaan Oromoo**. Starter translations are provided; structure the CMS and UI correctly and mark human review as required before launch.

## 3. FIRST-ROUND SCOPE — COMPLETE THE SITE, NOT THE 3D HERO

This is **Round 1**. Deliver all pages, sections, responsive layouts, real page interactions, Sanity CMS integration, Web3Forms contact form, SEO, localization, testing and Cloudflare Pages deployment setup.

**ABSOLUTE HERO RESTRICTION:** Do not implement the interactive 3D hero in Round 1. Do not install or use Three.js, React Three Fiber, Drei, WebGL, shaders, canvas 3D scenes, particles, animated 3D objects, cursor-following hero elements, scroll-driven camera motion, parallax hero animation or a fake 3D placeholder. Do not start Round 2 early.

Build the hero as a clean **static** composition using supplied studio imagery and template-matched typography/layout. Keep all hero copy and CTA as real HTML. Isolate the hero component and prepare a stable media mount boundary plus a short `docs/hero-3d-integration-notes.md` for a later replacement. Use the supplied studio control-room image as a static fallback/poster. Normal accessible page interactions and restrained non-hero microinteractions are allowed.

Do not add Three/R3F dependencies in this first round. The owner will supply 3D assets and a separate prompt for Round 2.

## 4. TECHNICAL STACK — NO SUBSTITUTIONS

- Next.js App Router + React + **TypeScript**.
- Tailwind CSS.
- Lucide React for interface icons; use Simple Icons or inline SVG for social brand icons where needed.
- Framer Motion only for restrained non-hero motion consistent with the reference; do not add heavy animation libraries without need.
- Sanity CMS for editable content.
- Web3Forms for contact/session enquiries.
- Cloudflare Pages static export for hosting.
- Playwright for browser/E2E testing, plus unit tests where useful.

Do not use Vite. Do not create a separate Vite app. Do not replace Next.js with plain React, HTML-only, WordPress, Webflow or another framework. Do not use TypeScript for only some folders and JavaScript for others; use one coherent TypeScript project.

## 5. ROUTES AND REQUIRED CONTENT

Implement every route below with full content, template-derived section layout, navigation and working interactions. English root pages use no `/en` prefix; Amharic pages use `/am/`; Afaan Oromoo pages use `/om/`.

- `/` — Home.
- `/studio` — studio/about and producer story.
- `/services` — service overview and full details.
- `/work` — portfolio/discography with filters and playable previews.
- `/work/[slug]` — individual project detail pages.
- `/artists` — artist roster with genre filters.
- `/journal` — studio journal / articles.
- `/journal/[slug]` — article detail.
- `/contact` — enquiry/booking page.
- `/privacy` — privacy policy.
- branded 404 / not-found page.

For Sanity-driven slugs, generate every static route during build with `generateStaticParams()`. Provide a demo-content fallback so all routes work before CMS credentials exist.

Use the homepage content inventory in `02_WEBSITE_REQUIREMENTS.md` but always preserve the actual ECHO Studio section order and component patterns wherever available. Do not force a generic sequence over the reference.

## 6. REQUIRED FUNCTIONALITY

- Responsive header and working mobile navigation; route links, booking CTA and locale selector.
- Locale selector switches the current route when a translation exists and falls back sensibly if it does not.
- Project/discography filters by genre and/or service; correct empty/reset states.
- Functional audio previews using the three supplied original MP3 loops. Each player supports play/pause, seek/progress, elapsed/total time and accessible keyboard controls. No autoplay. Pause the other preview if a different one starts.
- Artist cards, project detail links, journal list/detail links, service CTAs.
- FAQ accordion with keyboard and screen-reader state.
- Contact form with client-side validation, loading state, success and error feedback, and Web3Forms API integration. Do not report success if the API response fails.
- Include a hidden honeypot field. Use a configured Web3Forms key from environment; when no key exists, clearly show demo/configuration state and a mailto/contact fallback rather than pretending the form was delivered.
- WhatsApp CTA only when a valid configured number exists; otherwise route to the enquiry form.
- Social icons only (no visible platform-name text), each with a valid configured URL, accessible label and safe external-link attributes. Hide icons with empty URL; never use `href="#"`.
- Keyboard focus, Escape close, touch-friendly navigation and reduced-motion support.

## 7. CMS / CONTENT MANAGEMENT

Integrate Sanity for these content types:
- Site settings (studio name, tagline, logo, email, WhatsApp, location, social URLs, business hours if confirmed, SEO defaults).
- Home page content.
- Service.
- Project / release / portfolio case study (artist, cover, genre, year, service, credits, audio preview, body, featured status).
- Artist profile.
- Testimonial (must have explicit approval/verified status; demo testimonials stay unpublished or visibly demo).
- Journal post.
- FAQ item.

Every localized text field must support `en`, `am`, `om`. Provide CMS previews/help text, slug, image alt text, ordering, publish/featured flags and references. Use `cms/sanity-schema-blueprint.ts` as the starting schema blueprint. Dynamic content must be fetched from Sanity at build time; if no valid project ID is present, render `content/demo-content.json` without crashing.

The Sanity Studio should be deployable separately (e.g. Sanity-hosted Studio). Do not mount a runtime Studio route that breaks static export. Explain how a Sanity publish webhook triggers a Cloudflare Pages rebuild.

## 8. CONTACT AND WEB3FORMS

Fields: name, email, phone/WhatsApp (optional), artist/project name, requested service, genre/style, preferred date/time (optional), budget range (optional), message and privacy consent. Include accessible errors, loading, success and failure states, spam honeypot and basic rate/duplicate-submit protection in the UI. Submit to Web3Forms via its documented endpoint using the access key from `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`.

Do not invent the client’s real email address, phone/WhatsApp number, social handles, exact street address or map coordinates. Use obvious demo placeholders from the kit and make every value centrally configurable. Any blank social URL should hide its icon. Use configured contact values from site settings/environment.

## 9. VISUAL ASSETS AND CONTENT

Use the included files in `assets/`:
- studio-control-room.webp
- producer-portrait.webp
- vocalist-session.webp
- krar-fusion-session.webp
- zema-wordmark.svg and favicon.svg
- addis-afterglow-demo.mp3, blue-nile-pulse-demo.mp3 and bole-lights-demo.mp3

These images are AI-generated concept placeholders, not real client or stock portraits. The audio files are original synthetic demo loops. Keep sample labels clear and make it easy to replace media in Sanity. Do not insert unlicensed commercial music or images.

## 10. MULTILINGUAL REQUIREMENTS

- English default at `/`.
- Amharic at `/am/`.
- Afaan Oromoo at `/om/`.
- Localize all major navigation, CTAs, form labels/errors, service content, project descriptions, FAQ and SEO metadata—not just the hero.
- Ensure Amharic glyph support and correct line wrapping; test buttons/cards with longest translations.
- Set `<html lang>` correctly and include canonical plus `hreflang` alternates.
- Keep route structure accessible and consistent. Do not force browser-language redirects that prevent access to English.
- Starter translations require a fluent-speaker review before public release.

## 11. SEO, RESPONSIVE DESIGN AND PERFORMANCE

Implement per-route/page titles, meta descriptions, Open Graph/Twitter metadata, canonical URLs, sitemap.xml, robots.txt, descriptive slugs/alt text, localized metadata, `hreflang`, and accurate JSON-LD (`Organization`/`ProfessionalService`, `Service`, `Article`, `BreadcrumbList` where appropriate). Never invent awards, ratings, opening hours, street addresses or business statistics.

Mobile-first. Verify 360, 390, 768, 1024 and 1440 widths. No horizontal overflow. Use 44px minimum touch targets, optimized local WebP images, lazy loading below the fold, no autoplay, small client bundles and reduced-motion support. Aim for LCP ≤ 2.5s, INP ≤ 200ms and CLS ≤ 0.1 under representative mobile testing.

## 12. CLOUDFLARE PAGES DEPLOYMENT

This is a static website with Sanity build-time content and a client-side Web3Forms submission. Configure Next.js static export (`output: 'export'`) with `images.unoptimized: true`. Build output must be `out/`.

Cloudflare Pages:
- Build command: `npx next build`
- Build output directory: `out`
- Connect the repository and set environment variables.
- Add a Sanity publish webhook to trigger the Cloudflare Pages Deploy Hook.
- Verify direct deep-link loads on the static build.

Do not introduce Next.js SSR/API routes/server actions unless the requirement demonstrably changes. Do not silently select a Workers/SSR architecture when the stated target is static Pages.

## 13. TEST, REFINE AND DELIVER

Do the work and run the commands; do not simply write a list of intended tests.

1. Create the full Next.js project structure and install dependencies.
2. Implement every route, component, interaction, CMS integration, form and asset use.
3. Run lint, TypeScript check, unit tests and production build; fix all errors.
4. Run Playwright across desktop and mobile: navigation, mobile menu, locale routes, filters, audio player, FAQ, form validation/configured/unconfigured states and every page route.
5. Test 360/390/768/1024/1440 screenshots, keyboard navigation and an accessibility smoke test.
6. Verify SEO metadata, sitemap, robots, canonical and `hreflang`.
7. Preview the actual generated `out/` folder and confirm deep links work.
8. Compare screenshots with the ECHO Studio reference and refine typography, spacing, cards, section composition, background, glass effects and footer to match it closely.

Deliver:
- The complete, runnable Next.js source project (not only screenshots, HTML, a design mockup or a partial prototype).
- All assets copied into the project and referenced locally where appropriate.
- README with exact install, run, test, CMS setup, Web3Forms configuration and Cloudflare Pages deployment steps.
- `.env.example` with no real secrets.
- Sanity schema and demo-content fallback.
- `docs/reference-audit.md`, `docs/hero-3d-integration-notes.md` and `docs/qa-report.md`.
- A ZIP of the complete project, with source, dependencies manifest and lockfile, tests and assets.

Do not mark the work complete until every required route renders, primary interactions work, tests/build have been run and the complete project ZIP is produced. Report what was actually tested and any remaining blocker honestly.
