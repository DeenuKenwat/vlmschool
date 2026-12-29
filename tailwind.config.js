/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#071B14',
          900: '#0D2E23',
          800: '#0E3226',
          700: '#164535',
          600: '#1F5C47',
          100: '#E5EFEA',
          50: '#F1F6F3',
        },
        gold: {
          700: '#8F6A1E',
          600: '#B1842D',
          500: '#C99A40',
          400: '#D4A94E',
          300: '#E2C278',
          200: '#EEDBA9',
          100: '#F6EED9',
          50: '#FBF7EC',
        },
        ivory: {
          50: '#FCFAF6',
          100: '#F7F5F0',
          200: '#EFECE4',
          300: '#E6E1D6',
        },
        ink: {
          900: '#11241D',
          700: '#2E3D37',
          600: '#4A5550',
          500: '#64706A',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        card: '0 2px 10px rgba(14, 50, 38, 0.04), 0 12px 32px -16px rgba(14, 50, 38, 0.09)',
        'card-hover': '0 4px 16px rgba(14, 50, 38, 0.06), 0 22px 44px -20px rgba(14, 50, 38, 0.16)',
        panel: '0 20px 50px -24px rgba(13, 46, 35, 0.3)',
        soft: '0 1px 2px rgba(13, 46, 35, 0.06), 0 8px 24px -12px rgba(13, 46, 35, 0.1)',
      },
    },
  },
  plugins: [],
};
