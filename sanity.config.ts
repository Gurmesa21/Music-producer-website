import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './src/cms/schemaTypes';

const viteEnv =
  typeof import.meta !== 'undefined' && (import.meta as { env?: Record<string, string | undefined> }).env
    ? (import.meta as { env: Record<string, string | undefined> }).env
    : {};

const projectId =
  viteEnv.VITE_SANITY_PROJECT_ID ||
  (typeof process !== 'undefined' ? process.env.VITE_SANITY_PROJECT_ID : '') ||
  '';

const dataset =
  viteEnv.VITE_SANITY_DATASET ||
  (typeof process !== 'undefined' ? process.env.VITE_SANITY_DATASET : '') ||
  'production';

export default defineConfig({
  name: 'novel-music-studio',
  title: viteEnv.VITE_STUDIO_NAME || 'Novel Music Studio CMS',
  projectId,
  dataset,
  basePath: '/studio',
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
});
