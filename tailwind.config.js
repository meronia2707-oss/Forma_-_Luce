/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          950: '#07080B',
          900: '#0B0D13',
          850: '#10131B',
          800: '#161A24',
          700: '#212736',
          600: '#323B50',
        },
        architectural: {
          50: '#FAF9F6',
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#D1D5DB',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
          950: '#0B0F19',
        },
        lumen: {
          100: '#FEF3C7',
          200: '#FDE68A',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
        },
        neon: {
          cyan: '#38BDF8',
          amber: '#F59E0B',
          gold: '#FBBF24',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 2px 10px rgba(0, 0, 0, 0.2), 0 1px 3px rgba(0, 0, 0, 0.1)',
        'elevated': '0 10px 40px -10px rgba(0, 0, 0, 0.5), 0 4px 12px -2px rgba(0, 0, 0, 0.3)',
        'glow-amber': '0 0 50px -5px rgba(245, 158, 11, 0.35)',
        'glow-cyan': '0 0 50px -5px rgba(56, 189, 248, 0.35)',
        'glow-warm': '0 0 35px -5px rgba(245, 158, 11, 0.3)',
        'card-glow': '0 0 0 1px rgba(245, 158, 11, 0.25), 0 12px 40px -10px rgba(0, 0, 0, 0.8)',
      }
    },
  },
  plugins: [],
}