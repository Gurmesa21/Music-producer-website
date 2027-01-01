// Centralized Cloudflare Pages / Vite environment configuration.
// Credentials and keys are NEVER hardcoded in source code; set them as
// VITE_* environment variables in your Cloudflare Pages dashboard.

function readEnv(key: string): string {
  const val = (import.meta.env as Record<string, string | undefined>)[key];
  if (typeof val !== 'string') return '';
  const trimmed = val.trim();
  if (!trimmed || trimmed === 'replace-me') return '';
  return trimmed;
}

export const envConfig = {
  siteUrl: readEnv('VITE_SITE_URL'),
  studioName: readEnv('VITE_STUDIO_NAME') || 'Novel Music Studio',
  contactEmail: readEnv('VITE_CONTACT_EMAIL') || 'NovelMusicStudio203@gmail.com',
  whatsappNumber:
    readEnv('VITE_WHATSAPP_NUMBER').replace(/[^\d]/g, '') || '251968721333',

  sanityProjectId: readEnv('VITE_SANITY_PROJECT_ID'),
  sanityDataset: readEnv('VITE_SANITY_DATASET'),
  sanityApiVersion: readEnv('VITE_SANITY_API_VERSION') || '2025-01-01',

  web3FormsAccessKey: readEnv('VITE_WEB3FORMS_ACCESS_KEY'),

  socials: {
    facebook:
      readEnv('VITE_FACEBOOK_URL') ||
      'https://www.facebook.com/profile.php?id=61559582347218&name=xhp_nt__fblite__profile__tab_bar',
    telegram: readEnv('VITE_TELEGRAM_URL') || 'https://t.me/Samuelmelakuofficial',
    instagram:
      readEnv('VITE_INSTAGRAM_URL') ||
      'https://www.instagram.com/novelmusicstudio?jplx=anF1NjRqMngwZHIy',
    youtube: readEnv('VITE_YOUTUBE_URL'),
    tiktok: readEnv('VITE_TIKTOK_URL'),
    spotify: readEnv('VITE_SPOTIFY_URL'),
    soundcloud: readEnv('VITE_SOUNDCLOUD_URL'),
  },
} as const;

export const isSanityConfigured = Boolean(
  envConfig.sanityProjectId &&
    /^[a-z0-9-]+$/i.test(envConfig.sanityProjectId) &&
    envConfig.sanityDataset &&
    /^[a-z0-9_-]+$/i.test(envConfig.sanityDataset),
);

export const isWeb3FormsConfigured = Boolean(envConfig.web3FormsAccessKey);

export const isWhatsAppConfigured = Boolean(
  envConfig.whatsappNumber && envConfig.whatsappNumber.length >= 8,
);

export function getWhatsAppUrl(message?: string): string | null {
  if (!isWhatsAppConfigured) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${envConfig.whatsappNumber}${text}`;
}

export function getGmailComposeUrl(email: string, subject?: string, body?: string): string {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: email,
  });
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function isValidExternalUrl(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function getCanonicalBaseUrl(): string {
  if (envConfig.siteUrl && isValidExternalUrl(envConfig.siteUrl)) {
    return envConfig.siteUrl.replace(/\/+$/, '');
  }
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return '';
}
