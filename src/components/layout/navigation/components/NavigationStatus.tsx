import { SignalDot, StatusBadge } from '@/components';

/** Represents the factual readiness state supplied by the application-level owner. */
export function NavigationStatus() {
  return (
    <StatusBadge status="signal">
      <SignalDot className="mr-layout-xs" size="sm" tone="signal" />
      System ready
    </StatusBadge>
  );
}
