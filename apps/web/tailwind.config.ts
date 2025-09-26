import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}',
    '../../packages/shared/src/**/*.{js,ts,jsx,tsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#47ABB1',
        secondary: '#606B77',
        success: '#16a34a',
        warning: '#facc15',
        danger: '#dc2626'
      }
    }
  },
  plugins: []
};

export default config;
