import type { ComponentPropsWithoutRef } from 'react';

import { createVariantClassName } from '@/lib/create-variant-class-name';
import { cn } from '@/lib/utils';

const containerClassNames = {
  content: 'mx-auto w-full max-w-screen-xl px-layout-lg md:px-layout-xl',
  wide: 'mx-auto w-full max-w-screen-2xl px-layout-lg md:px-layout-xl',
};

type ContainerProps = ComponentPropsWithoutRef<'div'> & {
  size?: keyof typeof containerClassNames;
};

/** Centers page content within a responsive maximum width. Use it to bound feature content. */
export function Container({ className, size = 'content', ...props }: ContainerProps) {
  return (
    <div
      className={cn(createVariantClassName(size, containerClassNames), className)}
      {...props}
    />
  );
}
