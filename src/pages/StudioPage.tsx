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

const PRODUCER_BIO = {
  en: 'I am Samuel Melaku — music arranger, mixing and mastering engineer, and songwriter at Novel Music Studio. Every project begins with vocal guidance and honest musical direction, combining traditional Ethiopian character with modern production clarity.',
  am: 'ሳሙኤል መላኩ እባላለሁ — የሙዚቃ አቀናባሪ፣ Mixing እና Mastering Engineer እንዲሁም የዜማ ደራሲ። እያንዳንዱን ፕሮጀክት ከነፃ የድምፅ መመሪያ እና ባህላዊ ውበትን ከዘመናዊ ጥራት ጋር በማዋሃድ እንሰራለን።',
  om: 'Maqaan koo Saamu’eel Malaakuudha — qindeessaa muuziqaa, injiinara makiingii fi masteringii, fi barreessaa yeedaloo. Pirojektii hunda qajeelfama sagalee fi miidhagina aadaa qulqullina ammayyaa wajjin walitti fiduun hojjenna.',
} as const;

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
            A creative recording home in Adama
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#a4a8b6]">
            {content.brand.name} blends traditional Ethiopian and Afaan Oromoo roots with modern
            music production — giving independent artists, vocalists and storytellers generous
            studio time, vocal coaching and reliable delivery dates.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d1017] aspect-[4/3] lg:aspect-auto">
            <MediaImage
              src={ASSETS.controlRoom}
              alt="Novel Music Studio control room and workstations in Adama"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 glass-panel rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#f3f1ed]">
                Built for clarity and real studio comfort
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#a4a8b6]">
                Whether recording vocals for an Afrobeat single, crafting a full traditional-modern
                arrangement, producing a cover or mashup, recording Nesheed or scoring a film, our
                workflow keeps every stage transparent and focused.
              </p>
            </div>
            <div className="pt-5 border-t border-white/[0.08] flex flex-col gap-3">
              <div className="text-xs text-[#9fa3b2] space-y-1">
                <p className="font-medium text-[#d4d6de]">Working hours</p>
                <p>{t(content.brand.contact.hours, locale)}</p>
              </div>
              <a
                href={buildPath(locale, '/contact')}
                onClick={(e) => handleLink(e, buildPath(locale, '/contact'))}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#e89d3c] hover:text-[#f2af57] transition-colors"
              >
                <span>Plan your session</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Studio Facility Gallery */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#f3f1ed]">Inside the facility</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel rounded-2xl overflow-hidden flex flex-col">
              <div className="aspect-square overflow-hidden bg-[#0d1017]">
                <MediaImage
                  src={ASSETS.studioVocalBooth}
                  alt="Novel Music Studio dedicated acoustic vocal booth with condenser microphone and control room window"
                  width={1200}
                  height={1200}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="font-mono text-xs text-[#e89d3c] mb-2">01.</p>
                <h3 className="font-display text-lg font-bold text-[#f3f1ed]">
                  Dedicated Vocal Booth
                </h3>
                <p className="mt-2 text-sm text-[#a4a8b6]">
                  Treated acoustic room with condenser microphone, reflection filter, cue mixer, and
                  direct sightline to the control room — paired with complimentary vocal coaching.
                </p>
              </div>
            </div>

            <div className="glass-panel rounded-2xl overflow-hidden flex flex-col">
              <div className="aspect-square overflow-hidden bg-[#0d1017]">
                <MediaImage
                  src={ASSETS.studioLounge}
                  alt="Novel Music Studio artist lounge with analog synth station and outboard gear rack"
                  width={1200}
                  height={1200}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="font-mono text-xs text-[#e89d3c] mb-2">02.</p>
                <h3 className="font-display text-lg font-bold text-[#f3f1ed]">
                  Artist Lounge & Analog Synth Corner
                </h3>
                <p className="mt-2 text-sm text-[#a4a8b6]">
                  Comfortable listening lounge for writing and session breaks alongside hardware
                  synths and outboard processing gear.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-panel rounded-2xl overflow-hidden flex flex-col">
              <div className="aspect-[4/3] overflow-hidden bg-[#0d1017]">
                <MediaImage
                  src={ASSETS.studioDeskVertical}
                  alt="Novel Music Studio production desk and monitors"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="font-mono text-xs text-[#e89d3c] mb-2">03.</p>
                <h3 className="font-display text-lg font-bold text-[#f3f1ed]">Production Desk</h3>
                <p className="mt-2 text-sm text-[#a4a8b6]">
                  Dual MIDI controllers, calibrated studio monitors and organized arrangement workflow.
                </p>
              </div>
            </div>

            <div className="glass-panel rounded-2xl overflow-hidden flex flex-col">
              <div className="aspect-[4/3] overflow-hidden bg-[#0d1017]">
                <MediaImage
                  src={ASSETS.studioControlAngle}
                  alt="Novel Music Studio mixing workstation and recording corner"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="font-mono text-xs text-[#e89d3c] mb-2">04.</p>
                <h3 className="font-display text-lg font-bold text-[#f3f1ed]">
                  Mixing & Recording Setup
                </h3>
                <p className="mt-2 text-sm text-[#a4a8b6]">
                  Focused tracking and editing environment built for modern clarity and smooth takes.
                </p>
              </div>
            </div>

            <div className="glass-panel rounded-2xl overflow-hidden flex flex-col">
              <div className="aspect-[4/3] overflow-hidden bg-[#0d1017]">
                <MediaImage
                  src={ASSETS.controlRoom}
                  alt="Novel Music Studio full control room view"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="font-mono text-xs text-[#e89d3c] mb-2">05.</p>
                <h3 className="font-display text-lg font-bold text-[#f3f1ed]">
                  Remote Collaboration
                </h3>
                <p className="mt-2 text-sm text-[#a4a8b6]">
                  Direct phone & WhatsApp workflow supporting artists in Addis Ababa and worldwide.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Producer Profile */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-8 border-t border-white/[0.08]">
          <div className="lg:col-span-5 aspect-square overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d1017]">
            <MediaImage
              src={ASSETS.producerPortrait}
              alt="Samuel Melaku — Owner & Producer at Novel Music Studio"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium text-[#e89d3c]">
              Owner & Lead Producer
            </p>
            <h2 className="font-display text-3xl font-bold text-[#f3f1ed]">
              {locale === 'am' ? 'ሳሙኤል መላኩ' : locale === 'om' ? 'Saamu’eel Malaakuu' : 'Samuel Melaku'}
            </h2>
            <p className="text-sm font-medium text-[#d4d6de]">
              {locale === 'am'
                ? 'ሙዚቃ አቀናባሪ · Mixing & Mastering Engineer · የዜማ ደራሲ'
                : 'Music Arranger · Mixing & Mastering Engineer · Songwriter'}
            </p>
            <p className="text-base leading-relaxed text-[#a4a8b6]">
              {PRODUCER_BIO[locale]}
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
