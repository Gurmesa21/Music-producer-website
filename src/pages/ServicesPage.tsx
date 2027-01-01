import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Locale, SiteContent } from '../types/content';
import { buildPath } from '../lib/router';
import { t } from '../data/demoContent';
import { getUiCopy } from '../data/uiCopy';
import { MediaImage } from '../components/MediaImage';

interface ServicesPageProps {
  content: SiteContent;
  locale: Locale;
  onNavigate: (to: string) => void;
}

export function ServicesPage({ content, locale, onNavigate }: ServicesPageProps) {
  const ui = getUiCopy(locale).services;
  const [expandedSlug, setExpandedSlug] = useState<string | null>(
    content.services[0]?.slug ?? null,
  );

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="ambient-backdrop pt-8 sm:pt-10 lg:pt-11 pb-16 lg:pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-14">
        <header className="max-w-3xl">
          <p className="text-xs font-medium text-[#e89d3c] mb-3">{ui.eyebrow}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#f3f1ed]">
            {ui.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#a4a8b6]">{ui.intro}</p>
        </header>

        <div className="grid grid-cols-1 gap-6">
          {content.services.map((service, index) => {
            const isOpen = expandedSlug === service.slug;
            const panelId = `service-panel-${service.slug}`;
            return (
              <article
                key={service.slug}
                className="glass-panel rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="relative lg:col-span-4 aspect-[16/10] lg:aspect-auto lg:min-h-[220px] overflow-hidden bg-[#0d1017]">
                  <MediaImage
                    src={service.image}
                    alt={t(service.title, locale)}
                    width={960}
                    height={960}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    fetchPriority={index === 0 ? 'high' : undefined}
                    className="w-full h-full object-cover lg:absolute lg:inset-0"
                  />
                </div>

                <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-xs text-[#e89d3c] tabular-nums mb-2">
                          0{index + 1}.
                        </p>
                        <h2 className="font-display text-2xl font-bold text-[#f3f1ed]">
                          {t(service.title, locale)}
                        </h2>
                      </div>

                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setExpandedSlug(isOpen ? null : service.slug)}
                        className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/[0.12] px-3 text-xs font-medium text-[#d4d6de] hover:border-[#e89d3c]/50 hover:text-white transition-colors shrink-0 cursor-pointer"
                      >
                        <span>{isOpen ? ui.hideDetails : ui.viewDetails}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#a4a8b6] max-w-2xl">
                      {t(service.description, locale)}
                    </p>

                    <div id={panelId} hidden={!isOpen} className="mt-5 pt-5 border-t border-white/[0.08]">
                      <p className="text-xs font-semibold text-[#f3f1ed] mb-3">
                        {ui.includedTitle}
                      </p>
                      <ul className="space-y-2 text-sm text-[#a4a8b6]">
                        {service.deliverables.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="text-[#e89d3c] font-mono text-xs mt-0.5">—</span>
                            <span>{t(item, locale)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#9fa3b2]">{ui.quotesNote}</span>
                    <a
                      href={buildPath(locale, '/contact', `?service=${service.slug}#enquiry`)}
                      onClick={(e) =>
                        handleLink(
                          e,
                          buildPath(locale, '/contact', `?service=${service.slug}#enquiry`),
                        )
                      }
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#e89d3c] px-4 text-xs font-semibold text-[#07080b] hover:bg-[#f2af57] transition-colors whitespace-nowrap"
                    >
                      <span>{ui.requestService}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
