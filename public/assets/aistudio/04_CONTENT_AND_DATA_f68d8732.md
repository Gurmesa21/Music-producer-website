# 04 — Content, Demo Data and Media

## Demo identity
- Studio: **ZEMA SOUND LAB** (fictional concept only).
- Location: Bole area, Addis Ababa, Ethiopia (general demo location only; no exact address is supplied).
- Positioning: “Rooted in Ethiopian rhythm. Shaped for the world.”
- Core headline: “Your sound, shaped with intention.”
- Contact values in the CMS/JSON are demo placeholders. Replace before publishing.

## Editorial direction
Use confident, natural language that sounds like a skilled Ethiopian producer/studio speaking to artists. Refer to Ethiopian and regional music scenes with specificity but without clichés. Possible styles include contemporary Ethiopian pop, Ethio-jazz textures, Afro-fusion, hip-hop, gospel, Afaan Oromoo pop, acoustic sessions, traditional-instrument tracking, podcast/voice and commercial audio. Do not assume the studio specializes in every genre; the sample content is a demo menu that the owner can edit.

## Required content records
The included `content/demo-content.json` provides sample content for:
- Localized global navigation and core CTA labels.
- Studio name, tagline and contact placeholders.
- Service cards and descriptions.
- Three fictional portfolio projects and audio preview paths.
- Three fictional artist profiles.
- Demo testimonials clearly marked as unverified.
- FAQ entries and SEO title/description examples in English, Amharic and Afaan Oromoo.

Build every CMS-driven page so the sample fixtures render even before Sanity environment variables are configured. Do not leave a page blank because CMS credentials are missing.

## Media supplied
- `assets/images/studio-control-room.webp` — studio/home visual.
- `assets/images/producer-portrait.webp` — demo producer portrait.
- `assets/images/vocalist-session.webp` — vocal session visual.
- `assets/images/krar-fusion-session.webp` — traditional-string / modern-studio visual.
- `assets/zema-wordmark.svg` and `assets/favicon.svg` — editable concept logo.
- `assets/audio/addis-afterglow-demo.mp3`, `blue-nile-pulse-demo.mp3`, `bole-lights-demo.mp3` — original synthetic demo loops for working audio players.
- `assets/previews/visual-assets-contact-sheet.jpg` — overview image.

The image assets were generated for this build kit. They are **not photographs of the actual client, studio, artists or equipment**. Replace them with client-approved photography and confirm any model/property releases needed for the final site.

The MP3 loops are original synthetic demonstration audio, not released songs or real artist masters. Keep them identified as demo previews or replace them with audio the client has permission to publish. Never insert copyrighted commercial songs as sample tracks.

## Amharic and Afaan Oromoo
The JSON includes starter translations to demonstrate the language switch and content structure. Have a fluent Amharic and Afaan Oromoo speaker review every user-facing translation before public launch, especially service descriptions, legal copy, booking terms and SEO metadata. Do not machine-translate and publish unreviewed legal/privacy copy.

## Contact and links
Never invent a live email address, WhatsApp number or social profile. Use configuration values from `.env` / site settings. If a destination is not configured, route the user to the enquiry form or hide the social icon. No broken `#` links.
