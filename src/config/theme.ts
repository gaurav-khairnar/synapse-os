import { breakpointTokens } from '../constants/tokens/breakpoint.tokens';
import { fontFamilyTokens } from '../constants/tokens/typography.tokens';
import {
  legacyColorTokens,
  semanticColorTokens,
} from '../constants/tokens/theme.tokens';

export const theme = {
  colors: { ...legacyColorTokens, ...semanticColorTokens },
  fontFamily: fontFamilyTokens,
  screens: breakpointTokens,
};

export type ThemePreference = 'dark';
