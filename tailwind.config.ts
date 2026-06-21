import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B2942',
          light: '#0d3254',
          dark: '#071d2e',
        },
        blue: {
          brand: '#168BD2',
          light: '#1a9fe8',
          dark: '#1279b8',
        },
        aqua: {
          DEFAULT: '#27C5C3',
          light: '#2dd9d7',
          dark: '#1fa8a6',
        },
        surface: '#F3F9FC',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '6px',
        md: '6px',
        lg: '8px',
      },
      boxShadow: {
        card: '0 1px 4px rgba(11,41,66,0.08), 0 4px 16px rgba(11,41,66,0.06)',
        'card-hover': '0 4px 12px rgba(11,41,66,0.12), 0 8px 24px rgba(11,41,66,0.08)',
      },
    },
  },
  plugins: [],
}

export default config
