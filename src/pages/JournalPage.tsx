import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { Locale, SiteContent } from '../types/content';
import { buildPath } from '../lib/router';
import { t } from '../data/demoContent';
import { getUiCopy, translateTag } from '../data/uiCopy';
import { MediaImage } from '../components/MediaImage';

interface JournalPageProps {
  content: SiteContent;
  locale: Locale;
  onNavigate: (to: string) => void;
}

export function JournalPage({ content, locale, onNavigate }: JournalPageProps) {
  const ui = getUiCopy(locale).journal;
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    content.journal.forEach((post) => set.add(post.category));
    return Array.from(set);
  }, [content.journal]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return content.journal.filter((post) => {
      const matchCat = category === 'All' || post.category === category;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        t(post.title, locale).toLowerCase().includes(q) ||
        t(post.excerpt, locale).toLowerCase().includes(q)
      );
    });
  }, [content.journal, category, query, locale]);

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

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label={ui.filterAria}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`h-9 rounded-lg px-3.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  category === cat
                    ? 'bg-[#e89d3c] text-[#07080b]'
                    : 'bg-white/[0.04] text-[#c7cad4] hover:bg-white/[0.09] hover:text-white'
                }`}
              >
                {translateTag(cat, locale)}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="w-4 h-4 text-[#7c8192] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ui.searchPlaceholder}
              aria-label={ui.searchAria}
              className="w-full h-10 rounded-lg border border-white/[0.12] bg-[#0b0d12] pl-9 pr-3 text-sm text-[#f3f1ed] placeholder:text-[#6f7485] focus:border-[#e89d3c] focus:outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="glass-panel rounded-2xl p-12 text-center">
            <p className="font-display text-xl font-bold text-[#f3f1ed]">{ui.emptyTitle}</p>
            <p className="mt-2 text-sm text-[#a4a8b6]">{ui.emptyBody}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post) => (
              <article
                key={post.slug}
                className="glass-panel-interactive rounded-2xl overflow-hidden flex flex-col"
              >
                <a
                  href={buildPath(locale, `/journal/${post.slug}`)}
                  onClick={(e) => handleLink(e, buildPath(locale, `/journal/${post.slug}`))}
                  className="block aspect-[16/9] overflow-hidden bg-[#0d1017]"
                >
                  <MediaImage
                    src={post.cover}
                    alt={t(post.title, locale)}
                    width={1200}
                    height={670}
                    className="w-full h-full object-cover"
                  />
                </a>
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <p className="text-xs text-[#9fa3b2]">
                    {translateTag(post.category, locale)} ·{' '}
                    <span className="font-mono tabular-nums">{post.date}</span> ·{' '}
                    {post.readMinutes} {ui.minRead}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#f3f1ed]">
                    <a
                      href={buildPath(locale, `/journal/${post.slug}`)}
                      onClick={(e) => handleLink(e, buildPath(locale, `/journal/${post.slug}`))}
                      className="hover:text-[#e89d3c] transition-colors"
                    >
                      {t(post.title, locale)}
                    </a>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#a4a8b6] flex-1">
                    {t(post.excerpt, locale)}
                  </p>
                  <div className="mt-5 pt-4 border-t border-white/[0.08]">
                    <a
                      href={buildPath(locale, `/journal/${post.slug}`)}
                      onClick={(e) => handleLink(e, buildPath(locale, `/journal/${post.slug}`))}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#f3f1ed] hover:text-[#e89d3c] transition-colors"
                    >
                      <span>{ui.readArticle}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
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
