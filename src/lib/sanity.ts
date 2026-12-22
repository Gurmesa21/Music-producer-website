import { SiteContent } from '../types/content';
import { demoContent } from '../data/demoContent';
import { envConfig, isSanityConfigured } from './env';

// Fetches published content from Sanity's public CDN API using environment
// variables supplied at build time via Cloudflare Pages (VITE_SANITY_PROJECT_ID
// and VITE_SANITY_DATASET). Falls back gracefully to local demoContent whenever
// credentials are not configured or a request fails.

interface SanityRawPayload {
  settings?: {
    name?: string;
    tagline?: { en?: string; am?: string; om?: string };
    heroHeadline?: { en?: string; am?: string; om?: string };
    heroBody?: { en?: string; am?: string; om?: string };
    email?: string;
    whatsappE164?: string;
    locationLabel?: string;
  };
  services?: Array<{
    slug?: string;
    title?: { en?: string; am?: string; om?: string };
    description?: { en?: string; am?: string; om?: string };
    featured?: boolean;
    imageUrl?: string;
  }>;
  projects?: Array<{
    slug?: string;
    title?: string;
    artist?: string;
    genre?: string;
    year?: number;
    services?: string[];
    credits?: string;
    description?: { en?: string; am?: string; om?: string };
    coverUrl?: string;
    audioUrl?: string;
    demo?: boolean;
  }>;
  artists?: Array<{
    slug?: string;
    name?: string;
    role?: { en?: string; am?: string; om?: string };
    genres?: string[];
    bio?: { en?: string; am?: string; om?: string };
    portraitUrl?: string;
    demo?: boolean;
  }>;
  faqs?: Array<{
    _id?: string;
    question?: { en?: string; am?: string; om?: string };
    answer?: { en?: string; am?: string; om?: string };
  }>;
  testimonials?: Array<{
    _id?: string;
    name?: string;
    role?: string;
    quote?: { en?: string; am?: string; om?: string };
    verified?: boolean;
    demo?: boolean;
  }>;
  journal?: Array<{
    slug?: string;
    title?: { en?: string; am?: string; om?: string };
    excerpt?: { en?: string; am?: string; om?: string };
    body?: Array<{ en?: string; am?: string; om?: string }>;
    category?: string;
    author?: string;
    date?: string;
    readMinutes?: number;
    coverUrl?: string;
    demo?: boolean;
  }>;
}

const GROQ_QUERY = `{
  "settings": *[_type == "siteSettings"][0]{
    name, tagline, heroHeadline, heroBody, email, whatsappE164, locationLabel
  },
  "services": *[_type == "service"] | order(order asc) {
    "slug": slug.current, title, description, featured, "imageUrl": image.asset->url
  },
  "projects": *[_type == "project"] | order(year desc) {
    "slug": slug.current, title, artist, genre, year, services, credits, description, brief,
    "coverUrl": cover.asset->url, "audioUrl": audioPreview.asset->url, demo
  },
  "artists": *[_type == "artist"] | order(name asc) {
    "slug": slug.current, name, role, genres, bio, "portraitUrl": portrait.asset->url, demo
  },
  "faqs": *[_type == "faqItem"] | order(order asc) {
    _id, question, answer
  },
  "testimonials": *[_type == "testimonial" && verified == true] {
    _id, name, role, quote, verified, demo
  },
  "journal": *[_type == "journalPost"] | order(date desc) {
    "slug": slug.current, title, excerpt, body, category, author, date, readMinutes,
    "coverUrl": cover.asset->url, demo
  }
}`;

function mergeLocalized(
  incoming: { en?: string; am?: string; om?: string } | undefined,
  fallback: { en: string; am: string; om: string },
) {
  return {
    en: incoming?.en || fallback.en,
    am: incoming?.am || fallback.am,
    om: incoming?.om || fallback.om,
  };
}

