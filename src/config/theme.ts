export const theme = {
  colors: {
    canvas: 'hsl(var(--color-canvas) / <alpha-value>)',
    foreground: 'hsl(var(--color-foreground) / <alpha-value>)',
    muted: 'hsl(var(--color-muted) / <alpha-value>)',
    accent: 'hsl(var(--color-accent) / <alpha-value>)',
  },
  fontFamily: {
    sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
    display: ['var(--font-display)', 'system-ui', 'sans-serif'],
  },
  screens: {
    xs: '480px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
};

export type ThemePreference = 'system' | 'light' | 'dark';
