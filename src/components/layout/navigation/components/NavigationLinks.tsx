import { NavigationItem } from './NavigationItem';
import type { NavigationItem as NavigationItemModel } from '../navigation.types';

type NavigationLinksProps = {
  activeSectionId: string;
  items: readonly NavigationItemModel[];
};

/** Renders the single configured source of truth for direct system destinations. */
export function NavigationLinks({ activeSectionId, items }: NavigationLinksProps) {
  return (
    <ul
      className="flex flex-wrap items-center gap-x-layout-md gap-y-layout-xs"
      role="list"
    >
      {items.map((item) => (
        <li key={item.id}>
          <NavigationItem active={activeSectionId === item.sectionId} item={item} />
        </li>
      ))}
    </ul>
  );
}
