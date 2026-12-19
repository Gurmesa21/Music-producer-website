import { ArrowRight, Play } from 'lucide-react';
import { Locale, SiteContent } from '../../types/content';
import { buildPath } from '../../lib/router';
import { t } from '../../data/demoContent';
import { MediaImage } from '../MediaImage';

// ROUND 1 STATIC HERO
// Isolated per HERO_3D_ROUND_2_HANDOFF.md:
// - Strictly static HTML & poster imagery (no Three.js, WebGL, canvas, shaders,
//   particles, cursor tracking, parallax or entrance animation in Round 1).
// - The media slot container below (`data-hero-media-slot="round-2-3d-boundary"`)
//   provides a stable aspect-ratio mount point for Round 2 replacement.

interface HomeHeroProps {
  content: SiteContent;
  locale: Locale;
  onNavigate: (to: string) => void;
  onListenFeatured: () => void;
}

export function HomeHero({
  content,
  locale,
  onNavigate,
  onListenFeatured,
}: HomeHeroProps) {
  const heroPoster = content.projects[0]?.cover || '/assets/aistudio/studio-control-room_7684bee2.webp';

  return (
    <section
      aria-label="Studio introduction"
      className="relative border-b border-white/[0.08] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Semantic HTML Copy & Conversion Layer (never placed inside a canvas) */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm text-[#e89d3c] font-medium mb-5">
              {content.brand.location.city}, {content.brand.location.country} · Music Production Studio
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.9rem)] font-bold tracking-[-0.03em] leading-[1.08] text-[#f3f1ed] max-w-xl">
              {t(content.brand.heroHeadline, locale)}
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#a4a8b6] max-w-lg">
              {t(content.brand.heroBody, locale)}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={buildPath(locale, '/contact')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(buildPath(locale, '/contact'));
                }}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#e89d3c] px-6 text-sm font-semibold text-[#07080b] hover:bg-[#f2af57] transition-colors whitespace-nowrap"
              >
                <span>{t(content.cta.book, locale)}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onListenFeatured}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/[0.14] bg-white/[0.03] px-5 text-sm font-medium text-[#f3f1ed] hover:border-white/[0.28] hover:bg-white/[0.06] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current text-[#e89d3c]" aria-hidden="true" />
                <span>{t(content.cta.listen, locale)}</span>
              </button>
            </div>
          </div>

          {/* Isolated Round 2 Media Boundary — static poster image in Round 1 */}
          <div className="lg:col-span-6 flex items-stretch">
            <div
              data-hero-media-slot="round-2-3d-boundary"
              className="relative w-full aspect-[4/3] lg:aspect-auto lg:min-h-[460px] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d1017]"
            >
              <MediaImage
                src={heroPoster}
                alt="Zema Sound Lab control room with mixing console and studio monitors"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
              {/* Measured scrim ensures contrast for bottom caption */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080b]/85 via-[#07080b]/18 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <p className="text-xs text-[#d4d6de]">
                  {t(content.brand.tagline, locale)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width studio overview strip below the split */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="text-sm font-semibold text-[#f3f1ed]">Production & Recording</p>
            <p className="mt-1 text-xs text-[#9fa3b2]">End-to-end song direction and tracking</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#f3f1ed]">Ethio-Modern Sound</p>
            <p className="mt-1 text-xs text-[#9fa3b2]">Contemporary craft & traditional instruments</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#f3f1ed]">Mixing & Mastering</p>
            <p className="mt-1 text-xs text-[#9fa3b2]">Release-ready clarity and balance</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#f3f1ed]">Addis Ababa & Remote</p>
            <p className="mt-1 text-xs text-[#9fa3b2]">Local sessions and diaspora collaboration</p>
          </div>
        </div>
      </div>
    </section>
  );
}
