import { ArrowRight } from 'lucide-react';
import { Locale, SiteContent } from '../types/content';
import { buildPath } from '../lib/router';
import { ASSETS, t } from '../data/demoContent';
import { getUiCopy } from '../data/uiCopy';
import { MediaImage } from '../components/MediaImage';

interface StudioPageProps {
  content: SiteContent;
  locale: Locale;
  onNavigate: (to: string) => void;
}

export function StudioPage({ content, locale, onNavigate }: StudioPageProps) {
  const ui = getUiCopy(locale).studio;
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const featuredFacilities = [
    { ...ui.facilities[0], src: ASSETS.studioVocalBooth },
    { ...ui.facilities[1], src: ASSETS.studioLounge },
  ];
  const roomFacilities = [
    { ...ui.facilities[2], src: ASSETS.studioDeskVertical },
    { ...ui.facilities[3], src: ASSETS.studioControlAngle },
    { ...ui.facilities[4], src: ASSETS.controlRoom },
  ];

  return (
    <div className="ambient-backdrop py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-20">
        <header className="max-w-3xl">
          <p className="text-xs font-medium text-[#e89d3c] mb-3">{ui.eyebrow}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#f3f1ed]">
            {ui.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#a4a8b6]">
            {content.brand.name} {ui.intro}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d1017] aspect-[4/3] lg:aspect-auto">
            <MediaImage
              src={ASSETS.controlRoom}
              alt={ui.controlRoomAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 glass-panel rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#f3f1ed]">{ui.cardTitle}</h2>
              <p className="mt-4 text-sm leading-relaxed text-[#a4a8b6]">{ui.cardBody}</p>
            </div>
            <div className="pt-5 border-t border-white/[0.08] flex flex-col gap-3">
              <div className="text-xs text-[#9fa3b2] space-y-1">
                <p className="font-medium text-[#d4d6de]">{ui.workingHours}</p>
                <p>{t(content.brand.contact.hours, locale)}</p>
              </div>
              <a
                href={buildPath(locale, '/contact')}
                onClick={(e) => handleLink(e, buildPath(locale, '/contact'))}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#e89d3c] hover:text-[#f2af57] transition-colors"
              >
                <span>{ui.planSession}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Studio Facility Gallery */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#f3f1ed]">{ui.facilityTitle}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredFacilities.map((facility) => (
              <div key={facility.num} className="glass-panel rounded-2xl overflow-hidden flex flex-col">
                <div className="aspect-square overflow-hidden bg-[#0d1017]">
                  <MediaImage
                    src={facility.src}
                    alt={facility.alt}
                    width={1200}
                    height={1200}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="font-mono text-xs text-[#e89d3c] mb-2">{facility.num}</p>
                  <h3 className="font-display text-lg font-bold text-[#f3f1ed]">{facility.title}</h3>
                  <p className="mt-2 text-sm text-[#a4a8b6]">{facility.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roomFacilities.map((facility) => (
              <div key={facility.num} className="glass-panel rounded-2xl overflow-hidden flex flex-col">
                <div className="aspect-[4/3] overflow-hidden bg-[#0d1017]">
                  <MediaImage
                    src={facility.src}
                    alt={facility.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="font-mono text-xs text-[#e89d3c] mb-2">{facility.num}</p>
                  <h3 className="font-display text-lg font-bold text-[#f3f1ed]">{facility.title}</h3>
                  <p className="mt-2 text-sm text-[#a4a8b6]">{facility.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Producer Profile */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-8 border-t border-white/[0.08]">
          <div className="lg:col-span-5 aspect-square overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d1017]">
            <MediaImage
              src={ASSETS.producerPortrait}
              alt={ui.producerName}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium text-[#e89d3c]">{ui.ownerEyebrow}</p>
            <h2 className="font-display text-3xl font-bold text-[#f3f1ed]">{ui.producerName}</h2>
            <p className="text-sm font-medium text-[#d4d6de]">{ui.producerRoles}</p>
            <p className="text-base leading-relaxed text-[#a4a8b6]">{ui.producerBio}</p>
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
