import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://technomotive.github.io',
  base: '/templates/02-ferozsons',
  outDir: '../../dist/02-ferozsons',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});
