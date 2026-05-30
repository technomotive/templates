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
        primary:   '#6b21a8',
        secondary: '#ec4899',
        accent:    '#f3e8ff',
        sitebg:    '#fdf4ff',
        sitetext:  '#2e1065',
      },
    },
  },
};
