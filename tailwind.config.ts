import type { Config } from 'tailwindcss';

import { theme } from './src/config/theme';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: theme.colors,
      fontFamily: theme.fontFamily,
      screens: theme.screens,
    },
  },
  plugins: [],
};

export default config;
