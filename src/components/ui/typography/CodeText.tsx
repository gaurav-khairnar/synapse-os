import type { ComponentPropsWithoutRef } from 'react';

import { cn } from '@/lib/utils';

type CodeTextProps = ComponentPropsWithoutRef<'code'>;

/** Renders inline code using the monospace type scale. Use it for code or identifier fragments in prose. */
export function CodeText({ className, ...props }: CodeTextProps) {
  return (
    <code
      className={cn('text-electric-blue font-mono text-code', className)}
      {...props}
    />
  );
}
