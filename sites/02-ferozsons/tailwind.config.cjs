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
        primary:   '#1a2f5e',
        secondary: '#c0392b',
        accent:    '#f8f9fa',
        sitebg:    '#ffffff',
        sitetext:  '#1a2f5e',
      },
    },
  },
};
