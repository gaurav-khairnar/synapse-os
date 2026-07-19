import type { ComponentPropsWithoutRef } from 'react';

import { createVariantClassName } from '@/lib/create-variant-class-name';
import { cn } from '@/lib/utils';

const columnClassNames = {
  two: 'grid-cols-1 md:grid-cols-2',
  three: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  four: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
};

const gapClassNames = {
  sm: 'gap-layout-sm',
  md: 'gap-layout-md',
  lg: 'gap-layout-lg',
  xl: 'gap-layout-xl',
};

type GridProps = ComponentPropsWithoutRef<'div'> & {
  columns?: keyof typeof columnClassNames;
  gap?: keyof typeof gapClassNames;
};

/** Creates a responsive content grid. Use it when child items need a consistent column layout. */
export function Grid({ className, columns = 'two', gap = 'lg', ...props }: GridProps) {
  return (
    <div
      className={cn(
        'grid',
        createVariantClassName(columns, columnClassNames),
        createVariantClassName(gap, gapClassNames),
        className,
      )}
      {...props}
    />
  );
}
