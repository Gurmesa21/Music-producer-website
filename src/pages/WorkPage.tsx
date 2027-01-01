import { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { Locale, SiteContent } from '../types/content';
import { buildPath } from '../lib/router';
import { t } from '../data/demoContent';
import { getUiCopy, translateTag } from '../data/uiCopy';
import { MediaImage } from '../components/MediaImage';
import { AudioPlayer } from '../components/AudioPlayer';

interface WorkPageProps {
  content: SiteContent;
  locale: Locale;
  onNavigate: (to: string) => void;
}

export function WorkPage({ content, locale, onNavigate }: WorkPageProps) {
  const ui = getUiCopy(locale).work;
  const [genreFilter, setGenreFilter] = useState<string>('All');
  const [serviceFilter, setServiceFilter] = useState<string>('All');

  const genres = useMemo(() => {
    const set = new Set<string>(['All']);
    content.projects.forEach((p) => set.add(p.genre));
    return Array.from(set);
  }, [content.projects]);

  const services = useMemo(() => {
    const set = new Set<string>(['All']);
    content.projects.forEach((p) => p.services.forEach((s) => set.add(s)));
    return Array.from(set);
  }, [content.projects]);

  const filtered = useMemo(
    () =>
      content.projects.filter((p) => {
        const matchGenre = genreFilter === 'All' || p.genre === genreFilter;
        const matchService = serviceFilter === 'All' || p.services.includes(serviceFilter);
        return matchGenre && matchService;
      }),
    [content.projects, genreFilter, serviceFilter],
  );

  const hasActiveFilter = genreFilter !== 'All' || serviceFilter !== 'All';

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

        {/* Interactive filter bar */}
        <div className="glass-panel rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={ui.filterGenreAria}>
            <span className="text-xs text-[#9fa3b2] mr-1">{ui.genreLabel}</span>
            {genres.map((genre) => {
              const active = genreFilter === genre;
              return (
                <button
                  key={genre}
                  type="button"
                  onClick={() => setGenreFilter(genre)}
                  className={`h-9 rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#e89d3c] text-[#07080b]'
                      : 'bg-white/[0.04] text-[#c7cad4] hover:bg-white/[0.09] hover:text-white'
                  }`}
                >
                  {translateTag(genre, locale)}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="service-filter" className="text-xs text-[#9fa3b2]">
              {ui.serviceLabel}
            </label>
            <select
              id="service-filter"
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              className="h-9 rounded-lg border border-white/[0.12] bg-[#0b0d12] px-3 text-xs text-[#f3f1ed] focus:border-[#e89d3c] focus:outline-none"
            >
              {services.map((svc) => (
                <option key={svc} value={svc} className="bg-[#0f1117]">
                  {translateTag(svc, locale)}
                </option>
              ))}
            </select>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={() => {
                  setGenreFilter('All');
                  setServiceFilter('All');
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.12] px-3 text-xs font-medium text-[#d4d6de] hover:text-white hover:border-white/[0.24] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{ui.reset}</span>
              </button>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="glass-panel rounded-2xl p-12 text-center">
            <p className="font-display text-xl font-bold text-[#f3f1ed]">{ui.emptyTitle}</p>
            <p className="mt-2 text-sm text-[#a4a8b6]">{ui.emptyBody}</p>
            <button
              type="button"
              onClick={() => {
                setGenreFilter('All');
                setServiceFilter('All');
              }}
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-[#e89d3c] px-4 text-xs font-semibold text-[#07080b] hover:bg-[#f2af57] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{ui.resetFilters}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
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
                    alt={`${project.title} ${ui.coverAltSuffix}`}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                </a>

                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs text-[#9fa3b2]">
                    {translateTag(project.genre, locale)} ·{' '}
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </p>
                  <h2 className="mt-2 font-display text-xl font-bold text-[#f3f1ed]">
                    <a
                      href={buildPath(locale, `/work/${project.slug}`)}
                      onClick={(e) => handleLink(e, buildPath(locale, `/work/${project.slug}`))}
                      className="hover:text-[#e89d3c] transition-colors"
                    >
                      {project.title}
                    </a>
                  </h2>
                  <p className="text-sm text-[#a4a8b6] mt-0.5">
                    {translateTag(project.artist, locale)}
                  </p>
                  <p className="text-xs text-[#7c8192] mt-2">
                    {project.services.map((s) => translateTag(s, locale)).join(' · ')}
                  </p>
                  <p className="text-sm leading-relaxed text-[#a4a8b6] mt-3 flex-1">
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

                  <div className="mt-5 pt-4 border-t border-white/[0.08]">
                    <a
                      href={buildPath(locale, `/work/${project.slug}`)}
                      onClick={(e) => handleLink(e, buildPath(locale, `/work/${project.slug}`))}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#f3f1ed] hover:text-[#e89d3c] transition-colors"
                    >
                      <span>{ui.viewDetails}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
