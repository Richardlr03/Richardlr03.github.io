import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { identity } from './src/data/content.ts';

/** Fills the %PLACEHOLDERS% in index.html so page metadata also comes from the content file. */
const contentMeta = (): Plugin => ({
  name: 'content-meta',
  transformIndexHtml: (html) =>
    html
      .replaceAll('%NAME%', identity.name)
      .replaceAll('%TAGLINE%', identity.tagline)
      .replaceAll('%INTRO%', identity.intro),
});

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), contentMeta()],
});
