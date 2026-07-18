import type { ComponentPropsWithoutRef } from 'react';

import { createVariantClassName } from '@/lib/create-variant-class-name';
import { cn } from '@/lib/utils';

const bodyClassNames = {
  default: 'font-sans text-body text-text',
  muted: 'font-sans text-body text-text-muted',
};

type BodyProps = ComponentPropsWithoutRef<'p'> & {
  variant?: keyof typeof bodyClassNames;
};

/** Renders readable paragraph content using the body type scale. */
export function Body({ className, variant = 'default', ...props }: BodyProps) {
  return (
    <p
      className={cn(createVariantClassName(variant, bodyClassNames), className)}
      {...props}
    />
  );
}
