// BoardChangesViewPanel — what was done on this board, as steps: the
// Explore-mode Changes panel. It reads `canvas.history` through `boardSteps`
// (expands, hides, pins, filters, edits — newest first, each with its time)
// and its *Revert* is `history.takeBack`: that step alone is taken back, as a
// new step that can itself be undone; the others stay.
//
// Until the canvas is ready it says so; nothing here throws on `null`.

import { boardSteps } from '@invana/canvas';
import type { BoardStep, Canvas } from '@invana/canvas';
import { EmptyState } from '@invana/ui';
import { type ReactNode, useEffect, useState } from 'react';

import { ChangeStepsViewPanel } from './ChangeStepsViewPanel';

export interface BoardChangesViewPanelProps {
  /** The live canvas (null until it is ready). */
  canvas: Canvas | null;
  /** Most steps listed, newest first. Default `100`. */
  limit?: number;
  className?: string;
}

/** The board's steps, each taken back on its own. */
export function BoardChangesViewPanel({ canvas, limit = 100, className }: BoardChangesViewPanelProps): ReactNode {
  const [steps, setSteps] = useState<BoardStep[]>(() => (canvas ? boardSteps(canvas.history, { limit }) : []));
  useEffect(() => {
    if (!canvas) return;
    const read = (): void => setSteps(boardSteps(canvas.history, { limit }));
    read();
    return canvas.history.subscribe(read);
  }, [canvas, limit]);

  if (!canvas) return <EmptyState title="No board here" description="Changes need a canvas." />;
  return (
    <ChangeStepsViewPanel
      steps={steps}
      onRevert={(id) => void canvas.history.takeBack(id)}
      emptyTitle="Nothing changed on this board yet"
      emptyDescription="Expand, hide, pin or filter: each shows here, and each can be taken back on its own."
      {...(className ? { className } : {})}
    />
  );
}
