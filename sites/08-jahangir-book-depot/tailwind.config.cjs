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
        primary:   '#8b1c1c',
        secondary: '#f5e6c8',
        accent:    '#fdf5ec',
        sitebg:    '#fffaf5',
        sitetext:  '#2c0f0f',
      },
    },
  },
};
