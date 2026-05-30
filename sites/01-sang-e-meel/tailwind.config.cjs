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
        primary:   '#6b1f2a',
        secondary: '#c8a96e',
        accent:    '#f5e6c8',
        sitebg:    '#faf7f2',
        sitetext:  '#2c1a0e',
      },
    },
  },
};
