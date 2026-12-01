import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Timeline theme: indigo + cyan, light background, orange accent.
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#eef2ff',
        brand: { DEFAULT: '#4f46e5', light: '#06b6d4', dark: '#3730a3' },
        navy: { DEFAULT: '#312e81', light: '#4338ca', deep: '#1e1b4b' },
        electric: { DEFAULT: '#4f46e5', light: '#06b6d4', dark: '#3730a3' },
        accent: '#ffa51f',
      },
      fontFamily: {
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
