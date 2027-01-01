import { Locale, SiteContent } from '../types/content';
import { ParsedRoute, buildPath } from './router';
import { getCanonicalBaseUrl } from './env';
import { t } from '../data/demoContent';

function upsertMeta(selector: string, attr: 'content' | 'href', value: string, create?: () => HTMLElement) {
  let el = document.querySelector(selector);
  if (!el && create) {
    el = create();
    document.head.appendChild(el);
  }
  if (el) {
    el.setAttribute(attr, value);
  }
}

export function updateDocumentSeo(parsed: ParsedRoute, content: SiteContent) {
  const { locale, route, slug, basePath } = parsed;
  document.documentElement.lang = locale;
  document.documentElement.dir = 'ltr';

  const brandName = content.brand.name;
  let title = t(content.seo.home.title, locale);
  let description = t(content.seo.home.description, locale);

  if (route === 'cms-studio') {
    title = `CMS Studio | ${brandName}`;
    description = `Sanity CMS workspace for ${brandName}.`;
  } else if (route === 'studio') {
    title = `Studio | ${brandName}`;
    description = 'Explore Novel Music Studio in Adama, 01 Gendahara and meet producer Samuel Melaku.';
  } else if (route === 'services') {
    title = `Services | ${brandName}`;
    description = 'Traditional & modern production, vocal coaching, mixing, mastering, covers, remixes, mashups, nesheed, podcasts and film scoring.';
  } else if (route === 'work') {
    title = `Selected Work | ${brandName}`;
    description = 'Listen to 30-second studio previews produced at Novel Music Studio in Adama.';
  } else if (route === 'work-detail' && slug) {
    const project = content.projects.find((p) => p.slug === slug);
    if (project) {
      title = `${project.title} — ${project.artist} | ${brandName}`;
      description = t(project.description, locale);
    }
  } else if (route === 'artists') {
    title = `Artists | ${brandName}`;
    description = 'Artists collaborating with Novel Music Studio across Afrobeat, Afaan Oromoo and Ethiopian music.';
  } else if (route === 'journal') {
    title = `Journal | ${brandName}`;
    description = 'Studio notes, vocal preparation checklists and production insights from Samuel Melaku.';
  } else if (route === 'journal-detail' && slug) {
    const post = content.journal.find((j) => j.slug === slug);
    if (post) {
      title = `${t(post.title, locale)} | ${brandName}`;
      description = t(post.excerpt, locale);
    }
  } else if (route === 'contact') {
    title = `Book a Session | ${brandName}`;
    description = 'Enquire about recording, music production, mixing or mastering sessions at Novel Music Studio in Adama.';
  } else if (route === 'privacy') {
    title = `Privacy Policy | ${brandName}`;
    description = `How ${brandName} handles session enquiry details and Web3Forms submissions.`;
  } else if (route === 'not-found') {
    title = `Page Not Found | ${brandName}`;
  }

  document.title = title;

  upsertMeta(
    'meta[name="robots"]',
    'content',
    route === 'cms-studio' ? 'noindex, nofollow' : 'index, follow',
    () => {
      const m = document.createElement('meta');
      m.setAttribute('name', 'robots');
      return m;
    },
  );

  const baseUrl = getCanonicalBaseUrl();
  const canonicalUrl = `${baseUrl}${buildPath(locale, basePath)}`;

  upsertMeta('meta[name="description"]', 'content', description, () => {
    const m = document.createElement('meta');
    m.setAttribute('name', 'description');
    return m;
  });
  upsertMeta('meta[property="og:title"]', 'content', title);
  upsertMeta('meta[property="og:description"]', 'content', description);
  upsertMeta('meta[property="og:url"]', 'content', canonicalUrl, () => {
    const m = document.createElement('meta');
    m.setAttribute('property', 'og:url');
    return m;
  });
  upsertMeta('meta[name="twitter:title"]', 'content', title);
  upsertMeta('meta[name="twitter:description"]', 'content', description);

  upsertMeta('link[rel="canonical"]', 'href', canonicalUrl, () => {
    const l = document.createElement('link');
    l.setAttribute('rel', 'canonical');
    return l;
  });

  // Update hreflang alternates
  const alternates: Array<{ lang: string; href: string }> = [
    { lang: 'en', href: `${baseUrl}${buildPath('en', basePath)}` },
    { lang: 'am', href: `${baseUrl}${buildPath('am', basePath)}` },
    { lang: 'om', href: `${baseUrl}${buildPath('om', basePath)}` },
    { lang: 'x-default', href: `${baseUrl}${buildPath('en', basePath)}` },
  ];

  alternates.forEach(({ lang, href }) => {
    upsertMeta(`link[rel="alternate"][hreflang="${lang}"]`, 'href', href, () => {
      const l = document.createElement('link');
      l.setAttribute('rel', 'alternate');
      l.setAttribute('hreflang', lang);
      return l;
    });
  });

  // JSON-LD structured data (accurate, zero fabricated ratings/addresses)
  const ldId = 'novel-json-ld';
  let script = document.getElementById(ldId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = ldId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: brandName,
    description: t(content.brand.tagline, locale as Locale),
    url: baseUrl || undefined,
    address: {
      '@type': 'PostalAddress',
      addressLocality: content.brand.location.city,
      addressCountry: content.brand.location.country,
    },
    areaServed: 'Worldwide',
  };
  script.textContent = JSON.stringify(orgSchema);
}
