// Design tokens. Loaded by src/index.css through @config.
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#EEEEEC', // page background
        white: '#FFFFFF',
        ink: '#0D1D3E', // text, dark buttons and dark sections
        body: '#4A4A47', // body grey
        muted: {
          DEFAULT: '#5C5C58',
          light: '#6B6B67',
        },
        line: {
          DEFAULT: '#DCDCD8', // borders
          strong: '#CFCFCA',
        },
        accent: '#005CE6', // text, links, icons and highlights
        brand: '#0066FF', // logo blue: only the logo and large decorative shapes
        error: '#B3261E', // form errors
        lead: '#3E3E3B', // hero paragraph, footer links
        navy: {
          DEFAULT: '#0D1B3E', // MBA Safar card
          soft: '#A9B6D6',
        },
        charcoal: '#1A1A19', // Global FUT Services card
        ondark: {
          DEFAULT: '#C9C9C4', // text on ink
          soft: '#B5B5B0',
          muted: '#A3A39E',
        },
      },
      fontFamily: {
        heading: ['"Inter Tight"', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
}
