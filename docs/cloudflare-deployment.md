# Cloudflare Pages Deployment & Environment Variables

All credentials and third-party IDs are intentionally excluded from source code. Configure them securely in the Cloudflare Pages dashboard so Vite injects them at build time via `import.meta.env`.

## 1. Required Cloudflare Pages Environment Variables
Navigate to **Workers & Pages → Your Project → Settings → Environment variables** and add:

- `VITE_SANITY_PROJECT_ID` — Your Sanity project ID (read-only public dataset access)
- `VITE_SANITY_DATASET` — Your Sanity dataset name (e.g. `production`)
- `VITE_WEB3FORMS_ACCESS_KEY` — Your Web3Forms public access key (enables live form submissions)

Optional public settings:
- `VITE_SITE_URL` — Final production URL (e.g. `https://zemasoundlab.com`) for canonical & `hreflang` URLs
- `VITE_STUDIO_NAME` — Studio display name
- `VITE_CONTACT_EMAIL` — Recipient email shown in contact/footer fallback links
- `VITE_WHATSAPP_NUMBER` — Digits only with country code (e.g. `2519XXXXXXXX`); leave empty to hide WhatsApp links
- `VITE_INSTAGRAM_URL`, `VITE_YOUTUBE_URL`, `VITE_TIKTOK_URL`, `VITE_SPOTIFY_URL`, `VITE_SOUNDCLOUD_URL` — Social icons stay hidden when blank

## 2. Build Settings
- **Framework preset**: Vite (React)
- **Build command**: `npm run build`
- **Build output directory**: `dist`

Deep links such as `/about`, `/services`, `/work/addis-afterglow`, `/am/`, `/om/`, and the Sanity CMS workspace at `/studio` are supported automatically via `wrangler.jsonc` (`"not_found_handling": "single-page-application"`), which works cleanly on Cloudflare Workers Static Assets without needing a `_redirects` file.

## 3. Sanity CMS Studio Setup (`/studio`)
Sanity Studio is embedded directly at:
`https://music-producer-website.gurmesateklemariam.workers.dev/studio`

1. Open your Sanity dashboard (`https://www.sanity.io/manage`) → select your project → **API → CORS origins**.
2. Add origin: `https://music-producer-website.gurmesateklemariam.workers.dev`
3. Check **Allow credentials** and save (required for Studio login).
4. Ensure `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET` are set in Cloudflare Worker build variables, then redeploy.
5. The public "About the Studio" page is served at `/about` (linked from the "Studio" nav item) so `/studio` is dedicated exclusively to Sanity CMS.

## 4. Security Notes
- Never commit `.env` files or write tokens to Git.
- Never expose a Sanity write token with a `VITE_` prefix; only public read-only dataset queries are made from the browser.
- When `VITE_SANITY_PROJECT_ID` / `VITE_SANITY_DATASET` are not yet set, the app seamlessly displays the bundled demo dataset without crashing.
- When `VITE_WEB3FORMS_ACCESS_KEY` is not yet set, the enquiry form displays an honest configuration notice with a `mailto:` draft fallback rather than faking delivery.
