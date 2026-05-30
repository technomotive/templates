import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://technomotive.github.io',
  base: '/templates/06-al-faisal-nashran',
  outDir: '../../dist/06-al-faisal-nashran',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});
