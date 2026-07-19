import type { Config } from 'tailwindcss';

import { theme } from './src/config/theme';
import {
  borderWidthTokens,
  fontSizeTokens,
  glowTokens,
  opacityTokens,
  radiusTokens,
  shadowTokens,
  spacingTokens,
  zIndexTokens,
} from './src/constants/tokens';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: theme.colors,
      fontFamily: theme.fontFamily,
      screens: theme.screens,
      fontSize: fontSizeTokens,
      spacing: spacingTokens,
      borderRadius: radiusTokens,
      borderWidth: borderWidthTokens,
      boxShadow: shadowTokens,
      dropShadow: glowTokens,
      opacity: opacityTokens,
      zIndex: zIndexTokens,
    },
  },
  plugins: [],
};

export default config;
