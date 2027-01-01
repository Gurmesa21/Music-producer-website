import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { Locale, SiteContent } from '../types/content';
import { buildPath } from '../lib/router';
import { ASSETS, t } from '../data/demoContent';
import { getUiCopy, translateTag } from '../data/uiCopy';
import { MediaImage } from '../components/MediaImage';
import { AudioPlayer } from '../components/AudioPlayer';

interface ArtistDetailPageProps {
  content: SiteContent;
  locale: Locale;
  slug: string;
  onNavigate: (to: string) => void;
}

export function ArtistDetailPage({ content, locale, slug, onNavigate }: ArtistDetailPageProps) {
  const ui = getUiCopy(locale).artists;
  const artist = content.artists.find((a) => a.slug === slug);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  if (!artist) {
    return (
      <div className="mx-auto max-w-3xl px-5 sm:px-8 pt-12 pb-20 text-center">
        <h1 className="font-display text-3xl font-bold text-[#f3f1ed]">{ui.notFoundTitle}</h1>
        <p className="mt-3 text-sm text-[#a4a8b6]">{ui.notFoundBody}</p>
        <a
          href={buildPath(locale, '/artists')}
          onClick={(e) => handleLink(e, buildPath(locale, '/artists'))}
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-[#e89d3c] px-5 text-sm font-semibold text-[#07080b]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{ui.backToArtists}</span>
        </a>
      </div>
    );
  }

  const linkedProject = content.projects.find((p) => artist.releaseSlugs.includes(p.slug));
  const review = content.testimonials.find((tm) => tm.id === artist.slug);
  const otherArtists = content.artists.filter((a) => a.slug !== artist.slug);
  const isLogo = artist.portrait === ASSETS.logo;

  return (
    <div className="ambient-backdrop pt-8 sm:pt-10 lg:pt-11 pb-16 lg:pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-14">
        <a
          href={buildPath(locale, '/artists')}
          onClick={(e) => handleLink(e, buildPath(locale, '/artists'))}
          className="inline-flex items-center gap-2 text-sm text-[#a4a8b6] hover:text-[#f3f1ed] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{ui.backToArtists}</span>
        </a>

        <section className="glass-panel rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div
            className={`lg:col-span-5 aspect-square lg:aspect-auto lg:min-h-[380px] overflow-hidden flex items-center justify-center ${
              isLogo ? 'bg-[#05080f] p-8 sm:p-10' : 'bg-[#0d1017]'
            }`}
          >
            <MediaImage
              src={artist.portrait}
              alt={`${artist.name} ${ui.portraitSuffix}`}
              loading="eager"
              className={`w-full h-full ${isLogo ? 'object-contain' : 'object-cover'}`}
            />
          </div>

          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center space-y-5">
            <div>
              <p className="text-xs text-[#9fa3b2]">
                {artist.genres.map((g) => translateTag(g, locale)).join(' · ')}
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#f3f1ed]">
                {artist.name}
              </h1>
              <p className="mt-1.5 text-sm font-medium text-[#e89d3c]">
                {t(artist.role, locale)}
              </p>
            </div>

            <p className="text-[15px] sm:text-base leading-[1.7] text-[#b4b8c5] max-w-[60ch]">
              {t(artist.bio, locale)}
            </p>

            {review && (
              <figure className="pt-5 border-t border-white/[0.08] space-y-2.5">
                <p className="text-xs font-medium text-[#8f94a6] inline-flex items-center gap-1.5">
                  <Quote className="w-3.5 h-3.5 text-[#e89d3c]" aria-hidden="true" />
                  <span>{ui.reviewHeading}</span>
                </p>
                <blockquote className="text-sm sm:text-[15px] leading-relaxed text-[#e4e6ed]">
                  “{t(review.quote, locale)}”
                </blockquote>
              </figure>
            )}

            {linkedProject && (
              <div className="pt-5 border-t border-white/[0.08] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium text-[#8f94a6]">{ui.releaseHeading}</p>
                  <a
                    href={buildPath(locale, `/work/${linkedProject.slug}`)}
                    onClick={(e) => handleLink(e, buildPath(locale, `/work/${linkedProject.slug}`))}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#e89d3c] hover:text-[#f2af57] transition-colors"
                  >
                    <span>
                      {ui.hearPrefix} {linkedProject.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
                <AudioPlayer
                  locale={locale}
                  track={{
                    id: linkedProject.slug,
                    title: linkedProject.title,
                    artist: translateTag(linkedProject.artist, locale),
                    src: linkedProject.audio,
                    cover: linkedProject.cover,
                  }}
                  durationHint={linkedProject.durationHint}
                />
              </div>
            )}

            <div className="pt-3">
              <a
                href={buildPath(locale, '/contact#enquiry')}
                onClick={(e) => handleLink(e, buildPath(locale, '/contact#enquiry'))}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#e89d3c] px-5 text-sm font-semibold text-[#07080b] hover:bg-[#f2af57] transition-colors whitespace-nowrap"
              >
                <span>{ui.bookSimilar}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Other Featured Artists */}
        <section className="pt-8 border-t border-white/[0.08] space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#f3f1ed]">{ui.otherArtists}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherArtists.map((other) => {
              const targetPath = buildPath(locale, `/artists/${other.slug}`);
              return (
                <a
                  key={other.slug}
                  href={targetPath}
                  onClick={(e) => handleLink(e, targetPath)}
                  className="glass-panel-interactive rounded-2xl p-5 flex items-center gap-4"
                >
                  <div
                    className={`w-16 h-16 shrink-0 rounded-xl overflow-hidden ${
                      other.portrait === ASSETS.logo ? 'bg-[#05080f] p-2' : 'bg-[#0d1017]'
                    }`}
                  >
                    <MediaImage
                      src={other.portrait}
                      alt={other.name}
                      className={`w-full h-full ${
                        other.portrait === ASSETS.logo ? 'object-contain' : 'object-cover'
                      }`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#9fa3b2]">
                      {other.genres.map((g) => translateTag(g, locale)).join(' · ')}
                    </p>
                    <p className="font-display text-lg font-bold text-[#f3f1ed] truncate">
                      {other.name}
                    </p>
                    <p className="text-xs text-[#e89d3c] mt-0.5 truncate">
                      {t(other.role, locale)}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#a4a8b6] shrink-0" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
