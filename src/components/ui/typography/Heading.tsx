import type { ComponentPropsWithoutRef } from 'react';

import { createVariantClassName } from '@/lib/create-variant-class-name';
import { cn } from '@/lib/utils';

const headingClassNames = {
  default: 'font-display text-heading font-medium tracking-[-0.02em] text-text',
  muted: 'font-display text-heading font-medium tracking-[-0.02em] text-text-muted',
};

type HeadingProps = ComponentPropsWithoutRef<'h2'> & {
  variant?: keyof typeof headingClassNames;
};

/** Renders a semantic secondary heading with a display scale. Use it to introduce a major content group. */
export function Heading({ className, variant = 'default', ...props }: HeadingProps) {
  return (
    <h2
      className={cn(createVariantClassName(variant, headingClassNames), className)}
      {...props}
    />
  );
}
