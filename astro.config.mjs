import { defineConfig } from 'astro/config';

export default defineConfig({
  // Switch back to 'https://tanmayagarwal.is-a.dev' once is-a-dev/register#65998 is merged.
  site: 'https://tanmay-portfolio-teal.vercel.app',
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
