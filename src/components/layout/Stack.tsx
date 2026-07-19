import type { ComponentPropsWithoutRef } from 'react';

import { createVariantClassName } from '@/lib/create-variant-class-name';
import { cn } from '@/lib/utils';

const directionClassNames = {
  horizontal: 'flex-row',
  vertical: 'flex-col',
};

const gapClassNames = {
  xs: 'gap-layout-xs',
  sm: 'gap-layout-sm',
  md: 'gap-layout-md',
  lg: 'gap-layout-lg',
  xl: 'gap-layout-xl',
};

type StackProps = ComponentPropsWithoutRef<'div'> & {
  direction?: keyof typeof directionClassNames;
  gap?: keyof typeof gapClassNames;
};

/** Arranges children along one axis with token-based spacing. Use it for simple repeated content flow. */
export function Stack({
  className,
  direction = 'vertical',
  gap = 'md',
  ...props
}: StackProps) {
  return (
    <div
      className={cn(
        'flex',
        createVariantClassName(direction, directionClassNames),
        createVariantClassName(gap, gapClassNames),
        className,
      )}
      {...props}
    />
  );
}
