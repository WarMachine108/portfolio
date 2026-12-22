import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tanmayagarwal.is-a.dev',
  prefetch: {
    defaultStrategy: 'hover',
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
