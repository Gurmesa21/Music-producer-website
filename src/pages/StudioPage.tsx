import { ArrowRight } from 'lucide-react';
import { Locale, SiteContent } from '../types/content';
import { buildPath } from '../lib/router';
import { ASSETS, t } from '../data/demoContent';
import { MediaImage } from '../components/MediaImage';

interface StudioPageProps {
  content: SiteContent;
  locale: Locale;
  onNavigate: (to: string) => void;
}

export function StudioPage({ content, locale, onNavigate }: StudioPageProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="ambient-backdrop py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-20">
        <header className="max-w-3xl">
          <p className="text-xs font-medium text-[#e89d3c] mb-3">About the Studio</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#f3f1ed]">
            A focused creative space in Addis Ababa
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#a4a8b6]">
            {content.brand.name} is designed around calm, attentive collaboration—where modern
            production workflows meet the nuance of live vocal and acoustic Ethiopian performance.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d1017] aspect-[16/10] lg:aspect-auto">
            <MediaImage
              src={ASSETS.controlRoom}
              alt="Control room environment (concept placeholder photo)"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 glass-panel rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#f3f1ed]">
                Built for clarity, not clutter
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#a4a8b6]">
                Whether tracking intimate lead vocals, layering krar and percussion, or mixing a
                full-length release, sessions are structured around preparation, comfort and
                dependable monitoring.
              </p>
            </div>
            <div className="pt-5 border-t border-white/[0.08] text-xs text-[#9fa3b2] space-y-1">
              <p className="font-medium text-[#d4d6de]">Location context</p>
              <p>{content.brand.location.label}</p>
              <p>Timezone: {content.brand.location.timezone}</p>
            </div>
          </div>
        </div>

        {/* Rooms & Workflow */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel rounded-2xl p-7">
            <p className="font-mono text-xs text-[#e89d3c] mb-3">01.</p>
            <h3 className="font-display text-xl font-bold text-[#f3f1ed]">Control Room</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#a4a8b6]">
              Balanced listening room prepared for production direction, arrangement reviews, mixing
              and mastering revisions.
            </p>
          </div>
          <div className="glass-panel rounded-2xl p-7">
            <p className="font-mono text-xs text-[#e89d3c] mb-3">02.</p>
            <h3 className="font-display text-xl font-bold text-[#f3f1ed]">Vocal & Tracking Space</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#a4a8b6]">
              Controlled acoustics for expressive lead vocals, harmonies, acoustic strings and
              spoken-word podcast recording.
            </p>
          </div>
          <div className="glass-panel rounded-2xl p-7">
            <p className="font-mono text-xs text-[#e89d3c] mb-3">03.</p>
            <h3 className="font-display text-xl font-bold text-[#f3f1ed]">Remote Exchange</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#a4a8b6]">
              Structured stem upload and revision notes so diaspora artists and international teams
              can collaborate smoothly.
            </p>
          </div>
        </section>

        {/* Producer note */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-4 border-t border-white/[0.08]">
          <div className="lg:col-span-5 aspect-square overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d1017]">
            <MediaImage
              src={ASSETS.producerPortrait}
              alt="Lead producer concept portrait"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium text-[#e89d3c]">Creative Direction</p>
            <h2 className="font-display text-3xl font-bold text-[#f3f1ed]">
              Keep the artist’s identity at the center
            </h2>
            <p className="text-base leading-relaxed text-[#a4a8b6]">
              No two records should sound stamped from the same preset. Every project begins with
              the lyric, the voice and the rhythm that naturally fits the story—then builds modern
              production depth around it.
            </p>
            <p className="text-xs text-[#7c8192]">
              Note: Verified studio room specs, hardware list and real producer biography can be
              updated directly in Sanity CMS before launch. All imagery shown here is AI-generated
              concept placeholder photography.
            </p>
            <div className="pt-2">
              <a
                href={buildPath(locale, '/contact')}
                onClick={(e) => handleLink(e, buildPath(locale, '/contact'))}
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#e89d3c] px-6 text-sm font-semibold text-[#07080b] hover:bg-[#f2af57] transition-colors"
              >
                <span>{t(content.cta.book, locale)}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
