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
        primary:   '#2c2c2c',
        secondary: '#8b7355',
        accent:    '#f5f0e8',
        sitebg:    '#fdfbf7',
        sitetext:  '#1a1a1a',
      },
    },
  },
};
