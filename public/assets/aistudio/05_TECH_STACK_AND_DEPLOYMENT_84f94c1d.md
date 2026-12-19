# 05 — Technical Stack and Deployment

## Required stack
- **Next.js App Router** + React + TypeScript.
- Tailwind CSS for styling and design tokens.
- Lucide React for interface icons; social-brand logos may use Simple Icons or carefully authored SVGs.
- Framer Motion only for restrained non-hero microinteractions/reveals when consistent with the reference. GSAP is optional and must not be added without a specific need.
- Sanity CMS for editable content.
- Web3Forms for contact/session enquiries.
- Cloudflare Pages for static hosting.
- Playwright for browser/end-to-end checks; Vitest or equivalent for unit tests if needed.

**Do not use Vite.** Vite is an alternative bundler and is not part of this Next.js project. Do not create two front-end applications.

## Architecture
- Use the Next.js App Router and a clean `src/` structure.
- English is root (`/`); Amharic is `/am/`; Afaan Oromoo is `/om/`.
- Build all routes statically from Sanity at build time. Use `generateStaticParams()` for dynamic project/article slugs.
- Keep a typed local demo-content fallback so `npm run dev` and a production build can work without Sanity credentials.
- Use reusable components for the header, footer, locale switcher, cards, project filters, audio player, accordions, enquiry form and CTA sections.
- Keep content separate from UI components. Do not hard-code the same copy in many page files.
- Embed Sanity Studio as a separately deployed Studio project / Sanity-hosted Studio, not a dynamic route that breaks the static site export.
- No Next.js API routes, server actions or runtime SSR are required for this static site. Web3Forms receives the enquiry directly from the client form.

## Round 1 hero rule
Hero must be static. No 3D package, canvas, WebGL, shader, particle system, interactive camera, model viewer or hero animation. Do not install `three`, `@react-three/fiber`, `@react-three/drei` or related packages in Round 1. See `HERO_3D_ROUND_2_HANDOFF.md`.

## Cloudflare Pages static deployment
Use the official Next.js static export path because the website is static and CMS content is rebuilt at publish time:
- `next.config.ts`: `output: 'export'`, `trailingSlash: true` and `images.unoptimized: true` (use optimized local WebP assets; do not rely on a Next.js image optimization server).
- `npm run build` runs `next build` and outputs the static site to `out/`.
- Cloudflare Pages build command: `npx next build`.
- Cloudflare Pages output directory: `out`.
- Connect the Git repository to Cloudflare Pages and configure the production branch.
- Configure public site/CMS environment variables in the Cloudflare Pages project.
- Add a Sanity publish webhook that calls the Cloudflare Pages Deploy Hook so a CMS publish triggers a new static build.

Do not configure OpenNext/Workers for this first-round static site unless a genuine server-side requirement is added later. If Gemini chooses a runtime-only Next.js feature, it must first explain why static export is insufficient and must not silently break the Cloudflare Pages target.

## Required npm scripts
- `dev` — local Next development.
- `build` — production static export.
- `start` — only if required for local Next development; no runtime server in production export.
- `lint` — ESLint.
- `typecheck` — `tsc --noEmit`.
- `test` — unit tests.
- `test:e2e` — Playwright browser tests.
- `preview` — serve the `out/` directory locally or use `wrangler pages dev out`.

## Environment variables
Use `config/.env.example` as the contract. No secret values are included in this ZIP. The Web3Forms access key is a public form access token; do not place any Sanity write token or other secret in `NEXT_PUBLIC_*` variables. Sanity read-only public dataset access is acceptable for a public static build; private write token stays server/build environment only if needed.

## Key official references
- MotionSite ECHO Studio listing: https://motionsite.ai/templates/echo-studio
- Next.js static export: https://nextjs.org/docs/app/guides/static-exports
- Cloudflare Pages + Next.js static site: https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/
- Sanity + Next.js: https://www.sanity.io/docs/nextjs
- Sanity localization: https://www.sanity.io/docs/studio/localization
- Web3Forms API reference: https://docs.web3forms.com/getting-started/api-reference
- Web3Forms React integration: https://docs.web3forms.com/how-to-guides/js-frameworks/react-js/simple-react-contact-form
