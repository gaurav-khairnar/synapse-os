import { siteConfig } from '@/config/site';
import { focusRingClassName } from '@/lib/focus-ring';
import { cn } from '@/lib/utils';

/** Renders the established system identity as the native Home/Hero anchor. */
export function NavigationBrand() {
  return (
    <a
      className={cn(
        'font-display text-subheading font-medium tracking-[-0.02em] text-text',
        focusRingClassName,
      )}
      href="#hero"
    >
      {siteConfig.name}
    </a>
  );
}
