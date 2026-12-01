/**
 * `412 hidden · Show all · Undo`: the board's line about what was hidden one by
 * one (Hide, Hide every <type>). It sits over the board's bottom-left edge while
 * anything is hidden. *Show all* brings everything back (`graph.showAll`, one
 * undoable step). *Undo* takes back the last hide, and is offered only while that
 * hide is still the step a plain Undo would revert.
 */

import { useEffect, useReducer, useRef } from 'react';
import type { Canvas } from '@invana/canvas';
import { useCommandStates } from '@invana/canvas-react';
import { Button, cn } from '@invana/ui';
import { EyeOff } from 'lucide-react';

import { newestUndoableId } from './history';

/** Props of {@link HiddenStatus}. */
export interface HiddenStatusProps {
  canvas: Canvas;
  className?: string;
}

/** The hidden line — draws nothing while nothing is hidden. Mount it inside the canvas root. */
export function HiddenStatus({ canvas, className }: HiddenStatusProps) {
  const { states, run } = useCommandStates([{ command: 'graph.hiddenCount' }], canvas);
  const count = Number(states[0]?.value ?? 0);
  // A later step makes Undo stale; hearing every entry re-checks it.
  const [, rerender] = useReducer((n: number) => n + 1, 0);
  useEffect(() => canvas.history.onEntry(() => rerender()), [canvas]);

  // The entry of the hide that last raised the count.
  const hide = useRef<{ count: number; entry: string | undefined }>({ count, entry: undefined });
  useEffect(() => {
    const was = hide.current.count;
    hide.current = { count, entry: count > was ? newestUndoableId(canvas) : count === 0 ? undefined : hide.current.entry };
    rerender();
  }, [canvas, count]);

  if (count === 0) return null;
  const entry = hide.current.entry;
  const canUndo = entry !== undefined && newestUndoableId(canvas) === entry;
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'bg-popover text-popover-foreground pointer-events-auto absolute bottom-3 left-3 z-[2] flex items-center gap-1 rounded-md border py-1 pr-1 pl-3 text-sm shadow-md',
        className,
      )}
    >
      <EyeOff className="text-muted-foreground size-3.5 shrink-0" aria-hidden />
      <span className="whitespace-nowrap">{count} hidden</span>
      <Button variant="ghost" size="xs" onClick={() => void run('graph.showAll')}>
        Show all
      </Button>
      {canUndo && (
        <Button variant="ghost" size="xs" onClick={() => canvas.history.undo()}>
          Undo
        </Button>
      )}
    </div>
  );
}
