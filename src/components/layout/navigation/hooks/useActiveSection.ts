'use client';

import { useEffect, useRef, useState } from 'react';

import type { NavigationItem } from '../navigation.types';

type SectionVisibility = {
  ratio: number;
  top: number;
};

const defaultSectionId = 'hero';
const observerThresholds = [0, 0.25, 0.5, 0.75, 1];
const navigationOffsetPx = 72;
const intersectionRatioEpsilon = 0.01;

/** Resolves one configured current section through a single IntersectionObserver. */
export function useActiveSection(items: readonly NavigationItem[], enabled: boolean) {
  const [activeSectionId, setActiveSectionId] = useState(defaultSectionId);
  const visibilityRef = useRef(new Map<string, SectionVisibility>());

  useEffect(() => {
    if (!enabled || !('IntersectionObserver' in window)) {
      return;
    }

    const visibility = visibilityRef.current;

    const elements = items
      .map((item) => ({ item, element: document.getElementById(item.sectionId) }))
      .filter(
        (entry): entry is { item: NavigationItem; element: HTMLElement } =>
          entry.element !== null,
      );

    if (elements.length === 0) {
      return;
    }

    const resolveActiveSection = () => {
      const candidates = items
        .map((item, index) => ({
          id: item.sectionId,
          index,
          visibility: visibility.get(item.sectionId),
        }))
        .filter(
          (
            candidate,
          ): candidate is {
            id: string;
            index: number;
            visibility: SectionVisibility;
          } => candidate.visibility !== undefined,
        )
        .sort((left, right) => {
          if (
            Math.abs(right.visibility.ratio - left.visibility.ratio) >
            intersectionRatioEpsilon
          ) {
            return right.visibility.ratio - left.visibility.ratio;
          }

          const leftDistance = Math.abs(left.visibility.top - navigationOffsetPx);
          const rightDistance = Math.abs(right.visibility.top - navigationOffsetPx);

          if (leftDistance !== rightDistance) {
            return leftDistance - rightDistance;
          }

          return left.index - right.index;
        });
      const nextSectionId = candidates[0]?.id;

      if (nextSectionId) {
        setActiveSectionId((currentSectionId) =>
          currentSectionId === nextSectionId ? currentSectionId : nextSectionId,
        );
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const sectionId = entry.target.id;

          if (entry.isIntersecting) {
            visibility.set(sectionId, {
              ratio: entry.intersectionRatio,
              top: entry.boundingClientRect.top,
            });
          } else {
            visibility.delete(sectionId);
          }
        });
        resolveActiveSection();
      },
      {
        root: null,
        rootMargin: `-${navigationOffsetPx}px 0px -45% 0px`,
        threshold: observerThresholds,
      },
    );

    elements.forEach(({ element }) => observer.observe(element));

    return () => {
      observer.disconnect();
      visibility.clear();
    };
  }, [enabled, items]);

  return activeSectionId;
}
