// Design tokens. Loaded by src/index.css through @config.
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#EEEEEC', // page background
        white: '#FFFFFF',
        ink: '#111110', // text
        body: '#4A4A47', // body grey
        muted: {
          DEFAULT: '#5C5C58',
          light: '#6B6B67',
        },
        line: {
          DEFAULT: '#DCDCD8', // borders
          strong: '#CFCFCA',
        },
        accent: '#2F6C29',
      },
      fontFamily: {
        heading: ['"Inter Tight"', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
}
