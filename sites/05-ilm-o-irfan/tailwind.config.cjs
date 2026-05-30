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
        primary:   '#1a5c2e',
        secondary: '#c8a96e',
        accent:    '#e8f5ec',
        sitebg:    '#f0fff4',
        sitetext:  '#0d2e17',
      },
    },
  },
};
