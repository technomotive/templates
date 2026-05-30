const sharedPreset = require('../../shared/tailwind.preset.cjs');

/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [sharedPreset],
  content: [
    './src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte}',
  ],
  theme: {
    extend: {
      colors: {
        primary:   '#1a1a1a',
        secondary: '#f5c518',
        accent:    '#2a2a2a',
        sitebg:    '#111111',
        sitetext:  '#f5f5f5',
      },
    },
  },
};
