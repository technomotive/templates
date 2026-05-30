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
        primary:   '#9d4e6b',
        secondary: '#c8a96e',
        accent:    '#fdf2f5',
        sitebg:    '#fff9fb',
        sitetext:  '#4a1529',
      },
    },
  },
};
