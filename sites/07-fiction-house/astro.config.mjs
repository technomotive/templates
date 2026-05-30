import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://technomotive.github.io',
  base: '/templates/07-fiction-house',
  outDir: '../../dist/07-fiction-house',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});
