'use client';

import { useEffect, useRef, useState } from 'react';

/** Enables the one-time visual architecture reveal only when the section enters view. */
export function useArchitectureVisibility() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px', threshold: 0.1 },
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return { isVisible, sectionRef };
}
