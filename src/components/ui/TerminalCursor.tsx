import { cn } from '@/lib/utils';

type TerminalCursorProps = {
  className?: string;
};

/** Supplies a presentational terminal cursor that future motion layers may enhance. */
export function TerminalCursor({ className }: TerminalCursorProps) {
  return (
    <span
      aria-hidden
      className={cn('text-terminal-green font-mono text-terminal', className)}
    >
      ▌
    </span>
  );
}
