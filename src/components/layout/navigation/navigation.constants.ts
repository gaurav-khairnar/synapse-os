import type { NavigationItem } from './navigation.types';

/** The only approved, currently implemented system destinations. */
export const systemNavigationItems = [
  { id: 'hero', label: 'HOME / HERO', href: '#hero', sectionId: 'hero' },
  { id: 'pcb', label: 'PCB / HARDWARE', href: '#pcb', sectionId: 'pcb' },
] as const satisfies readonly NavigationItem[];
