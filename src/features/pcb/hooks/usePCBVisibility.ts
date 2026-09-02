'use client';

import { useEffect, useRef, useState } from 'react';

/** Defers non-essential visual enhancement until the PCB section approaches the viewport. */
export function usePCBVisibility() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      {
        rootMargin: '0px',
        threshold: 0.1,
      },
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return { isVisible, sectionRef };
}
