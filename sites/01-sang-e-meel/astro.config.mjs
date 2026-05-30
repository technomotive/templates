import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://technomotive.github.io',
  base: '/templates/01-sang-e-meel',
  outDir: '../../dist/01-sang-e-meel',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});
