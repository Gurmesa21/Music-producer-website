import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Locale, SiteContent } from '../types/content';
import { buildPath } from '../lib/router';
import { ASSETS, t } from '../data/demoContent';
import { getUiCopy, translateTag } from '../data/uiCopy';
import { MediaImage } from '../components/MediaImage';

interface ArtistsPageProps {
  content: SiteContent;
  locale: Locale;
  onNavigate: (to: string) => void;
}

export function ArtistsPage({ content, locale, onNavigate }: ArtistsPageProps) {
  const ui = getUiCopy(locale).artists;
  const [genre, setGenre] = useState('All');

  const genres = useMemo(() => {
    const set = new Set<string>(['All']);
    content.artists.forEach((a) => a.genres.forEach((g) => set.add(g)));
    return Array.from(set);
  }, [content.artists]);

  const filtered = useMemo(
    () =>
      genre === 'All'
        ? content.artists
        : content.artists.filter((a) => a.genres.includes(genre)),
    [content.artists, genre],
  );

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="ambient-backdrop pt-8 sm:pt-10 lg:pt-11 pb-16 lg:pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
        <header className="max-w-3xl">
          <p className="text-xs font-medium text-[#e89d3c] mb-3">{ui.eyebrow}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#f3f1ed]">
            {ui.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#a4a8b6]">{ui.intro}</p>
        </header>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label={ui.filterAria}>
          {genres.map((item) => {
            const active = genre === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setGenre(item)}
                className={`h-9 rounded-lg px-3.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#e89d3c] text-[#07080b]'
                    : 'bg-white/[0.04] text-[#c7cad4] hover:bg-white/[0.09] hover:text-white'
                }`}
              >
                {translateTag(item, locale)}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map((artist) => {
            const detailPath = buildPath(locale, `/artists/${artist.slug}`);
            const ctaLabel = ui.viewDetails;

            return (
              <article
                key={artist.slug}
                className="glass-panel-interactive rounded-2xl overflow-hidden flex flex-col"
              >
                <a
                  href={detailPath}
                  onClick={(e) => handleLink(e, detailPath)}
                  className={`block aspect-square overflow-hidden ${
                    artist.portrait === ASSETS.logo ? 'bg-[#05080f] p-5' : 'bg-[#0d1017]'
                  }`}
                >
                  <MediaImage
                    src={artist.portrait}
                    alt={`${artist.name} ${ui.portraitSuffix}`}
                    className={`w-full h-full transition-transform duration-300 hover:scale-[1.03] ${
                      artist.portrait === ASSETS.logo ? 'object-contain' : 'object-cover'
                    }`}
                  />
                </a>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs text-[#9fa3b2]">
                    {artist.genres.map((g) => translateTag(g, locale)).join(' · ')}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#f3f1ed]">
                    <a
                      href={detailPath}
                      onClick={(e) => handleLink(e, detailPath)}
                      className="hover:text-[#e89d3c] transition-colors"
                    >
                      {artist.name}
                    </a>
                  </h2>
                  <p className="text-xs text-[#e89d3c] mt-0.5">{t(artist.role, locale)}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#a4a8b6] flex-1">
                    {t(artist.bio, locale)}
                  </p>

                  <div className="mt-5 pt-4 border-t border-white/[0.08]">
                    <a
                      href={detailPath}
                      onClick={(e) => handleLink(e, detailPath)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#f3f1ed] hover:text-[#e89d3c] transition-colors"
                    >
                      <span>{ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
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
