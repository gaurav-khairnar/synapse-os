export const semanticColorTokens = {
  background: 'hsl(var(--color-background) / <alpha-value>)',
  surface: 'hsl(var(--color-surface) / <alpha-value>)',
  surfaceAlt: 'hsl(var(--color-surface-alt) / <alpha-value>)',
  panel: 'hsl(var(--color-panel) / <alpha-value>)',
  text: 'hsl(var(--color-text) / <alpha-value>)',
  textMuted: 'hsl(var(--color-text-muted) / <alpha-value>)',
  border: 'hsl(var(--color-border) / <alpha-value>)',
  accent: 'hsl(var(--color-accent) / <alpha-value>)',
  signal: 'hsl(var(--color-signal) / <alpha-value>)',
  glow: 'hsl(var(--color-glow) / <alpha-value>)',
  success: 'hsl(var(--color-success) / <alpha-value>)',
  warning: 'hsl(var(--color-warning) / <alpha-value>)',
  error: 'hsl(var(--color-error) / <alpha-value>)',
  pcbCopper: 'hsl(var(--color-pcb-copper) / <alpha-value>)',
  pcbGreen: 'hsl(var(--color-pcb-green) / <alpha-value>)',
  electricBlue: 'hsl(var(--color-electric-blue) / <alpha-value>)',
  terminalGreen: 'hsl(var(--color-terminal-green) / <alpha-value>)',
} as const;

export const legacyColorTokens = {
  canvas: 'hsl(var(--color-canvas) / <alpha-value>)',
  foreground: 'hsl(var(--color-foreground) / <alpha-value>)',
  muted: 'hsl(var(--color-muted) / <alpha-value>)',
} as const;
