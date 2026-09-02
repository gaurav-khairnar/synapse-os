import { focusRingClassName } from '@/lib/focus-ring';
import { cn } from '@/lib/utils';

import type { NavigationItem as NavigationItemModel } from '../navigation.types';

type NavigationItemProps = {
  active: boolean;
  item: NavigationItemModel;
};

/** Renders one configured anchor with a visible current-section treatment. */
export function NavigationItem({ active, item }: NavigationItemProps) {
  return (
    <a
      aria-current={active ? 'page' : undefined}
      className={cn(
        'text-text-muted relative inline-flex min-h-layout-xl items-center font-sans text-label font-medium uppercase before:absolute before:bottom-0 before:left-0 before:h-px before:bg-accent before:content-[""] hover:text-text',
        focusRingClassName,
        active ? 'font-semibold text-text before:w-full' : 'before:w-0',
      )}
      href={item.href}
    >
      {item.label}
    </a>
  );
}
