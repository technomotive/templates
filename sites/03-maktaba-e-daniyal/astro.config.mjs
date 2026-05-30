import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://technomotive.github.io',
  base: '/templates/03-maktaba-e-daniyal',
  outDir: '../../dist/03-maktaba-e-daniyal',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});
