import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://technomotive.github.io',
  base: '/templates/04-book-corner',
  outDir: '../../dist/04-book-corner',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});
