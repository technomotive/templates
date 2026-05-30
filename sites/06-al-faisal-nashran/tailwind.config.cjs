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
        primary:   '#5c3d1e',
        secondary: '#c8a96e',
        accent:    '#f5ede0',
        sitebg:    '#fdf8f2',
        sitetext:  '#2c1a0e',
      },
    },
  },
};
