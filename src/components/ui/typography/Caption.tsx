import type { ComponentPropsWithoutRef } from 'react';

import { cn } from '@/lib/utils';

type CaptionProps = ComponentPropsWithoutRef<'p'>;

/** Renders supporting text with the caption type scale. Use it for secondary explanatory copy. */
export function Caption({ className, ...props }: CaptionProps) {
  return (
    <p className={cn('text-text-muted font-sans text-caption', className)} {...props} />
  );
}
