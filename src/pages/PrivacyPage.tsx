import { ArrowLeft } from 'lucide-react';
import { Locale, SiteContent } from '../types/content';
import { buildPath } from '../lib/router';
import { getUiCopy } from '../data/uiCopy';
import { getGmailComposeUrl } from '../lib/env';

interface PrivacyPageProps {
  content: SiteContent;
  locale: Locale;
  onNavigate: (to: string) => void;
}

export function PrivacyPage({ content, locale, onNavigate }: PrivacyPageProps) {
  const ui = getUiCopy(locale).privacy;

  return (
    <div className="ambient-backdrop pt-8 sm:pt-10 lg:pt-11 pb-16 lg:pb-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8">
        <a
          href={buildPath(locale, '/')}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(buildPath(locale, '/'));
          }}
          className="inline-flex items-center gap-2 text-sm text-[#a4a8b6] hover:text-[#f3f1ed] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{ui.backHome}</span>
        </a>

        <header>
          <p className="text-xs font-medium text-[#e89d3c] mb-3">{ui.eyebrow}</p>
          <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#f3f1ed]">
            {ui.title}
          </h1>
          <p className="mt-3 text-xs text-[#9fa3b2]">{ui.draftNote}</p>
        </header>

        <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-6 text-sm leading-relaxed text-[#c7cad4]">
          {ui.sections.map((section) => (
            <section key={section.title} className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#f3f1ed]">{section.title}</h2>
              <p className="text-[#a4a8b6]">{section.body(content.brand.name)}</p>
            </section>
          ))}

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-[#f3f1ed]">{ui.contactTitle}</h2>
            <p className="text-[#a4a8b6]">
              {ui.contactPrefix}{' '}
              <a
                href={getGmailComposeUrl(
                  content.brand.contact.email,
                  `Privacy Enquiry — ${content.brand.name}`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f3f1ed] underline underline-offset-2 hover:text-[#e89d3c] break-all"
              >
                {content.brand.contact.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
