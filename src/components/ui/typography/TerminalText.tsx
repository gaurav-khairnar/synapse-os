import type { ComponentPropsWithoutRef } from 'react';

import { cn } from '@/lib/utils';

type TerminalTextProps = ComponentPropsWithoutRef<'p'>;

/** Renders terminal-oriented text with the dedicated monospace font token. */
export function TerminalText({ className, ...props }: TerminalTextProps) {
  return (
    <p
      className={cn('text-terminal-green font-mono text-terminal', className)}
      {...props}
    />
  );
}
