import {
  breakpointTokens,
  fontFamilyTokens,
  legacyColorTokens,
  semanticColorTokens,
} from '../constants/tokens';

export const theme = {
  colors: { ...legacyColorTokens, ...semanticColorTokens },
  fontFamily: fontFamilyTokens,
  screens: breakpointTokens,
};

export type ThemePreference = 'dark';
