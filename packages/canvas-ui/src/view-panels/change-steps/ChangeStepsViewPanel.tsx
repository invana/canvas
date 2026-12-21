// ChangeStepsViewPanel — what was done, as steps: each one a row with what it
// was, when, and *Revert* to take that step back on its own.
//
// | Piece | Is |
// |---|---|
// | Heading | a line above the rows — "Draft v2 of AirRoutes · 3 staged" |
// | A row | the kit's `DiffRow`: the sign by kind (+ brought in, − taken away, ✎ changed), the sentence, the time under it, *Revert* |
// | A step taken back | muted, "taken back" under it, no *Revert* |
// | Footer | the host's act — *Review and publish* |
//
// Presentational: steps in, `onRevert(id)` out. Explorer feeds it the board's
// steps (`BoardChangesViewPanel`, over `canvas.history`); a host feeds it its
// own — Modeller's draft from the host's backend.

import { Button, DiffList, DiffRow, EmptyState, Eyebrow, cn } from '@invana/ui';
import { RotateCcw } from 'lucide-react';
import type { ReactNode } from 'react';

/** One step a person made. */
export interface ChangeStep {
  /** Stable id — what `onRevert` is given. */
  id: string;
  /** What was done, as a sentence: "Hid Dubai", "Renamed elev → elevation". */
  title: string;
  /** When, as epoch milliseconds; shown as the clock time. */
  at?: number;
  /** The row's sign. Default `'change'`. */
  kind?: 'add' | 'remove' | 'change';
  /** Another step took this one back: drawn muted, with no *Revert*. */
  takenBack?: boolean;
  /** Offer *Revert* on this row. Default `true` when `onRevert` is given. */
  canRevert?: boolean;
}

export interface ChangeStepsViewPanelProps {
  /** The steps, in the order drawn (newest first, as a rule). */
  steps: readonly ChangeStep[];
  /** A line above the rows. */
  heading?: ReactNode;
  /** *Revert* on a row: take that step back. Absent ⇒ no *Revert* anywhere. */
  onRevert?: (id: string) => void;
  /** The host's act under the rows — *Review and publish*. */
  footer?: ReactNode;
  /** What an empty list says. Default "Nothing changed yet". */
  emptyTitle?: string;
  /** The line under it. */
  emptyDescription?: string;
  className?: string;
}

const OP = { add: 'add', remove: 'remove', change: 'change' } as const;

/** Steps, each revertible on its own. */
export function ChangeStepsViewPanel({
  steps,
  heading,
  onRevert,
  footer,
  emptyTitle = 'Nothing changed yet',
  emptyDescription,
  className,
}: ChangeStepsViewPanelProps): ReactNode {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {heading != null && <Eyebrow>{heading}</Eyebrow>}
      {steps.length === 0 ? (
        <EmptyState title={emptyTitle} {...(emptyDescription ? { description: emptyDescription } : {})} />
      ) : (
        <DiffList aria-label="Steps">
          {steps.map((step) => {
            const time = step.at !== undefined ? clockTime(step.at) : null;
            const revertible = !!onRevert && !step.takenBack && step.canRevert !== false;
            return (
              <DiffRow
                key={step.id}
                op={OP[step.kind ?? 'change']}
                description={step.takenBack ? (time ? `${time} · taken back` : 'taken back') : (time ?? undefined)}
                className={cn(step.takenBack && 'text-muted-foreground line-through')}
                actions={
                  revertible ? (
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Revert ${step.title}`}
                      title="Take this step back on its own"
                      onClick={() => onRevert(step.id)}
                    >
                      <RotateCcw />
                    </Button>
                  ) : undefined
                }
              >
                {step.title}
              </DiffRow>
            );
          })}
        </DiffList>
      )}
      {footer != null && <div className="flex gap-1.5">{footer}</div>}
    </div>
  );
}

/** "10:41" in the reader's locale. */
function clockTime(at: number): string {
  return new Date(at).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}
