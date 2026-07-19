import type { ComponentPropsWithoutRef } from 'react';

import { cn } from '@/lib/utils';

type SubHeadingProps = ComponentPropsWithoutRef<'h3'>;

/** Renders a semantic tertiary heading for grouped content. Use it below a Heading in the document outline. */
export function SubHeading({ className, ...props }: SubHeadingProps) {
  return (
    <h3
      className={cn('font-sans text-subheading font-medium text-text', className)}
      {...props}
    />
  );
}
