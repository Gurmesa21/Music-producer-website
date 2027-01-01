import { ArrowLeft } from 'lucide-react';
import { Locale } from '../types/content';
import { buildPath } from '../lib/router';
import { getUiCopy } from '../data/uiCopy';

interface NotFoundPageProps {
  locale: Locale;
  onNavigate: (to: string) => void;
}

export function NotFoundPage({ locale, onNavigate }: NotFoundPageProps) {
  const ui = getUiCopy(locale).notFound;
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="ambient-backdrop pt-14 sm:pt-16 pb-20">
      <div className="mx-auto max-w-xl px-5 text-center space-y-6">
        <p className="font-mono text-sm text-[#e89d3c] tabular-nums">404</p>
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#f3f1ed]">
          {ui.title}
        </h1>
        <p className="text-sm sm:text-base text-[#a4a8b6]">{ui.body}</p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={buildPath(locale, '/')}
            onClick={(e) => handleLink(e, buildPath(locale, '/'))}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#e89d3c] px-5 text-sm font-semibold text-[#07080b] hover:bg-[#f2af57] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{ui.home}</span>
          </a>
          <a
            href={buildPath(locale, '/work')}
            onClick={(e) => handleLink(e, buildPath(locale, '/work'))}
            className="inline-flex h-11 items-center rounded-lg border border-white/[0.15] px-5 text-sm font-medium text-[#f3f1ed] hover:bg-white/[0.06] transition-colors"
          >
            {ui.work}
          </a>
          <a
            href={buildPath(locale, '/contact')}
            onClick={(e) => handleLink(e, buildPath(locale, '/contact'))}
            className="inline-flex h-11 items-center rounded-lg border border-white/[0.15] px-5 text-sm font-medium text-[#f3f1ed] hover:bg-white/[0.06] transition-colors"
          >
            {ui.contact}
          </a>
        </div>
      </div>
    </div>
  );
}
