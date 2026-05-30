import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://technomotive.github.io',
  base: '/templates/10-mavra-publishers',
  outDir: '../../dist/10-mavra-publishers',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});
