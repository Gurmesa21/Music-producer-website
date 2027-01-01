import { Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { Locale, SiteContent } from '../types/content';
import { getGmailComposeUrl, getWhatsAppUrl } from '../lib/env';
import { ContactForm } from '../components/ContactForm';
import { FaqAccordion } from '../components/FaqAccordion';
import { SocialIcons } from '../components/SocialIcons';
import { t } from '../data/demoContent';
import { getLocationLabel, getUiCopy } from '../data/uiCopy';

interface ContactPageProps {
  content: SiteContent;
  locale: Locale;
  initialServiceSlug?: string;
  onNavigate: (to: string) => void;
}

export function ContactPage({
  content,
  locale,
  initialServiceSlug,
  onNavigate,
}: ContactPageProps) {
  const copy = getUiCopy(locale);
  const ui = copy.contact;
  const whatsappUrl = getWhatsAppUrl(
    `Hello ${content.brand.name}, I would like to book or ask about a studio session.`,
  );

  return (
    <div className="ambient-backdrop pt-8 sm:pt-10 lg:pt-11 pb-16 lg:pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <header>
              <p className="text-xs font-medium text-[#e89d3c] mb-3">{ui.eyebrow}</p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#f3f1ed]">
                {ui.title}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#a4a8b6]">{ui.intro}</p>
            </header>

            <div className="space-y-5 pt-6 border-t border-white/[0.08] text-sm">
              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#e89d3c] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#7c8192]">{ui.email}</p>
                  <a
                    href={getGmailComposeUrl(
                      content.brand.contact.email,
                      `Studio Enquiry — ${content.brand.name}`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-[#f3f1ed] underline decoration-white/25 underline-offset-4 hover:text-[#e89d3c] hover:decoration-[#e89d3c] transition-colors break-all"
                  >
                    {content.brand.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#e89d3c] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#7c8192]">{ui.studioLocation}</p>
                  <p className="text-[#f3f1ed]">
                    {getLocationLabel(locale, content.brand.location.label)}
                  </p>
                  <p className="text-xs text-[#9fa3b2] mt-0.5">
                    {ui.phone}:{' '}
                    <a
                      href={`tel:+${content.brand.contact.whatsappE164 || '251968721333'}`}
                      className="text-[#d4d6de] hover:text-[#e89d3c] font-mono tabular-nums"
                    >
                      +251 968 721 333
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#e89d3c] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#7c8192]">{ui.workingHours}</p>
                  <p className="text-[#f3f1ed]">{t(content.brand.contact.hours, locale)}</p>
                </div>
              </div>

              {whatsappUrl && (
                <div className="flex items-start gap-3.5">
                  <MessageCircle
                    className="w-5 h-5 text-[#e89d3c] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#7c8192]">{ui.directChat}</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#f3f1ed] hover:text-[#e89d3c] transition-colors"
                    >
                      {ui.whatsappCta}
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-5 border-t border-white/[0.08]">
              <p className="text-xs font-medium text-[#7c8192] mb-3">{copy.footer.followUs}</p>
              <SocialIcons socials={content.brand.socials} ariaLabel={copy.footer.socialProfiles} />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm
              content={content}
              locale={locale}
              initialServiceSlug={initialServiceSlug}
              onNavigate={onNavigate}
            />
          </div>
        </div>

        {/* FAQ Section */}
        <section className="max-w-4xl">
          <p className="text-xs font-medium text-[#e89d3c] mb-3">{ui.faqEyebrow}</p>
          <h2 className="font-display text-3xl font-bold text-[#f3f1ed] mb-8">{ui.faqTitle}</h2>
          <FaqAccordion items={content.faqs} locale={locale} />
        </section>
      </div>
    </div>
  );
}
