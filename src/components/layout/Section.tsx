import type { ComponentPropsWithoutRef } from 'react';

import { createVariantClassName } from '@/lib/create-variant-class-name';
import { cn } from '@/lib/utils';

const sectionClassNames = {
  compact: 'py-layout-2xl',
  default: 'py-layout-3xl',
};

type SectionProps = ComponentPropsWithoutRef<'section'> & {
  spacing?: keyof typeof sectionClassNames;
};

/** Provides semantic section spacing. Use it to group a coherent page region without prescribing content. */
export function Section({ className, spacing = 'default', ...props }: SectionProps) {
  return (
    <section
      className={cn(createVariantClassName(spacing, sectionClassNames), className)}
      {...props}
    />
  );
}
