import { ArrowLeft } from 'lucide-react';
import { Locale, SiteContent } from '../types/content';
import { buildPath } from '../lib/router';

interface PrivacyPageProps {
  content: SiteContent;
  locale: Locale;
  onNavigate: (to: string) => void;
}

export function PrivacyPage({ content, locale, onNavigate }: PrivacyPageProps) {
  return (
    <div className="ambient-backdrop py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8">
        <a
          href={buildPath(locale, '/')}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(buildPath(locale, '/'));
          }}
          className="inline-flex items-center gap-2 text-sm text-[#a4a8b6] hover:text-[#f3f1ed] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </a>

        <header>
          <p className="text-xs font-medium text-[#e89d3c] mb-3">Privacy</p>
          <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#f3f1ed]">
            Privacy Policy
          </h1>
          <p className="mt-3 text-xs text-[#9fa3b2]">
            Draft policy — have legal counsel or the studio owner review before production launch.
          </p>
        </header>

        <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-6 text-sm leading-relaxed text-[#c7cad4]">
          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-[#f3f1ed]">
              1. Information you share
            </h2>
            <p className="text-[#a4a8b6]">
              When you submit a session enquiry on {content.brand.name}, we collect the details you
              voluntarily enter, such as your name, email address, optional phone/WhatsApp number,
              artist or project name, requested service, genre, timeline, optional budget range and
              message.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-[#f3f1ed]">
              2. How enquiries are processed
            </h2>
            <p className="text-[#a4a8b6]">
              Enquiry forms are submitted securely over HTTPS through Web3Forms, a third-party form
              forwarding service, solely to deliver your message to the studio inbox and respond to
              your request. We do not sell or rent your enquiry details.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-[#f3f1ed]">
              3. Content delivery & analytics
            </h2>
            <p className="text-[#a4a8b6]">
              Public studio portfolio information may be retrieved from Sanity CMS. No third-party
              advertising trackers or marketing cookies are required to browse this site.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-[#f3f1ed]">4. Contact</h2>
            <p className="text-[#a4a8b6]">
              To request deletion or correction of an enquiry message you have sent, email{' '}
              <a
                href={`mailto:${content.brand.contact.email}`}
                className="text-[#f3f1ed] underline underline-offset-2 hover:text-[#e89d3c]"
              >
                {content.brand.contact.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
