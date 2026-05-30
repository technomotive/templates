import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://technomotive.github.io',
  base: '/templates/08-jahangir-book-depot',
  outDir: '../../dist/08-jahangir-book-depot',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});
