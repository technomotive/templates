/**
 * Shared Tailwind CSS Preset — Urdu Bazar Publisher Sites
 *
 * RTL-first configuration using CSS logical properties.
 * Each site extends this preset and adds its own theme colors.
 *
 * Logical property convention:
 *   ps-* / pe-*  → padding-inline-start / padding-inline-end
 *   ms-* / me-*  → margin-inline-start / margin-inline-end
 *   text-start   → text-align: start  (right in RTL)
 *   text-end     → text-align: end    (left in RTL)
 *   border-s-*   → border-inline-start
 *   rounded-s-*  → border-start-start-radius + border-end-start-radius
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [],  // Each site adds its own content paths
  theme: {
    extend: {
      fontFamily: {
        nastaliq: ['"Noto Nastaliq Urdu"', 'serif'],
        gulzar:   ['"Gulzar"', '"Noto Nastaliq Urdu"', 'serif'],
        naskh:    ['"Noto Naskh Arabic"', 'serif'],
      },
      lineHeight: {
        nastaliq: '2',      // Generous line-height for Nastaliq script
        display:  '1.6',
      },
      fontSize: {
        'urdu-sm':   ['1rem',    { lineHeight: '2' }],
        'urdu-base': ['1.125rem',{ lineHeight: '2' }],
        'urdu-lg':   ['1.25rem', { lineHeight: '1.8' }],
        'urdu-xl':   ['1.5rem',  { lineHeight: '1.6' }],
        'urdu-2xl':  ['1.875rem',{ lineHeight: '1.6' }],
        'urdu-3xl':  ['2.25rem', { lineHeight: '1.4' }],
        'urdu-4xl':  ['3rem',    { lineHeight: '1.3' }],
        'urdu-5xl':  ['3.75rem', { lineHeight: '1.2' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      maxWidth: {
        'site': '1200px',
      },
      borderWidth: {
        '3': '3px',
      },
    },
  },
  plugins: [],
};
