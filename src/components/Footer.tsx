import { Locale, SiteContent } from '../types/content';
import { buildPath } from '../lib/router';
import { getWhatsAppUrl } from '../lib/env';
import { t } from '../data/demoContent';
import { getLocationLabel, getUiCopy } from '../data/uiCopy';
import { SocialIcons } from './SocialIcons';

interface FooterProps {
  content: SiteContent;
  locale: Locale;
  onNavigate: (to: string) => void;
}

export function Footer({ content, locale, onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const ui = getUiCopy(locale);
  const whatsappUrl = getWhatsAppUrl(
    `Hello ${content.brand.name}, I would like to enquire about a studio session.`,
  );

  return (
    <footer className="border-t border-white/[0.08] bg-[#06070a]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <a
              href={buildPath(locale, '/')}
              onClick={(e) => handleLink(e, buildPath(locale, '/'))}
              className="inline-flex items-center gap-3 font-display text-lg font-extrabold tracking-[0.08em] text-[#f3f1ed]"
            >
              <img
                src="/assets/novel/novel-logo.webp"
                alt="Novel Music Studio logo"
                className="h-10 w-10 rounded-xl object-cover border border-white/[0.14]"
              />
              <span>{content.brand.name}</span>
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-[#a4a8b6]">
              {t(content.brand.tagline, locale)}
            </p>
            <div className="space-y-1 text-xs text-[#7c8192]">
              <p>{getLocationLabel(locale, content.brand.location.label)}</p>
              <p>{t(content.brand.contact.hours, locale)}</p>
            </div>
            <div className="pt-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#7c8192] mb-2.5">
                {ui.footer.followUs}
              </p>
              <SocialIcons socials={content.brand.socials} ariaLabel={ui.footer.socialProfiles} />
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold text-[#f3f1ed]">{ui.footer.explore}</p>
            <ul className="space-y-2.5 text-sm text-[#a4a8b6]">
              {content.navigation.map((item) => {
                const href = buildPath(locale, `/${item.key}`);
                return (
                  <li key={item.key}>
                    <a
                      href={href}
                      onClick={(e) => handleLink(e, href)}
                      className="hover:text-[#f3f1ed] transition-colors"
                    >
                      {item[locale]}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold text-[#f3f1ed]">{ui.footer.enquiries}</p>
            <div className="space-y-2.5 text-sm text-[#a4a8b6]">
              <p>
                <a
                  href={`mailto:${content.brand.contact.email}`}
                  className="hover:text-[#e89d3c] transition-colors"
                >
                  {content.brand.contact.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:+${content.brand.contact.whatsappE164 || '251968721333'}`}
                  className="hover:text-[#e89d3c] transition-colors font-mono tabular-nums"
                >
                  +251 968 721 333
                </a>
              </p>
              <p>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#e89d3c] transition-colors"
                  >
                    {ui.footer.whatsappEnquiry}
                  </a>
                ) : (
                  <a
                    href={buildPath(locale, '/contact#enquiry')}
                    onClick={(e) => handleLink(e, buildPath(locale, '/contact#enquiry'))}
                    className="hover:text-[#e89d3c] transition-colors"
                  >
                    {t(content.cta.book, locale)}
                  </a>
                )}
              </p>
            </div>
            <p className="text-xs text-[#7c8192] pt-2 leading-relaxed">
              {content.source === 'sanity' ? ui.footer.cmsNote : ui.footer.ledBy}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#7c8192]">
          <p>
            © {new Date().getFullYear()} {content.brand.name}. {ui.footer.rights}
          </p>
          <a
            href={buildPath(locale, '/privacy')}
            onClick={(e) => handleLink(e, buildPath(locale, '/privacy'))}
            className="hover:text-[#f3f1ed] transition-colors"
          >
            {ui.footer.privacyPolicy}
          </a>
        </div>
      </div>
    </footer>
  );
}
