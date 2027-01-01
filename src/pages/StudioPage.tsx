import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Clock, Maximize2, X } from 'lucide-react';
import { Locale, SiteContent } from '../types/content';
import { buildPath } from '../lib/router';
import { ASSETS, t } from '../data/demoContent';
import { getLocationLabel, getUiCopy } from '../data/uiCopy';
import { MediaImage } from '../components/MediaImage';

interface StudioPageProps {
  content: SiteContent;
  locale: Locale;
  onNavigate: (to: string) => void;
}

export function StudioPage({ content, locale, onNavigate }: StudioPageProps) {
  const ui = getUiCopy(locale).studio;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const facilityMedia = [
    { ...ui.facilities[0], src: ASSETS.studioVocalBooth, width: 1200, height: 1200 },
    { ...ui.facilities[1], src: ASSETS.studioLounge, width: 1200, height: 1200 },
    { ...ui.facilities[2], src: ASSETS.studioProductionDesk, width: 1080, height: 1080 },
    { ...ui.facilities[3], src: ASSETS.studioMixingSetup, width: 1080, height: 1080 },
    { ...ui.facilities[4], src: ASSETS.studioRemote, width: 1080, height: 1080 },
  ];

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % facilityMedia.length));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + facilityMedia.length) % facilityMedia.length,
        );
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, facilityMedia.length]);

  const activeFacility = activeIndex !== null ? facilityMedia[activeIndex] : null;

  return (
    <div className="ambient-backdrop pt-8 sm:pt-10 lg:pt-11 pb-16 lg:pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-16 lg:space-y-20">
        {/* Studio Intro Header */}
        <header className="max-w-3xl">
          <p className="text-xs font-medium text-[#e89d3c] mb-3">{ui.eyebrow}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#f3f1ed] [text-wrap:balance]">
            {ui.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#a4a8b6] max-w-[68ch]">
            {content.brand.name} {ui.intro}
          </p>
        </header>

        {/* Studio Overview Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="relative lg:col-span-7 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0d12] aspect-[16/10] lg:aspect-auto lg:min-h-[400px]">
            <MediaImage
              src={ASSETS.controlRoom}
              alt={ui.controlRoomAlt}
              width={1280}
              height={960}
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
            />
          </div>

          <div className="lg:col-span-5 glass-panel rounded-2xl p-7 sm:p-9 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.04em] text-[#e89d3c]">
              {getLocationLabel(locale, content.brand.location.label)}
            </p>
            <h2 className="mt-3 font-display text-2xl sm:text-[1.85rem] font-bold leading-[1.18] tracking-[-0.02em] text-[#f3f1ed] [text-wrap:balance]">
              {ui.cardTitle}
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-[1.7] text-[#b4b8c5]">
              {ui.cardBody}
            </p>

            <div className="mt-6 pt-5 border-t border-white/[0.08] flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#e89d3c] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-0.5">
                <p className="text-xs text-[#8f94a6]">{ui.workingHours}</p>
                <p className="text-sm font-medium text-[#f3f1ed]">
                  {t(content.brand.contact.hours, locale)}
                </p>
              </div>
            </div>

            <div className="mt-7">
              <a
                href={buildPath(locale, '/contact')}
                onClick={(e) => handleLink(e, buildPath(locale, '/contact'))}
                className="inline-flex h-11 w-fit items-center gap-2 rounded-lg bg-[#e89d3c] px-5 text-sm font-semibold text-[#07080b] hover:bg-[#f2af57] transition-colors whitespace-nowrap"
              >
                <span>{ui.planSession}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Inside the Facility — Editorial Asymmetric Bento Grid */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/[0.08]">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#e89d3c] tabular-nums mb-2">
                01 — 0{facilityMedia.length}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#f3f1ed] [text-wrap:balance]">
                {ui.facilityTitle}
              </h2>
            </div>
            <p className="text-sm text-[#9fa3b2] max-w-md leading-relaxed">
              {ui.facilitySubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
            {facilityMedia.map((facility, idx) => {
              const isLeadRow = idx < 2;
              const colSpan =
                idx === 0
                  ? 'md:col-span-1 lg:col-span-7'
                  : idx === 1
                    ? 'md:col-span-1 lg:col-span-5'
                    : idx === 4
                      ? 'md:col-span-2 lg:col-span-4'
                      : 'md:col-span-1 lg:col-span-4';

              const heightClass = isLeadRow
                ? 'h-[320px] sm:h-[380px] lg:h-[430px]'
                : 'h-[300px] sm:h-[330px] lg:h-[340px]';

              return (
                <button
                  key={facility.num}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`${facility.num} ${facility.title} — ${ui.inspectRoom}`}
                  className={`${colSpan} ${heightClass} group relative w-full text-left overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0b0d12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e89d3c] cursor-pointer`}
                >
                  <MediaImage
                    src={facility.src}
                    alt={facility.alt}
                    width={facility.width}
                    height={facility.height}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />

                  {/* Measured contrast scrim for crisp WCAG AA legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050609]/95 via-[#050609]/45 to-[#050609]/10 transition-opacity duration-300"
                  />

                  {/* Top affordance bar */}
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 sm:p-6">
                    <span className="font-mono text-xs font-medium tracking-[0.06em] text-[#e89d3c] tabular-nums">
                      {facility.num}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#07080b]/60 border border-white/[0.18] text-[#f3f1ed] opacity-80 transition-[transform,opacity,background-color] duration-200 group-hover:opacity-100 group-hover:scale-105 group-hover:bg-[#e89d3c] group-hover:text-[#07080b] group-hover:border-[#e89d3c]"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Bottom editorial caption */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                    <h3
                      className={`font-display font-bold text-[#f3f1ed] tracking-[-0.015em] leading-snug ${
                        isLeadRow ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
                      }`}
                    >
                      {facility.title}
                    </h3>
                    <p
                      className={`mt-2 text-[#c9ccd6] leading-relaxed ${
                        isLeadRow
                          ? 'text-sm max-w-[54ch] line-clamp-3'
                          : 'text-[13px] sm:text-sm line-clamp-2'
                      }`}
                    >
                      {facility.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Producer Profile */}
        <section className="glass-panel rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="relative lg:col-span-5 bg-[#0b0d12] aspect-[3/4] lg:aspect-auto lg:min-h-[480px] overflow-hidden">
            <MediaImage
              src={ASSETS.producerPortrait}
              alt={ui.producerName}
              width={960}
              height={1280}
              className="w-full h-full object-cover object-top lg:absolute lg:inset-0"
            />
          </div>

          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center text-left">
            <p className="text-xs font-medium tracking-[0.05em] text-[#e89d3c]">
              {ui.ownerEyebrow}
            </p>
            <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[#f3f1ed]">
              {ui.producerName}
            </h2>
            <p className="mt-2.5 text-sm font-medium text-[#d4d6de] leading-relaxed">
              {ui.producerRoles}
            </p>

            <p className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#a9adbb] max-w-[58ch]">
              {ui.producerBio}
            </p>

            <dl className="mt-7 pt-6 border-t border-white/[0.08] space-y-3 text-sm">
              {ui.producerHighlights.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-0.5 sm:gap-4 items-baseline"
                >
                  <dt className="sm:col-span-3 text-xs font-medium text-[#8b90a2]">
                    {item.label}
                  </dt>
                  <dd className="sm:col-span-9 text-[#e4e6ed] leading-relaxed">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={buildPath(locale, '/contact')}
                onClick={(e) => handleLink(e, buildPath(locale, '/contact'))}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#e89d3c] px-5 text-sm font-semibold text-[#07080b] hover:bg-[#f2af57] transition-colors whitespace-nowrap"
              >
                <span>{t(content.cta.book, locale)}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={buildPath(locale, '/work')}
                onClick={(e) => handleLink(e, buildPath(locale, '/work'))}
                className="inline-flex h-11 items-center gap-1.5 px-2 text-sm font-medium text-[#c7cad4] hover:text-[#e89d3c] transition-colors whitespace-nowrap"
              >
                <span>{ui.producerViewWork}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {activeFacility && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeFacility.num} ${activeFacility.title}`}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040507]/95 backdrop-blur-sm p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          >
            <div className="lg:col-span-8 flex items-center justify-center">
              <div className="relative w-full max-h-[70vh] lg:max-h-[82vh] aspect-square overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0b0d12]">
                <MediaImage
                  src={activeFacility.src}
                  alt={activeFacility.alt}
                  width={activeFacility.width}
                  height={activeFacility.height}
                  loading="eager"
                  className="w-full h-full object-contain bg-[#0b0d12]"
                />
              </div>
            </div>

            <div className="lg:col-span-4 space-y-5 text-[#f3f1ed]">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-[#e89d3c] tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(facilityMedia.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label={ui.closeLightbox}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.18] text-[#f3f1ed] hover:bg-white/[0.1] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold leading-snug">
                  {activeFacility.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#b8bcc9]">
                  {activeFacility.desc}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-white/[0.1]">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + facilityMedia.length) % facilityMedia.length,
                    )
                  }
                  aria-label={ui.prevRoom}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/[0.14] text-sm font-medium text-[#f3f1ed] hover:border-[#e89d3c]/60 hover:text-[#e89d3c] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{ui.prevRoom}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % facilityMedia.length)}
                  aria-label={ui.nextRoom}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/[0.14] text-sm font-medium text-[#f3f1ed] hover:border-[#e89d3c]/60 hover:text-[#e89d3c] transition-colors cursor-pointer"
                >
                  <span>{ui.nextRoom}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
