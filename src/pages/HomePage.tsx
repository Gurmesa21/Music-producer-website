import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Locale, SiteContent } from '../types/content';
import { buildPath } from '../lib/router';
import { ASSETS, t } from '../data/demoContent';
import { getUiCopy, translateTag } from '../data/uiCopy';
import { useAudio } from '../context/AudioContext';
import { HomeHero } from '../components/hero/HomeHero';
import { MediaImage } from '../components/MediaImage';
import { AudioPlayer } from '../components/AudioPlayer';

interface HomePageProps {
  content: SiteContent;
  locale: Locale;
  onNavigate: (to: string) => void;
  onHeroCompleteChange?: (isComplete: boolean) => void;
}

export function HomePage({
  content,
  locale,
  onNavigate,
  onHeroCompleteChange,
}: HomePageProps) {
  const { playTrack } = useAudio();
  const ui = getUiCopy(locale).home;
  const featuredServices = content.services.filter((s) => s.featured);
  const firstProject = content.projects[0];

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="ambient-backdrop">
      {/* 1. Scroll-driven 80-frame Interactive Hero */}
      <HomeHero
        content={content}
        locale={locale}
        onNavigate={onNavigate}
        onAnimationCompleteChange={onHeroCompleteChange}
        onListenFeatured={() => {
          if (firstProject) {
            playTrack({
              id: firstProject.slug,
              title: firstProject.title,
              artist: firstProject.artist,
              src: firstProject.audio,
              cover: firstProject.cover,
            });
          }
          const el = document.getElementById('selected-work');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Studio overview strip immediately after the hero */}
      <section aria-label={ui.overviewAria} className="border-b border-white/[0.08] bg-[#07080b]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-8 sm:py-9 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {ui.strip.map((item) => (
            <div key={item.title}>
              <p className="text-sm font-semibold text-[#f3f1ed]">{item.title}</p>
              <p className="mt-1 text-xs text-[#9fa3b2]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Selected Work / Playable Audio Showcase */}
      <section id="selected-work" className="py-10 sm:py-12 lg:py-14 border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#e89d3c] mb-3">{ui.selectedWorkEyebrow}</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#f3f1ed]">
                {ui.selectedWorkTitle}
              </h2>
            </div>
            <a
              href={buildPath(locale, '/work')}
              onClick={(e) => handleLink(e, buildPath(locale, '/work'))}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#d4d6de] hover:text-[#e89d3c] transition-colors whitespace-nowrap"
            >
              <span>{ui.viewAllProjects}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.projects.map((project) => (
              <article
                key={project.slug}
                className="glass-panel-interactive rounded-2xl overflow-hidden flex flex-col"
              >
                <a
                  href={buildPath(locale, `/work/${project.slug}`)}
                  onClick={(e) => handleLink(e, buildPath(locale, `/work/${project.slug}`))}
                  className="block aspect-[4/3] overflow-hidden bg-[#0d1017]"
                >
                  <MediaImage
                    src={project.cover}
                    alt={`${project.title} — ${project.artist}`}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                </a>

                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs text-[#9fa3b2]">
                    {translateTag(project.genre, locale)} ·{' '}
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#f3f1ed]">
                    <a
                      href={buildPath(locale, `/work/${project.slug}`)}
                      onClick={(e) => handleLink(e, buildPath(locale, `/work/${project.slug}`))}
                      className="hover:text-[#e89d3c] transition-colors"
                    >
                      {project.title}
                    </a>
                  </h3>
                  <p className="text-sm text-[#a4a8b6] mt-1">
                    {translateTag(project.artist, locale)}
                  </p>
                  <p className="text-sm leading-relaxed text-[#9fa3b2] mt-3 flex-1">
                    {t(project.description, locale)}
                  </p>

                  <AudioPlayer
                    locale={locale}
                    track={{
                      id: project.slug,
                      title: project.title,
                      artist: translateTag(project.artist, locale),
                      src: project.audio,
                      cover: project.cover,
                    }}
                    durationHint={project.durationHint}
                  />
                </div>
              </article>
            ))}
          </div>

          <p className="mt-4 text-xs text-[#7c8192]">{ui.previewsCaption}</p>
        </div>
      </section>

      {/* 3. Services / Capabilities — Asymmetric Bento Layout */}
      <section className="py-10 sm:py-12 lg:py-14 border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#e89d3c] mb-3">{ui.servicesEyebrow}</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#f3f1ed]">
                {ui.servicesTitle}
              </h2>
            </div>
            <a
              href={buildPath(locale, '/services')}
              onClick={(e) => handleLink(e, buildPath(locale, '/services'))}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#d4d6de] hover:text-[#e89d3c] transition-colors whitespace-nowrap"
            >
              <span>{t(content.cta.explore, locale)}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {featuredServices.map((service, index) => {
              const spanClass =
                index === 0 || index === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              return (
                <article
                  key={service.slug}
                  className={`${spanClass} glass-panel-interactive rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6`}
                >
                  <div>
                    <p className="font-mono text-xs text-[#9fa3b2] tabular-nums mb-4">
                      0{index + 1}.
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#f3f1ed]">
                      {t(service.title, locale)}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#a4a8b6] max-w-xl">
                      {t(service.description, locale)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/[0.08]">
                    <a
                      href={buildPath(locale, '/contact', `?service=${service.slug}#enquiry`)}
                      onClick={(e) =>
                        handleLink(
                          e,
                          buildPath(locale, '/contact', `?service=${service.slug}#enquiry`),
                        )
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#f3f1ed] hover:text-[#e89d3c] transition-colors"
                    >
                      <span>{ui.enquireService}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Studio Identity / Approach */}
      <section className="py-10 sm:py-12 lg:py-14 border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="mx-auto lg:mx-0 w-full max-w-sm sm:max-w-md lg:max-w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d1017]">
                <MediaImage
                  src="/assets/novel/producer-samuel-melaku.webp"
                  alt={ui.producerAlt}
                  width={960}
                  height={1280}
                  className="block w-full h-auto"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-medium text-[#e89d3c] mb-3">{ui.producerEyebrow}</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#f3f1ed] max-w-xl">
                {ui.producerTitle}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#a4a8b6] max-w-2xl">
                {ui.producerBody}
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/[0.08]">
                {ui.steps.map((step) => (
                  <div key={step.title}>
                    <p className="font-display text-lg font-bold text-[#f3f1ed]">{step.title}</p>
                    <p className="mt-1.5 text-sm text-[#9fa3b2]">{step.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href={buildPath(locale, '/studio')}
                  onClick={(e) => handleLink(e, buildPath(locale, '/studio'))}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#e89d3c] hover:text-[#f2af57] transition-colors"
                >
                  <span>{ui.aboutStudio}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Collaborators / Artist Preview */}
      <section className="py-10 sm:py-12 lg:py-14 border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-medium text-[#e89d3c] mb-3">{ui.artistsEyebrow}</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#f3f1ed]">
                {ui.artistsTitle}
              </h2>
            </div>
            <a
              href={buildPath(locale, '/artists')}
              onClick={(e) => handleLink(e, buildPath(locale, '/artists'))}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#d4d6de] hover:text-[#e89d3c] transition-colors whitespace-nowrap"
            >
              <span>{ui.exploreArtists}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.artists.map((artist) => (
              <article
                key={artist.slug}
                className="glass-panel rounded-2xl overflow-hidden flex flex-col"
              >
                <div
                  className={`aspect-square overflow-hidden ${
                    artist.portrait === ASSETS.logo ? 'bg-[#05080f] p-5' : 'bg-[#0d1017]'
                  }`}
                >
                  <MediaImage
                    src={artist.portrait}
                    alt={`${artist.name}`}
                    className={`w-full h-full ${
                      artist.portrait === ASSETS.logo ? 'object-contain' : 'object-cover'
                    }`}
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs text-[#9fa3b2]">
                    {artist.genres.map((g) => translateTag(g, locale)).join(' · ')}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#f3f1ed]">
                    {artist.name}
                  </h3>
                  <p className="text-xs text-[#e89d3c] mt-0.5">{t(artist.role, locale)}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#a4a8b6]">
                    {t(artist.bio, locale)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Verified Client Testimonials */}
      <section className="py-10 sm:py-12 lg:py-14 border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-xl mb-8">
            <p className="text-xs font-medium text-[#e89d3c] mb-2">{ui.reviewsEyebrow}</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f1ed]">
              {ui.reviewsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="glass-panel rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-5"
              >
                <p className="text-sm sm:text-base leading-relaxed text-[#f3f1ed]">
                  “{t(item.quote, locale)}”
                </p>
                <footer className="text-xs text-[#9fa3b2]">
                  <span className="font-semibold text-[#d4d6de]">{item.name}</span>
                  <span> · {translateTag(item.role, locale)}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Booking CTA */}
      <section className="py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="glass-panel rounded-3xl p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#e89d3c] mb-3">{ui.ctaEyebrow}</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#f3f1ed]">
                {ui.ctaTitle}
              </h2>
              <p className="mt-4 text-base text-[#a4a8b6] leading-relaxed">{ui.ctaBody}</p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={buildPath(locale, '/contact')}
                onClick={(e) => handleLink(e, buildPath(locale, '/contact'))}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#e89d3c] px-6 text-sm font-semibold text-[#07080b] hover:bg-[#f2af57] transition-colors whitespace-nowrap"
              >
                <span>{t(content.cta.book, locale)}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
