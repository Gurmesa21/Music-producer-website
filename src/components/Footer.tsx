import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { Locale, SiteContent } from '../types/content';
import { buildPath } from '../lib/router';
import { getGmailComposeUrl, getWhatsAppUrl } from '../lib/env';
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
  const phoneDigits = content.brand.contact.whatsappE164 || '251968721333';
  const whatsappUrl = getWhatsAppUrl(
    `Hello ${content.brand.name}, I would like to enquire about a studio session.`,
  );
  const gmailUrl = getGmailComposeUrl(
    content.brand.contact.email,
    `Studio Enquiry — ${content.brand.name}`,
  );
  const enquiryPath = buildPath(locale, '/contact#enquiry');

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#050609]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(232,157,60,0.06),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-14 sm:pt-16 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
          {/* Brand & Studio Info */}
          <div className="md:col-span-5 space-y-5">
            <a
              href={buildPath(locale, '/')}
              onClick={(e) => handleLink(e, buildPath(locale, '/'))}
              className="inline-flex items-center gap-3 font-display text-lg font-extrabold tracking-[0.06em] text-[#f3f1ed] hover:text-[#e89d3c] transition-colors"
            >
              <img
                src="/assets/novel/novel-logo.webp"
                alt="Novel Music Studio logo"
                width={40}
                height={40}
                className="h-10 w-10 rounded-xl object-cover border border-white/[0.14]"
              />
              <span>{content.brand.name}</span>
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-[#a4a8b6]">
              {t(content.brand.tagline, locale)}
            </p>

            <div className="space-y-2.5 pt-1 text-sm text-[#b4b8c5]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#e89d3c] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{getLocationLabel(locale, content.brand.location.label)}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#e89d3c] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t(content.brand.contact.hours, locale)}</span>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-xs font-medium text-[#7c8192] mb-3">{ui.footer.followUs}</p>
              <SocialIcons socials={content.brand.socials} ariaLabel={ui.footer.socialProfiles} />
            </div>
          </div>

          {/* Explore Navigation */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-xs font-semibold tracking-[0.04em] text-[#f3f1ed]">
              {ui.footer.explore}
            </p>
            <ul className="space-y-2.5 text-sm text-[#a4a8b6]">
              {content.navigation.map((item) => {
                const href = buildPath(locale, `/${item.key}`);
                return (
                  <li key={item.key}>
                    <a
                      href={href}
                      onClick={(e) => handleLink(e, href)}
                      className="inline-flex items-center gap-2 py-0.5 hover:text-[#f3f1ed] hover:translate-x-0.5 transition-all duration-150"
                    >
                      <span>{item[locale]}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Direct Contact & Enquiries */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-xs font-semibold tracking-[0.04em] text-[#f3f1ed]">
              {ui.footer.enquiries}
            </p>

            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 text-[#c7cad4] hover:text-[#f3f1ed] transition-colors"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-[#e89d3c] group-hover:border-[#e89d3c]/50 group-hover:bg-[#e89d3c]/10 transition-colors">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="break-all underline decoration-white/20 underline-offset-4 group-hover:decoration-[#e89d3c] transition-colors">
                    {content.brand.contact.email}
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={`tel:+${phoneDigits}`}
                  className="group inline-flex items-center gap-3 text-[#c7cad4] hover:text-[#f3f1ed] transition-colors"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-[#e89d3c] group-hover:border-[#e89d3c]/50 group-hover:bg-[#e89d3c]/10 transition-colors">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono tabular-nums">+251 968 721 333</span>
                </a>
              </li>

              {whatsappUrl && (
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 text-[#c7cad4] hover:text-[#f3f1ed] transition-colors"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-[#e89d3c] group-hover:border-[#e89d3c]/50 group-hover:bg-[#e89d3c]/10 transition-colors">
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span>{ui.footer.whatsappEnquiry}</span>
                  </a>
                </li>
              )}

              <li>
                <a
                  href={enquiryPath}
                  onClick={(e) => handleLink(e, enquiryPath)}
                  className="group inline-flex items-center gap-3 text-[#c7cad4] hover:text-[#f3f1ed] transition-colors"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-[#e89d3c] group-hover:border-[#e89d3c]/50 group-hover:bg-[#e89d3c]/10 transition-colors">
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>{t(content.cta.book, locale)}</span>
                </a>
              </li>
            </ul>

            <p className="text-xs text-[#7c8192] pt-2 leading-relaxed">
              {content.source === 'sanity' ? ui.footer.cmsNote : ui.footer.ledBy}
            </p>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-6 border-t border-white/[0.07] grid grid-cols-1 md:grid-cols-3 items-center gap-3 text-xs text-[#7c8192]">
          <p className="md:justify-self-start">
            © {new Date().getFullYear()} {content.brand.name}. {ui.footer.rights}
          </p>

          <p className="md:justify-self-center text-[#9fa3b2]">
            Built by <span className="font-medium text-[#d4d6de]">Avenor Web Design</span>
          </p>

          <a
            href={buildPath(locale, '/privacy')}
            onClick={(e) => handleLink(e, buildPath(locale, '/privacy'))}
            className="md:justify-self-end hover:text-[#f3f1ed] transition-colors"
          >
            {ui.footer.privacyPolicy}
          </a>
        </div>
      </div>
    </footer>
  );
}
