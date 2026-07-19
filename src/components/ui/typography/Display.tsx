import type { ComponentPropsWithoutRef } from 'react';

import { createVariantClassName } from '@/lib/create-variant-class-name';
import { cn } from '@/lib/utils';

const displayClassNames = {
  hero: 'font-display text-display-hero font-medium tracking-[-0.04em] text-text',
  section:
    'font-display text-display-section font-medium tracking-[-0.035em] text-text',
};

type DisplayProps = ComponentPropsWithoutRef<'h1'> & {
  variant?: keyof typeof displayClassNames;
};

/** Renders the primary display-level heading. Use it once for the main heading of a content context. */
export function Display({ className, variant = 'hero', ...props }: DisplayProps) {
  return (
    <h1
      className={cn(createVariantClassName(variant, displayClassNames), className)}
      {...props}
    />
  );
}
