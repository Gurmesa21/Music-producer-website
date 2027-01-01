import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { Locale, SiteContent } from '../types/content';
import { buildPath, RouteName } from '../lib/router';
import { t } from '../data/demoContent';
import { getUiCopy } from '../data/uiCopy';

interface HeaderProps {
  content: SiteContent;
  locale: Locale;
  activeRoute: RouteName;
  currentBasePath: string;
  transparent?: boolean;
  onNavigate: (to: string) => void;
}

const LOCALES: Array<{ code: Locale; short: string; label: string }> = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'am', short: 'አማ', label: 'አማርኛ' },
  { code: 'om', short: 'OM', label: 'Afaan Oromoo' },
];

export function Header({
  content,
  locale,
  activeRoute,
  currentBasePath,
  transparent = false,
  onNavigate,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setLangOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMenuOpen(false);
    setLangOpen(false);
    onNavigate(path);
  };

  const ui = getUiCopy(locale);
  const navItems = content.navigation.filter((item) => item.key !== 'contact');
  const isHome = activeRoute === 'home';
  const showTransparent = transparent && !menuOpen;

  return (
    <header
      className={`${
        isHome ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
      } z-50 transition-colors duration-300 ease-out border-b ${
        showTransparent
          ? 'bg-transparent border-transparent header-transparent-shadow'
          : 'bg-[#07080b] border-white/[0.1] shadow-lg shadow-black/40'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Single-line brand wordmark with official studio logo */}
        <a
          href={buildPath(locale, '/')}
          onClick={(e) => handleLink(e, buildPath(locale, '/'))}
          className="inline-flex items-center gap-2.5 font-display text-sm sm:text-base font-extrabold tracking-[0.08em] text-[#f3f1ed] whitespace-nowrap shrink-0 hover:text-[#e89d3c] transition-colors"
        >
          <img
            src="/assets/novel/novel-logo.webp"
            alt=""
            className="h-8 w-8 rounded-lg object-cover border border-white/[0.12] shrink-0"
            aria-hidden="true"
          />
          <span>{content.brand.name}</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label={ui.header.primaryNav}
          className={`hidden lg:flex items-center gap-7 text-sm font-medium ${
            showTransparent ? 'text-[#e8e6e1]' : 'text-[#a4a8b6]'
          }`}
        >
          {navItems.map((item) => {
            const href = buildPath(locale, `/${item.key}`);
            const isActive =
              activeRoute === item.key ||
              (item.key === 'work' && activeRoute === 'work-detail') ||
              (item.key === 'journal' && activeRoute === 'journal-detail');
            return (
              <a
                key={item.key}
                href={href}
                onClick={(e) => handleLink(e, href)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b ${
                  isActive
                    ? 'text-[#f3f1ed] border-[#e89d3c]'
                    : 'border-transparent hover:text-[#f3f1ed]'
                }`}
              >
                {item[locale]}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary action + compact locale control */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-expanded={langOpen}
              aria-haspopup="menu"
              aria-label={ui.header.selectLanguage}
              className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showTransparent
                  ? 'border-white/[0.28] bg-black/20 text-[#f3f1ed] hover:border-white/[0.5]'
                  : 'border-white/[0.1] bg-white/[0.03] text-[#d4d6de] hover:border-white/[0.22] hover:text-white'
              }`}
            >
              <Globe className="w-3.5 h-3.5 opacity-85" aria-hidden="true" />
              <span>{LOCALES.find((l) => l.code === locale)?.short}</span>
            </button>

            {langOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-40 rounded-xl bg-[#0f1117] border border-white/[0.12] p-1.5 shadow-2xl shadow-black/60"
              >
                {LOCALES.map((loc) => {
                  const target = buildPath(loc.code, currentBasePath);
                  const active = loc.code === locale;
                  return (
                    <a
                      key={loc.code}
                      href={target}
                      role="menuitem"
                      onClick={(e) => handleLink(e, target)}
                      className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#e89d3c]/16 text-[#f3f1ed]'
                          : 'text-[#a4a8b6] hover:bg-white/[0.06] hover:text-[#f3f1ed]'
                      }`}
                    >
                      <span>{loc.label}</span>
                      <span className="font-mono text-[11px] opacity-75">{loc.short}</span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <a
            href={buildPath(locale, '/contact')}
            onClick={(e) => handleLink(e, buildPath(locale, '/contact'))}
            className="hidden sm:inline-flex h-10 items-center justify-center rounded-lg bg-[#e89d3c] px-4 text-xs font-semibold text-[#07080b] hover:bg-[#f2af57] transition-colors whitespace-nowrap shrink-0"
          >
            {t(content.cta.book, locale)}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? ui.header.closeMenu : ui.header.openMenu}
            className={`inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border text-[#f3f1ed] transition-colors cursor-pointer ${
              showTransparent
                ? 'border-white/[0.28] bg-black/20 hover:bg-black/40'
                : 'border-white/[0.1] hover:bg-white/[0.06]'
            }`}
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-panel"
          className="lg:hidden border-t border-white/[0.08] bg-[#07080b] px-5 py-6"
        >
          <nav aria-label={ui.header.mobileNav} className="flex flex-col gap-1">
            {content.navigation.map((item) => {
              const href = buildPath(locale, `/${item.key}`);
              const isActive = activeRoute === item.key;
              return (
                <a
                  key={item.key}
                  href={href}
                  onClick={(e) => handleLink(e, href)}
                  className={`flex h-12 items-center rounded-lg px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-white/[0.06] text-[#e89d3c]'
                      : 'text-[#d4d6de] hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  {item[locale]}
                </a>
              );
            })}
          </nav>

          <div className="mt-5 pt-5 border-t border-white/[0.08]">
            <p className="text-xs text-[#9fa3b2] mb-2.5 px-3">{ui.header.language}</p>
            <div className="grid grid-cols-3 gap-2">
              {LOCALES.map((loc) => {
                const target = buildPath(loc.code, currentBasePath);
                const active = loc.code === locale;
                return (
                  <a
                    key={loc.code}
                    href={target}
                    onClick={(e) => handleLink(e, target)}
                    className={`flex h-11 items-center justify-center rounded-lg text-xs font-medium border transition-colors ${
                      active
                        ? 'border-[#e89d3c]/60 bg-[#e89d3c]/14 text-[#f3f1ed]'
                        : 'border-white/[0.1] text-[#a4a8b6] hover:text-white'
                    }`}
                  >
                    {loc.label}
                  </a>
                );
              })}
            </div>
          </div>

          <a
            href={buildPath(locale, '/contact')}
            onClick={(e) => handleLink(e, buildPath(locale, '/contact'))}
            className="mt-5 flex h-12 w-full items-center justify-center rounded-lg bg-[#e89d3c] text-sm font-semibold text-[#07080b] hover:bg-[#f2af57] transition-colors"
          >
            {t(content.cta.book, locale)}
          </a>
        </div>
      )}
    </header>
  );
}
