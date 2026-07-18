export const fontFamilyTokens = {
  sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
  display: ['var(--font-display)', 'system-ui', 'sans-serif'],
  mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
};

type FontSizeToken = [
  fontSize: string,
  configuration: {
    lineHeight: string;
    letterSpacing?: string;
  },
];

export const fontSizeTokens: Record<string, FontSizeToken> = {
  'display-hero': ['clamp(3rem, 8vw, 7rem)', { lineHeight: '0.95' }],
  'display-section': ['clamp(2.5rem, 5vw, 4.5rem)', { lineHeight: '1' }],
  heading: ['clamp(1.75rem, 3vw, 3rem)', { lineHeight: '1.1' }],
  subheading: ['clamp(1.25rem, 2vw, 1.5rem)', { lineHeight: '1.3' }],
  body: ['1rem', { lineHeight: '1.6' }],
  caption: ['0.875rem', { lineHeight: '1.5' }],
  label: ['0.75rem', { lineHeight: '1.2', letterSpacing: '0.08em' }],
  terminal: ['0.875rem', { lineHeight: '1.6' }],
  code: ['0.8125rem', { lineHeight: '1.6' }],
};
