import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Locale, SiteContent } from '../types/content';
import { buildPath } from '../lib/router';
import { t } from '../data/demoContent';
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
      <section aria-label="Studio capabilities overview" className="border-b border-white/[0.08] bg-[#07080b]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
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
            <p className="text-sm font-semibold text-[#f3f1ed]">Adama & Remote</p>
            <p className="mt-1 text-xs text-[#9fa3b2]">01 Gendahara studio & Addis/diaspora sessions</p>
          </div>
        </div>
      </section>

      {/* 2. Selected Work / Playable Audio Showcase */}
      <section id="selected-work" className="py-20 lg:py-28 border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#e89d3c] mb-3">Selected Work</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#f3f1ed]">
                Sound shaped across genres
              </h2>
            </div>
            <a
              href={buildPath(locale, '/work')}
              onClick={(e) => handleLink(e, buildPath(locale, '/work'))}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#d4d6de] hover:text-[#e89d3c] transition-colors whitespace-nowrap"
            >
              <span>View all projects</span>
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
                    {project.genre} · <span className="font-mono tabular-nums">{project.year}</span>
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
                  <p className="text-sm text-[#a4a8b6] mt-1">{project.artist}</p>
                  <p className="text-sm leading-relaxed text-[#9fa3b2] mt-3 flex-1">
                    {t(project.description, locale)}
                  </p>

                  <AudioPlayer
                    track={{
                      id: project.slug,
                      title: project.title,
                      artist: project.artist,
                      src: project.audio,
                      cover: project.cover,
                    }}
                    durationHint={project.durationHint}
                  />
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#7c8192]">
            Selected 30-second studio previews produced at Novel Music Studio, Adama.
          </p>
        </div>
      </section>

      {/* 3. Services / Capabilities — Asymmetric Bento Layout */}
      <section className="py-20 lg:py-28 border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#e89d3c] mb-3">Services & Capabilities</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#f3f1ed]">
                From raw demo to finished master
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
                      <span>Enquire about this service</span>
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
      <section className="py-20 lg:py-28 border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="mx-auto lg:mx-0 w-full max-w-sm sm:max-w-md lg:max-w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d1017]">
                <MediaImage
                  src="/assets/novel/producer-samuel-melaku.webp"
                  alt="Samuel Melaku — Music Arranger, Mixing & Mastering Engineer at Novel Music Studio"
                  width={960}
                  height={1280}
                  className="block w-full h-auto"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-medium text-[#e89d3c] mb-3">
                Samuel Melaku · Producer & Engineer
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#f3f1ed] max-w-xl">
                Built for artists who care how every detail feels
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#a4a8b6] max-w-2xl">
                From traditional Ethiopian and Afaan Oromoo arrangements to modern Afrobeat, pop,
                covers, remixes, mashups, Nesheed, podcasts and full film scoring — every session
                at Novel Music Studio includes complimentary vocal coaching, modern mixing and
                mastering tools, and an agreed completion date with zero unnecessary delays.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/[0.08]">
                <div>
                  <p className="font-display text-lg font-bold text-[#f3f1ed]">01. Listen</p>
                  <p className="mt-1.5 text-sm text-[#9fa3b2]">
                    Align on references, emotion, vocal range and release goals first.
                  </p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-[#f3f1ed]">02. Shape</p>
                  <p className="mt-1.5 text-sm text-[#9fa3b2]">
                    Arrange, record and refine each layer without cluttering the song.
                  </p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-[#f3f1ed]">03. Deliver</p>
                  <p className="mt-1.5 text-sm text-[#9fa3b2]">
                    Mix, master and export organized masters and stems ready for release.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href={buildPath(locale, '/studio')}
                  onClick={(e) => handleLink(e, buildPath(locale, '/studio'))}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#e89d3c] hover:text-[#f2af57] transition-colors"
                >
                  <span>About the studio</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Collaborators / Artist Preview */}
      <section className="py-20 lg:py-28 border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium text-[#e89d3c] mb-3">Featured Artists</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#f3f1ed]">
                Artists we work with
              </h2>
            </div>
            <a
              href={buildPath(locale, '/artists')}
              onClick={(e) => handleLink(e, buildPath(locale, '/artists'))}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#d4d6de] hover:text-[#e89d3c] transition-colors whitespace-nowrap"
            >
              <span>Explore artists</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.artists.map((artist) => (
              <article
                key={artist.slug}
                className="glass-panel rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="aspect-square overflow-hidden bg-[#0d1017]">
                  <MediaImage
                    src={artist.portrait}
                    alt={`${artist.name} — demo portrait`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs text-[#9fa3b2]">{artist.genres.join(' · ')}</p>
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
      <section className="py-20 lg:py-24 border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-xl mb-10">
            <p className="text-xs font-medium text-[#e89d3c] mb-2">Artist Reviews</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f1ed]">
              What artists say about working with us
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
                  <span> · {item.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Booking CTA */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="glass-panel rounded-3xl p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#e89d3c] mb-3">Ready to record</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#f3f1ed]">
                Bring your next idea into the room
              </h2>
              <p className="mt-4 text-base text-[#a4a8b6] leading-relaxed">
                Share your song references, preferred timeline and required service. We will follow
                up with session availability and a clear scope.
              </p>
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
