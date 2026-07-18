export const theme = {
  colors: {
    canvas: 'hsl(var(--color-canvas) / <alpha-value>)',
    foreground: 'hsl(var(--color-foreground) / <alpha-value>)',
    muted: 'hsl(var(--color-muted) / <alpha-value>)',
    accent: 'hsl(var(--color-accent) / <alpha-value>)',
    background: 'hsl(var(--color-background) / <alpha-value>)',
    surface: 'hsl(var(--color-surface) / <alpha-value>)',
    surfaceAlt: 'hsl(var(--color-surface-alt) / <alpha-value>)',
    text: 'hsl(var(--color-text) / <alpha-value>)',
    textMuted: 'hsl(var(--color-text-muted) / <alpha-value>)',
    border: 'hsl(var(--color-border) / <alpha-value>)',
    signal: 'hsl(var(--color-signal) / <alpha-value>)',
    glow: 'hsl(var(--color-glow) / <alpha-value>)',
    success: 'hsl(var(--color-success) / <alpha-value>)',
    warning: 'hsl(var(--color-warning) / <alpha-value>)',
    error: 'hsl(var(--color-error) / <alpha-value>)',
  },
  fontFamily: {
    sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
    display: ['var(--font-display)', 'system-ui', 'sans-serif'],
    mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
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

export type ThemePreference = 'dark';
