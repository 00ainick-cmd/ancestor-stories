import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Ken Burns documentary palette
        sepia: {
          50: '#fdfcf8',
          100: '#f9f5eb',
          200: '#f3ecd6',
          300: '#e8dbb8',
          400: '#d9c490',
          500: '#c9a96c',
          600: '#b48d52',
          700: '#967244',
          800: '#7a5c3c',
          900: '#654c34',
        },
        parchment: {
          DEFAULT: '#f5f0e6',
          dark: '#e8e0d0',
        },
        archival: {
          brown: '#3d2b1f',
          navy: '#1a2332',
          gold: '#b8860b',
          rust: '#8b4513',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', '"Times New Roman"', 'Times', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      typography: {
        archival: {
          css: {
            '--tw-prose-body': '#3d2b1f',
            '--tw-prose-headings': '#1a2332',
            '--tw-prose-links': '#8b4513',
            '--tw-prose-bold': '#3d2b1f',
            '--tw-prose-quotes': '#654c34',
            '--tw-prose-quote-borders': '#b8860b',
          },
        },
      },
    },
  },
  plugins: [],
};
export default config;
