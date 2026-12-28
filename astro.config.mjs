import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://satyamsubham.vercel.app',
  build: {
    inlineStylesheets: 'auto',
  },
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});
