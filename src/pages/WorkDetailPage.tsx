import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Locale, SiteContent } from '../types/content';
import { buildPath } from '../lib/router';
import { t } from '../data/demoContent';
import { MediaImage } from '../components/MediaImage';
import { AudioPlayer } from '../components/AudioPlayer';

interface WorkDetailPageProps {
  content: SiteContent;
  locale: Locale;
  slug: string;
  onNavigate: (to: string) => void;
}

export function WorkDetailPage({ content, locale, slug, onNavigate }: WorkDetailPageProps) {
  const project = content.projects.find((p) => p.slug === slug);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-5 sm:px-8 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-[#f3f1ed]">Project not found</h1>
        <p className="mt-3 text-sm text-[#a4a8b6]">
          The requested release could not be located in the current catalogue.
        </p>
        <a
          href={buildPath(locale, '/work')}
          onClick={(e) => handleLink(e, buildPath(locale, '/work'))}
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-[#e89d3c] px-5 text-sm font-semibold text-[#07080b]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Selected Work</span>
        </a>
      </div>
    );
  }

  const related = content.projects.filter((p) => p.slug !== project.slug);

  return (
    <div className="ambient-backdrop py-14 lg:py-22">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-14">
        <a
          href={buildPath(locale, '/work')}
          onClick={(e) => handleLink(e, buildPath(locale, '/work'))}
          className="inline-flex items-center gap-2 text-sm text-[#a4a8b6] hover:text-[#f3f1ed] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Selected Work</span>
        </a>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 aspect-square overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d1017]">
            <MediaImage
              src={project.cover}
              alt={`${project.title} cover image`}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs text-[#e89d3c] font-medium mb-2">
                {project.genre} · <span className="font-mono tabular-nums">{project.year}</span>
                {project.demo ? ' · Demo concept' : ''}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#f3f1ed]">
                {project.title}
              </h1>
              <p className="mt-2 text-lg text-[#a4a8b6]">{project.artist}</p>
            </div>

            <AudioPlayer
              variant="full"
              track={{
                id: project.slug,
                title: project.title,
                artist: project.artist,
                src: project.audio,
                cover: project.cover,
              }}
              durationHint={project.durationHint}
            />

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#c7cad4]">
              <p>{t(project.description, locale)}</p>
              <p className="text-[#a4a8b6]">{t(project.brief, locale)}</p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-white/[0.08] text-sm">
              <div>
                <dt className="text-xs text-[#7c8192]">Studio roles</dt>
                <dd className="mt-1 text-[#f3f1ed]">{project.services.join(', ')}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#7c8192]">Credits</dt>
                <dd className="mt-1 text-[#f3f1ed]">{project.credits}</dd>
              </div>
            </dl>

            <div className="pt-2">
              <a
                href={buildPath(locale, '/contact', '#enquiry')}
                onClick={(e) => handleLink(e, buildPath(locale, '/contact', '#enquiry'))}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#e89d3c] px-5 text-sm font-semibold text-[#07080b] hover:bg-[#f2af57] transition-colors"
              >
                <span>{t(content.cta.book, locale)}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Related work */}
        <section className="pt-12 border-t border-white/[0.08]">
          <h2 className="font-display text-2xl font-bold text-[#f3f1ed] mb-7">Related projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {related.map((item) => (
              <a
                key={item.slug}
                href={buildPath(locale, `/work/${item.slug}`)}
                onClick={(e) => handleLink(e, buildPath(locale, `/work/${item.slug}`))}
                className="glass-panel-interactive rounded-2xl p-4 flex items-center gap-4"
              >
                <div className="w-24 h-24 shrink-0 overflow-hidden rounded-xl bg-[#0d1017]">
                  <MediaImage
                    src={item.cover}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#9fa3b2]">
                    {item.genre} · {item.year}
                  </p>
                  <p className="font-display text-lg font-bold text-[#f3f1ed] truncate mt-1">
                    {item.title}
                  </p>
                  <p className="text-sm text-[#a4a8b6] truncate">{item.artist}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
