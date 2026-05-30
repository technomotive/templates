import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://technomotive.github.io',
  base: '/templates/05-ilm-o-irfan',
  outDir: '../../dist/05-ilm-o-irfan',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});
