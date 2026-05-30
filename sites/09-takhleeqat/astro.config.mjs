import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://technomotive.github.io',
  base: '/templates/09-takhleeqat',
  outDir: '../../dist/09-takhleeqat',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});
