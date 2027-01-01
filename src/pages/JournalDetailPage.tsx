import { useState } from 'react';
import { ArrowLeft, Check, Share2 } from 'lucide-react';
import { Locale, SiteContent } from '../types/content';
import { buildPath } from '../lib/router';
import { t } from '../data/demoContent';
import { getUiCopy, translateTag } from '../data/uiCopy';
import { MediaImage } from '../components/MediaImage';

interface JournalDetailPageProps {
  content: SiteContent;
  locale: Locale;
  slug: string;
  onNavigate: (to: string) => void;
}

export function JournalDetailPage({
  content,
  locale,
  slug,
  onNavigate,
}: JournalDetailPageProps) {
  const ui = getUiCopy(locale).journal;
  const [copied, setCopied] = useState(false);
  const post = content.journal.find((p) => p.slug === slug);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-5 sm:px-8 pt-12 pb-20 text-center">
        <h1 className="font-display text-3xl font-bold text-[#f3f1ed]">{ui.notFoundTitle}</h1>
        <a
          href={buildPath(locale, '/journal')}
          onClick={(e) => handleLink(e, buildPath(locale, '/journal'))}
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-[#e89d3c] px-5 text-sm font-semibold text-[#07080b]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{ui.backToJournal}</span>
        </a>
      </div>
    );
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="ambient-backdrop pt-8 sm:pt-10 lg:pt-11 pb-16 lg:pb-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8">
        <div className="flex items-center justify-between gap-4">
          <a
            href={buildPath(locale, '/journal')}
            onClick={(e) => handleLink(e, buildPath(locale, '/journal'))}
            className="inline-flex items-center gap-2 text-sm text-[#a4a8b6] hover:text-[#f3f1ed] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{ui.backToJournal}</span>
          </a>

          <button
            type="button"
            onClick={copyLink}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.12] px-3 text-xs font-medium text-[#d4d6de] hover:text-white cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                <span>{ui.linkCopied}</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{ui.share}</span>
              </>
            )}
          </button>
        </div>

        <header className="space-y-4">
          <p className="text-xs text-[#e89d3c] font-medium">
            {translateTag(post.category, locale)} ·{' '}
            <span className="font-mono tabular-nums">{post.date}</span> · {post.readMinutes}{' '}
            {ui.minRead}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.12] text-[#f3f1ed]">
            {t(post.title, locale)}
          </h1>
          <p className="text-sm text-[#9fa3b2]">
            {ui.by} {translateTag(post.author, locale)}
          </p>
        </header>

        <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d1017]">
          <MediaImage
            src={post.cover}
            alt={t(post.title, locale)}
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-5 text-base leading-[1.75] text-[#c7cad4]">
          {post.body.map((paragraph, idx) => (
            <p key={idx}>{t(paragraph, locale)}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
