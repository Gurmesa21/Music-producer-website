# 06 — SEO, Localization, Performance and Testing

## SEO essentials
- Unique page title and meta description for every route and locale.
- Canonical URL for every indexable page.
- `hreflang` alternates for English (`en`), Amharic (`am`) and Afaan Oromoo (`om`), plus `x-default` to the English root.
- Open Graph and Twitter card metadata using the page/project image.
- Generate `sitemap.xml` and `robots.txt`; include all published static routes and exclude unpublished/draft content.
- Use descriptive file names, sensible image alt text and clean slugs.
- Add JSON-LD where accurate: `Organization` / `ProfessionalService`, `Service`, `Article` and relevant `BreadcrumbList`. Do not invent opening hours, ratings, reviews, address coordinates, awards or customer counts.
- Use localized titles/descriptions; do not duplicate English metadata across all languages once translations are reviewed.

## Localization
- English (`en`) is the default and uses `/`.
- Amharic (`am`) uses `/am/`.
- Afaan Oromoo (`om`) uses `/om/`.
- Locale control should switch the current page to the matching locale route when that translated page exists; otherwise send to that locale’s nearest relevant route/home and provide a sensible English content fallback.
- Keep selected locale in the URL; do not rely only on localStorage.
- Use correct fonts with Geez/Ethiopic coverage and readable Afaan Oromoo Latin text. Verify the font renders Ethiopic glyphs; do not assume the Latin headline font supports it.
- Ensure long Amharic labels/headlines wrap naturally, cards expand in height and buttons do not clip.
- Set document `lang` correctly for each route. Use `dir="ltr"` for all three languages unless actual localized content requires otherwise.
- Language control and essential navigation must be translated, not just the hero headline.
- Have human reviewers proofread Amharic and Afaan Oromoo content before launch.

## Responsive requirements
Test at minimum 360px, 390px, 768px, 1024px and 1440px widths.
- Mobile-first layouts, touch targets at least 44×44 CSS px, no horizontal overflow.
- Desktop grid and hero composition should preserve the ECHO Studio reference hierarchy.
- Tablet should have a deliberate intermediate layout, not just scaled desktop.
- Navigation, image crops, project cards, audio controls, form fields and language selector must remain usable on narrow screens.
- Avoid hover-only functionality; provide touch and keyboard equivalents.

## Performance and accessibility
- Use local WebP images with responsive sizes and lazy-load below-the-fold media.
- Preload only the actual above-the-fold image/font that materially helps LCP.
- No video or autoplay sound in the hero. No 3D hero in Round 1.
- Avoid huge client bundles; prefer server components for static content and small client components only for interactions.
- Defer non-essential scripts, minimize third-party embeds and avoid loading full audio files before play.
- Target Core Web Vitals: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 under representative mobile conditions.
- Respect `prefers-reduced-motion`; ensure motion is not necessary to understand content.
- Use semantic headings, landmarks, keyboard support, focus states, alt text and contrast that meets WCAG AA for normal text.

## Required verification
Run and fix, not merely list:
1. Dependency installation from a clean checkout.
2. `npm run lint`.
3. `npm run typecheck`.
4. `npm run test`.
5. `npm run build` and confirm `out/` is generated.
6. Playwright E2E: all routes load; navigation links work; mobile menu opens/closes; locale switching works; project filters work; audio can play/pause/seek; FAQ expands; required form validation works; configured/unconfigured Web3Forms states are clear; social icons do not point to `#`.
7. Responsive screenshots at 360/390/768/1024/1440 widths, check for horizontal overflow and clipping.
8. Accessibility smoke test (axe or equivalent) and keyboard-only navigation of global controls.
9. Check page metadata, canonical, hreflang, sitemap and robots output.
10. Preview the built `out/` directory with a static server / `wrangler pages dev out` and test deep links.

Deliver a short final QA report with commands actually run, pass/fail results, known limitations and exact steps to configure Sanity, Web3Forms, contact data and Cloudflare Pages.
