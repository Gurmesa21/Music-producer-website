# Sanity CMS Setup Notes

1. Create a Sanity project and a production dataset.
2. Copy/adapt `sanity-schema-blueprint.ts` into the Studio's `schemaTypes` and configure `schema.types` with `schemaTypes`.
3. Deploy the Studio separately (Sanity-hosted Studio is suitable). Do not add a server-rendered Studio route to the static Next.js export.
4. Set `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` and `NEXT_PUBLIC_SANITY_API_VERSION` in the website's build environment.
5. Query only published documents at static build time. `demo-content.json` must remain the local/build fallback when CMS configuration is missing.
6. For public builds, use a public read-only dataset or a build-time read token stored as a non-public environment variable. Never include write tokens in client bundles.
7. Add a Sanity webhook for published content changes and point it to the Cloudflare Pages Deploy Hook. This rebuilds the static pages from the latest CMS data.
8. Keep demo testimonials unpublished or explicitly marked as demo. Require the editor to set `verified` and `published` before a testimonial appears publicly.

All text objects use `en`, `am` and `om`. The frontend should use the current route locale and fall back to English only when a translation is empty. A fluent reviewer should proofread Amharic and Afaan Oromoo before production.
