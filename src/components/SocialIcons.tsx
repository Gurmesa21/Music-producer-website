import { isValidExternalUrl } from '../lib/env';

interface SocialsMap {
  instagram: string;
  youtube: string;
  tiktok: string;
  spotify: string;
  soundcloud: string;
}

interface SocialIconsProps {
  socials: SocialsMap;
}

const ITEMS: Array<{
  key: keyof SocialsMap;
  label: string;
  path: string;
}> = [
  {
    key: 'instagram',
    label: 'Instagram',
    path: 'M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 5a5 5 0 100 10 5 5 0 000-10zm6.5-.2a1.2 1.2 0 10-2.4 0 1.2 1.2 0 002.4 0z',
  },
  {
    key: 'youtube',
    label: 'YouTube',
    path: 'M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 00-1.8 1.8A26 26 0 002 12a26 26 0 00.4 4.8 2.5 2.5 0 001.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8A26 26 0 0022 12a26 26 0 00-.4-4.8zM10 15V9l5.2 3L10 15z',
  },
  {
    key: 'tiktok',
    label: 'TikTok',
    path: 'M16.5 3c.5 2.2 2 3.8 4.2 4.1v3c-1.5 0-3-.5-4.2-1.3v6.2a5.5 5.5 0 11-5.5-5.5c.4 0 .8 0 1.2.1v3.1a2.5 2.5 0 101.8 2.4V3h2.5z',
  },
  {
    key: 'spotify',
    label: 'Spotify',
    path: 'M12 2a10 10 0 100 20 10 10 0 000-20zm4.6 14.4a.8.8 0 01-1.1.2c-2.9-1.8-6.6-2.2-11-1.2a.8.8 0 11-.4-1.5c4.8-1.1 8.9-.6 12.2 1.4.4.2.5.7.3 1.1zm1.2-2.7a1 1 0 01-1.3.3c-3.4-2.1-8.5-2.7-12.5-1.5a1 1 0 01-.6-1.9c4.5-1.4 10.2-.7 14 1.7.5.3.6.9.4 1.4zm.1-2.8C13.9 8.5 7.2 8.3 3.4 9.4a1.2 1.2 0 11-.7-2.2c4.4-1.3 11.7-1.1 16.3 1.7a1.2 1.2 0 11-1.1 2z',
  },
  {
    key: 'soundcloud',
    label: 'SoundCloud',
    path: 'M7 17h11a3.5 3.5 0 00.4-7 5.5 5.5 0 00-10.3-1.4A4 4 0 007 17zm-3-5.5a.8.8 0 011.6 0v4.7a.8.8 0 01-1.6 0v-4.7zm-2.5 1.8a.7.7 0 011.4 0v2.6a.7.7 0 01-1.4 0v-2.6z',
  },
];

export function SocialIcons({ socials }: SocialIconsProps) {
  const active = ITEMS.filter((item) => isValidExternalUrl(socials[item.key]));
  if (active.length === 0) return null;

  return (
    <div className="flex items-center gap-2.5" aria-label="Social profiles">
      {active.map((item) => (
        <a
          key={item.key}
          href={socials[item.key]}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          title={item.label}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] text-[#a4a8b6] hover:text-[#f3f1ed] hover:border-[#e89d3c]/50 transition-colors"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4 fill-current"
            aria-hidden="true"
          >
            <path d={item.path} />
          </svg>
        </a>
      ))}
    </div>
  );
}
