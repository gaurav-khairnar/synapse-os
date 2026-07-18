import type { Config } from 'tailwindcss';

import { theme } from './src/config/theme';
import { borderWidthTokens } from './src/constants/tokens/border.tokens';
import { glowTokens } from './src/constants/tokens/glow.tokens';
import { opacityTokens } from './src/constants/tokens/opacity.tokens';
import { radiusTokens } from './src/constants/tokens/radius.tokens';
import { shadowTokens } from './src/constants/tokens/shadow.tokens';
import { spacingTokens } from './src/constants/tokens/spacing.tokens';
import { fontSizeTokens } from './src/constants/tokens/typography.tokens';
import { zIndexTokens } from './src/constants/tokens/z-index.tokens';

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
