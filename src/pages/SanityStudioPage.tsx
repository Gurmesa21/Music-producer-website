import { useMemo } from 'react';
import { Studio, defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { ArrowLeft, Settings } from 'lucide-react';
import { envConfig, isSanityConfigured } from '../lib/env';
import { schemaTypes } from '../cms/schemaTypes';

interface SanityStudioPageProps {
  onNavigate: (to: string) => void;
}

export default function SanityStudioPage({ onNavigate }: SanityStudioPageProps) {
  const studioConfig = useMemo(() => {
    if (!isSanityConfigured) return null;
    return defineConfig({
      name: 'novel-music-studio',
      title: `${envConfig.studioName} CMS`,
      projectId: envConfig.sanityProjectId,
      dataset: envConfig.sanityDataset,
      basePath: '/studio',
      plugins: [structureTool()],
      schema: {
        types: schemaTypes,
      },
    });
  }, []);

  if (!studioConfig) {
    return (
      <div className="min-h-screen bg-[#07080b] text-[#f3f1ed] flex items-center justify-center p-6">
        <div className="max-w-lg w-full glass-panel rounded-2xl p-8 space-y-5">
          <div className="flex items-center gap-3 text-[#e89d3c]">
            <Settings className="w-5 h-5" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.12em]">Sanity CMS Setup</p>
          </div>

          <h1 className="font-display text-2xl font-bold text-[#f3f1ed]">
            Connect your Sanity project
          </h1>

          <p className="text-sm leading-relaxed text-[#a4a8b6]">
            The Sanity Studio editor is mounted at <code className="font-mono text-[#f3f1ed]">/studio</code>.
            Configure these environment variables in your Cloudflare Worker settings and redeploy to
            launch the CMS:
          </p>

          <ul className="space-y-2 rounded-xl border border-white/[0.08] bg-[#0b0d12] p-4 font-mono text-xs text-[#d4d6de]">
            <li>VITE_SANITY_PROJECT_ID</li>
            <li>VITE_SANITY_DATASET</li>
          </ul>

          <div className="text-xs leading-relaxed text-[#9fa3b2] space-y-1.5">
            <p>
              In your Sanity project dashboard (<span className="text-[#d4d6de]">API → CORS origins</span>), add:
            </p>
            <p className="font-mono text-[#f3f1ed] break-all">
              https://music-producer-website.gurmesateklemariam.workers.dev
            </p>
            <p>Enable <strong className="text-[#d4d6de]">Allow credentials</strong> so Studio sign-in works.</p>
          </div>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#e89d3c] px-4 text-xs font-semibold text-[#07080b] hover:bg-[#f2af57] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to website</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[100dvh] w-full overflow-hidden bg-[#101112]">
      <Studio config={studioConfig} />
    </div>
  );
}
