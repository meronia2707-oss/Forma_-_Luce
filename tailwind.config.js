/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#f4f3f0',
        ink: '#141414',
        concrete: {
          DEFAULT: '#d9d7d2',
          light: '#eceae5',
          dark: '#b8b5ad',
        },
        accent: {
          yellow: '#d1ae2e',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      borderRadius: {
        DEFAULT: '2px',
        sm: '2px',
        md: '4px',
        lg: '4px',
      },
      boxShadow: {
        none: 'none',
      }
    },
  },
  plugins: [],
}
