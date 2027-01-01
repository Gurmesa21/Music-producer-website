export type Locale = 'en' | 'am' | 'om';

export interface LocalizedText {
  en: string;
  am: string;
  om: string;
}

export interface StudioBrand {
  name: string;
  tagline: LocalizedText;
  heroHeadline: LocalizedText;
  heroBody: LocalizedText;
  location: {
    label: string;
    city: string;
    country: string;
    timezone: string;
  };
  contact: {
    email: string;
    whatsappE164: string;
    note: string;
    hours: LocalizedText;
  };
  socials: {
    facebook: string;
    telegram: string;
    instagram: string;
    youtube: string;
    tiktok: string;
    spotify: string;
    soundcloud: string;
  };
}

export interface NavItem {
  key: 'studio' | 'services' | 'work' | 'artists' | 'journal' | 'contact';
  en: string;
  am: string;
  om: string;
}

export interface ServiceItem {
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText[];
  image: string;
  featured: boolean;
}

export interface ProjectItem {
  slug: string;
  title: string;
  artist: string;
  artistSlug?: string;
  genre: string;
  year: number;
  services: string[];
  credits: string;
  description: LocalizedText;
  brief: LocalizedText;
  cover: string;
  audio: string;
  durationHint: string;
  demo: boolean;
}

export interface ArtistItem {
  slug: string;
  name: string;
  role: LocalizedText;
  genres: string[];
  portrait: string;
  bio: LocalizedText;
  releaseSlugs: string[];
  demo: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: LocalizedText;
  verified: boolean;
  demo: boolean;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface JournalPost {
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  body: LocalizedText[];
  category: string;
  author: string;
  date: string;
  readMinutes: number;
  cover: string;
  demo: boolean;
}

export interface SiteContent {
  demoOnly: boolean;
  source: 'sanity' | 'demo';
  brand: StudioBrand;
  navigation: NavItem[];
  cta: {
    book: LocalizedText;
    listen: LocalizedText;
    explore: LocalizedText;
  };
  services: ServiceItem[];
  projects: ProjectItem[];
  artists: ArtistItem[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  journal: JournalPost[];
  seo: {
    home: {
      title: LocalizedText;
      description: LocalizedText;
    };
  };
}
