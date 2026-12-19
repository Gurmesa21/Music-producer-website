# 01 — Project Brief

## Project
**ZEMA SOUND LAB** — a fictional Addis Ababa music production and recording studio used as realistic demo content. Replace the brand and client data when the real studio is confirmed.

## Purpose
Create a premium digital presence for an Ethiopian music producer / studio that introduces its sound, presents selected productions, explains studio services, builds trust with artists and labels, and converts visitors into recording, production and collaboration enquiries.

## Objectives
- Make the studio feel distinctive, established, creatively ambitious and technically credible.
- Present contemporary Ethiopian music identity without reducing it to clichés: allow modern pop, hip-hop, Afro-fusion, Ethio-jazz, gospel, Afaan Oromoo music, traditional instruments, podcasts and commercial audio to coexist.
- Showcase work through clear project stories and playable, permission-safe audio previews.
- Make it easy to enquire or request a session from a phone.
- Let the studio owner update copy, projects, services, artists, journal posts, FAQs and multilingual content through Sanity CMS.
- Support English (default), Amharic and Afaan Oromoo.
- Ship as a fast static Next.js website on Cloudflare Pages.

## Primary audiences
- Ethiopian singers, songwriters, instrumentalists, bands and independent artists.
- Producers, composers, labels, managers and event organizers.
- Churches, cultural organizations, agencies and brands needing original audio or sound production.
- Diaspora artists and international collaborators seeking a production partner in Ethiopia.
- Podcasters and video teams needing recording, mixing or post-production.

## Main conversion actions
1. **Book a Session** → contact/enquiry form.
2. **Listen to Selected Work** → portfolio with playable audio previews.
3. **Explore Services** → service detail and enquiry CTA.
4. **WhatsApp Enquiry** → configured WhatsApp link; if no real number is set, route to the contact form instead of showing a dead link.

## Brand voice
Confident, precise, warm, collaborative, culturally grounded and internationally fluent. Avoid exaggerated claims such as “Ethiopia’s number one studio”, unverified award counts, fake clients, inflated statistics or generic AI marketing language.

## Core positioning line
“Rooted in Ethiopian rhythm. Shaped for the world.”

## Demo homepage headline
“Your sound, shaped with intention.”

## Success criteria
- The ECHO Studio visual reference is recognizably preserved across all routes.
- Every listed route has finished page content, consistent layout and working navigation.
- Portfolio filters and sample audio players work.
- All enquiry fields validate and the form integrates with Web3Forms after a valid key is configured.
- English, Amharic and Afaan Oromoo navigation/content switching works without broken layout.
- Sanity CMS content drives editable pages and demo fixtures provide a complete local preview before credentials are supplied.
- `npm run build` succeeds, static output is generated, responsive tests pass, and Cloudflare Pages deployment instructions are verified.
- Hero remains static in Round 1; its interface is prepared for a later 3D implementation.
