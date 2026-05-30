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
        primary:   '#0d7c7c',
        secondary: '#f0a500',
        accent:    '#e8f7f7',
        sitebg:    '#f5ffff',
        sitetext:  '#0d3333',
      },
    },
  },
};
