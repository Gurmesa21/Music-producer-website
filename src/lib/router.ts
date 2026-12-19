import { Locale } from '../types/content';

export type RouteName =
  | 'home'
  | 'studio'
  | 'services'
  | 'work'
  | 'work-detail'
  | 'artists'
  | 'journal'
  | 'journal-detail'
  | 'contact'
  | 'privacy'
  | 'not-found';

export interface ParsedRoute {
  locale: Locale;
  route: RouteName;
  slug?: string;
  basePath: string;
  search: string;
  hash: string;
}

export function buildPath(locale: Locale, basePath: string, query?: string): string {
  const normalized = basePath.startsWith('/') ? basePath : `/${basePath}`;
  const cleanBase = normalized === '/' ? '/' : normalized.replace(/\/+$/, '');
  const prefix = locale === 'en' ? '' : `/${locale}`;
  const full = prefix ? (cleanBase === '/' ? `${prefix}/` : `${prefix}${cleanBase}`) : cleanBase;
  return query ? `${full}${query.startsWith('?') ? query : `?${query}`}` : full;
}

export function parsePathname(
  pathname: string,
  search = '',
  hash = '',
): ParsedRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  let locale: Locale = 'en';
  let rest = clean;

  if (clean === '/am' || clean.startsWith('/am/')) {
    locale = 'am';
    rest = clean.slice(3) || '/';
  } else if (clean === '/om' || clean.startsWith('/om/')) {
    locale = 'om';
    rest = clean.slice(3) || '/';
  }

  if (rest === '/' || rest === '') {
    return { locale, route: 'home', basePath: '/', search, hash };
  }
  if (rest === '/studio') return { locale, route: 'studio', basePath: '/studio', search, hash };
  if (rest === '/services') {
    return { locale, route: 'services', basePath: '/services', search, hash };
  }
  if (rest === '/work') return { locale, route: 'work', basePath: '/work', search, hash };
  if (rest.startsWith('/work/')) {
    const slug = rest.slice('/work/'.length);
    if (slug && !slug.includes('/')) {
      return { locale, route: 'work-detail', slug, basePath: rest, search, hash };
    }
  }
  if (rest === '/artists') {
    return { locale, route: 'artists', basePath: '/artists', search, hash };
  }
  if (rest === '/journal') {
    return { locale, route: 'journal', basePath: '/journal', search, hash };
  }
  if (rest.startsWith('/journal/')) {
    const slug = rest.slice('/journal/'.length);
    if (slug && !slug.includes('/')) {
      return { locale, route: 'journal-detail', slug, basePath: rest, search, hash };
    }
  }
  if (rest === '/contact') {
    return { locale, route: 'contact', basePath: '/contact', search, hash };
  }
  if (rest === '/privacy') {
    return { locale, route: 'privacy', basePath: '/privacy', search, hash };
  }

  return { locale, route: 'not-found', basePath: rest, search, hash };
}

export function getQueryParam(search: string, key: string): string {
  const params = new URLSearchParams(search);
  return params.get(key) || '';
}
