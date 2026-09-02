'use client';

import { useCallback, useMemo, useState } from 'react';

import type { SystemOverviewModel } from '../system-overview.types';

/** Owns local selection and derives only declared architecture relationships. */
export function useArchitectureInteraction(model: SystemOverviewModel) {
  const [focusedDomainId, setFocusedDomainId] = useState<string | null>(null);
  const [selectedDomainId, setSelectedDomainId] = useState<string | null>(null);

  const selectedDomain = useMemo(
    () => model.domains.find((domain) => domain.id === selectedDomainId) ?? null,
    [model.domains, selectedDomainId],
  );
  const activeRelationships = useMemo(() => {
    if (!selectedDomain) {
      return [];
    }

    return model.relationships.filter(
      (relationship) =>
        selectedDomain.relationshipIds.includes(relationship.id) &&
        (relationship.sourceDomainId === selectedDomain.id ||
          relationship.targetDomainId === selectedDomain.id),
    );
  }, [model.relationships, selectedDomain]);
  const activeRelationshipIds = activeRelationships.map(
    (relationship) => relationship.id,
  );
  const relatedDomainIds = activeRelationships.map((relationship) =>
    relationship.sourceDomainId === selectedDomain?.id
      ? relationship.targetDomainId
      : relationship.sourceDomainId,
  );

  const selectDomain = useCallback((domainId: string) => {
    setSelectedDomainId((currentDomainId) =>
      currentDomainId === domainId ? null : domainId,
    );
  }, []);
  const clearSelection = useCallback(() => setSelectedDomainId(null), []);
  const focusDomain = useCallback(
    (domainId: string | null) => setFocusedDomainId(domainId),
    [],
  );

  return {
    activeRelationshipIds,
    clearSelection,
    focusedDomainId,
    focusDomain,
    relatedDomainIds,
    selectDomain,
    selectedDomain,
    selectedDomainId,
  };
}
