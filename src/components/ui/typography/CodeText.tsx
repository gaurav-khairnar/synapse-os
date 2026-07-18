import type { ComponentPropsWithoutRef } from 'react';

import { cn } from '@/lib/utils';

type CodeTextProps = ComponentPropsWithoutRef<'code'>;

/** Renders inline code using the dedicated monospace type scale. */
export function CodeText({ className, ...props }: CodeTextProps) {
  return (
    <code
      className={cn('text-electric-blue font-mono text-code', className)}
      {...props}
    />
  );
}
