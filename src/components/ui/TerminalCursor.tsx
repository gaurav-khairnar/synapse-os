import { cn } from '@/lib/utils';

type TerminalCursorProps = {
  className?: string;
};

/** Supplies a presentational terminal cursor. Use it in terminal text contexts that may later receive motion. */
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
