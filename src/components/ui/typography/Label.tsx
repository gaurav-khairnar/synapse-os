import type { ComponentPropsWithoutRef } from 'react';

import { cn } from '@/lib/utils';

type LabelProps = ComponentPropsWithoutRef<'span'>;

/** Renders compact uppercase metadata or a textual label. */
export function Label({ className, ...props }: LabelProps) {
  return (
    <span
      className={cn(
        'text-text-muted font-sans text-label font-medium uppercase',
        className,
      )}
      {...props}
    />
  );
}
