# 02 — Website Requirements

## Routes and page content
Use a clear, shared header/footer and the same ECHO Studio design language on every page. English is the root/default locale. Amharic and Afaan Oromoo use `/am/` and `/om/` prefixes.

| Route | Required content and sections | Required interactions |
|---|---|---|
| `/` | Home: template-matched static hero; selected productions; services/capabilities; studio introduction; artist/genre feature; creative process; approved/demo-labelled testimonials; booking CTA; footer | CTAs, service links, project cards and audio previews |
| `/studio` | Studio story; approach; rooms and recording environment; equipment highlights only when verified; producer profile; working process; location context (Addis Ababa) | Image gallery/lightbox only if accessible; CTA to enquire |
| `/services` | Service overview and detail sections for full production, beat production, vocal/instrument recording, arrangement/composition, mixing & mastering, live recording, podcast/voice and audio post-production | Expand/collapse detail, enquiry CTA preselects service |
| `/work` | Portfolio/discography grid; project title, artist, genre, service, year, cover image; “selected work” intro | Filter by genre/service; playable original demo previews; reset filters; project detail links |
| `/work/[slug]` | Individual project story; brief, production role, credits, genre, release year, cover, track preview, related work | Accessible audio play/pause/seek/volume; related-project links |
| `/artists` | Fictional/demo artist roster; portrait, concise bio, genres, selected releases | Filter by genre; artist/project links; external links only when configured |
| `/journal` | Studio updates, production notes, artist education and local music culture articles | Search or tag filter; article links |
| `/journal/[slug]` | Full article, image, author, date, tags and related articles | Share links and back-to-journal link |
| `/contact` | Session enquiry form, contact details, city/location, booking expectations, FAQ teaser, icon-only social links | Form validation/submission; email and configured WhatsApp CTAs; success/error states |
| `/privacy` | Concise privacy policy explaining enquiry data handling and third-party Web3Forms processing | Internal navigation |
| not-found | Branded 404 with useful navigation back to Home, Work and Contact | Working links |

Generate all dynamic CMS routes at build time for static export. If no Sanity credentials exist, use the included demo content so every route still renders locally.

## Global header and footer
- Wordmark/logo links home.
- Navigation: Studio, Services, Work, Artists, Journal, Contact.
- One visually prominent “Book a Session” CTA.
- Locale control: EN / አማ / Afaan Oromoo (or concise labels suitable for available width).
- Mobile menu opens/closes, traps no focus incorrectly, closes on route selection and supports Escape.
- Footer includes a short studio statement, navigation, contact links and **social icons only** (no visible platform-name labels). Each icon needs an accessible `aria-label`, title and valid external destination.

## Homepage section logic
Use the **actual ECHO Studio section order and layout patterns** wherever they can be inspected. The following is the content inventory, not permission to replace the reference with a generic music-template arrangement. Map each content item into the template’s existing section patterns and preserve its hierarchy, spacing, proportions, card treatments, typography, decorative motifs and interaction style.

1. Static hero (copy, background image/media still, CTA; no 3D or animation in Round 1).
2. Featured projects / selected sound.
3. Services or capabilities.
4. Studio identity / approach.
5. Artists, genres or creative collaborators.
6. Production process / proof of craft.
7. Testimonials only if clearly labelled as demo until verified.
8. Booking / collaboration CTA and footer.

If the template has different section patterns/order, preserve the template rather than forcing this suggested sequence.

## Functional behaviour
- Project filters update visible cards and empty state; filters are keyboard accessible.
- Audio players use included original demo MP3s. No autoplay. Each player has a track name, play/pause, progress, elapsed/total time, keyboard accessibility and meaningful accessible labels. Pause other previews when a new one starts.
- FAQ accordions use buttons with `aria-expanded` and controlled panels.
- Mobile navigation works by touch, keyboard and screen reader.
- Enquiry form includes name, email, phone/WhatsApp (optional), artist/project name, requested service, genre/style, preferred date/time (optional), estimated budget (optional), message and privacy consent.
- Form validation is client-side with clear inline messages. On submit, show loading, success and failure states; never show success when the API returned an error.
- Web3Forms submission requires a configured access key. When not configured, show a clear local demo notice and keep a mailto/contact fallback. Do not silently discard a submission.
- WhatsApp CTA is shown only when a valid E.164 number is configured; otherwise direct it to `/contact#enquiry`.
- Social icons use actual configurable URLs; hide icons whose URL is empty. Do not render dummy `#` links.
- External links open safely with `rel="noopener noreferrer"`.
- Use visible focus indicators, semantic landmarks, descriptive image alt text and reduced-motion support.

## Content and visual rules
- Local context: Addis Ababa, Ethiopia; ETB currency if a price ever appears; Africa/Addis_Ababa timezone.
- Do not invent equipment models, awards, client rosters, exact studio address, booking availability, customer reviews or performance statistics.
- No lorem ipsum. Use the supplied sample content, label fictional material as demo in CMS/admin and replace before launch.
- Use the asset pack in `assets/`. All four photos are generated concept placeholders, not real client portraits. The audio loops are original synthetic preview loops and not finished client tracks.