export async function loadSiteContent(): Promise<SiteContent> {
  if (!isSanityConfigured) {
    return demoContent;
  }

  const endpoint = `https://${envConfig.sanityProjectId}.apicdn.sanity.io/v${envConfig.sanityApiVersion}/data/query/${envConfig.sanityDataset}?query=${encodeURIComponent(GROQ_QUERY)}`;

  try {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5000);
    const res = await fetch(endpoint, { signal: controller.signal });
    window.clearTimeout(timeout);

    if (!res.ok) {
      return demoContent;
    }

    const json = (await res.json()) as { result?: SanityRawPayload };
    const result = json?.result;
    if (!result) return demoContent;

    const hasAnyRecords =
      Boolean(result.settings) ||
      Boolean(result.services?.length) ||
      Boolean(result.projects?.length);

    if (!hasAnyRecords) {
      return demoContent;
    }

    return {
      ...demoContent,
      demoOnly: false,
      source: 'sanity',
      brand: {
        ...demoContent.brand,
        name: result.settings?.name || demoContent.brand.name,
        tagline: mergeLocalized(result.settings?.tagline, demoContent.brand.tagline),
        heroHeadline: mergeLocalized(
          result.settings?.heroHeadline,
          demoContent.brand.heroHeadline,
        ),
        heroBody: mergeLocalized(result.settings?.heroBody, demoContent.brand.heroBody),
        location: {
          ...demoContent.brand.location,
          label: result.settings?.locationLabel || demoContent.brand.location.label,
        },
        contact: {
          ...demoContent.brand.contact,
          email: result.settings?.email || demoContent.brand.contact.email,
          whatsappE164: result.settings?.whatsappE164 || demoContent.brand.contact.whatsappE164,
        },
      },
      services:
        result.services && result.services.length > 0
          ? result.services.map((s, idx) => {
              const fb = demoContent.services[idx] || demoContent.services[0];
              return {
                slug: s.slug || fb.slug,
                title: mergeLocalized(s.title, fb.title),
                description: mergeLocalized(s.description, fb.description),
                deliverables: fb.deliverables,
                image: s.imageUrl || fb.image,
                featured: typeof s.featured === 'boolean' ? s.featured : fb.featured,
              };
            })
          : demoContent.services,
      projects:
        result.projects && result.projects.length > 0
          ? result.projects.map((p, idx) => {
              const fb = demoContent.projects[idx] || demoContent.projects[0];
              return {
                slug: p.slug || fb.slug,
                title: p.title || fb.title,
                artist: p.artist || fb.artist,
                genre: p.genre || fb.genre,
                year: p.year || fb.year,
                services: p.services?.length ? p.services : fb.services,
                credits: p.credits || fb.credits,
                description: mergeLocalized(p.description, fb.description),
                brief: fb.brief,
                cover: p.coverUrl || fb.cover,
                audio: p.audioUrl || fb.audio,
                durationHint: fb.durationHint,
                demo: Boolean(p.demo),
              };
            })
          : demoContent.projects,
      artists:
        result.artists && result.artists.length > 0
          ? result.artists.map((a, idx) => {
              const fb = demoContent.artists[idx] || demoContent.artists[0];
              return {
                slug: a.slug || fb.slug,
                name: a.name || fb.name,
                role: mergeLocalized(a.role, fb.role),
                genres: a.genres?.length ? a.genres : fb.genres,
                portrait: a.portraitUrl || fb.portrait,
                bio: mergeLocalized(a.bio, fb.bio),
                releaseSlugs: fb.releaseSlugs,
                demo: Boolean(a.demo),
              };
            })
          : demoContent.artists,
      faqs:
        result.faqs && result.faqs.length > 0
          ? result.faqs.map((f, idx) => {
              const fb = demoContent.faqs[idx] || demoContent.faqs[0];
              return {
                id: f._id || fb.id,
                question: mergeLocalized(f.question, fb.question),
                answer: mergeLocalized(f.answer, fb.answer),
              };
            })
          : demoContent.faqs,
      testimonials:
        result.testimonials && result.testimonials.length > 0
          ? result.testimonials.map((item) => ({
              id: item._id || item.name || 'verified-item',
              name: item.name || 'Artist',
              role: item.role || 'Collaborator',
              quote: mergeLocalized(item.quote, demoContent.testimonials[0].quote),
              verified: true,
              demo: false,
            }))
          : demoContent.testimonials,
      journal:
        result.journal && result.journal.length > 0
          ? result.journal.map((post, idx) => {
              const fb = demoContent.journal[idx] || demoContent.journal[0];
              return {
                slug: post.slug || fb.slug,
                title: mergeLocalized(post.title, fb.title),
                excerpt: mergeLocalized(post.excerpt, fb.excerpt),
                body:
                  post.body && post.body.length > 0
                    ? post.body.map((para, pIdx) =>
                        mergeLocalized(para, fb.body[pIdx] || fb.body[0]),
                      )
                    : fb.body,
                category: post.category || fb.category,
                author: post.author || fb.author,
                date: post.date || fb.date,
                readMinutes: post.readMinutes || fb.readMinutes,
                cover: post.coverUrl || fb.cover,
                demo: Boolean(post.demo),
              };
            })
          : demoContent.journal,
    };
  } catch {
    return demoContent;
  }
}
