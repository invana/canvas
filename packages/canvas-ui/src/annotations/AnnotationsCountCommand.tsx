import { useEffect, useRef } from 'react';
import { useCanvas } from '@invana/canvas-react';

import { useAnnotations } from './AnnotationsProvider';

/** The command whose value is `n here` — the annotations on this canvas — or `null` when none. The Annotations panel's `count`. */
export const ANNOTATIONS_COUNT_COMMAND = 'annotations.count';

/**
 * Registers {@link ANNOTATIONS_COUNT_COMMAND} for the app's annotations. Renders
 * nothing; mount it inside the `AnnotationsProvider`.
 */
export function AnnotationsCountCommand(): null {
  const canvas = useCanvas();
  const ctx = useAnnotations();
  const text = useRef<string | null>(null);
  const n = ctx.annotations.filter((a) => ctx.onCanvas(a)).length;
  text.current = n ? `${n} here` : null;

  useEffect(
    () =>
      canvas.commands.register(ANNOTATIONS_COUNT_COMMAND, {
        label: 'Annotations on this canvas',
        category: 'View',
        value: () => text.current,
        run: () => {},
      }),
    [canvas],
  );
  useEffect(() => canvas.commands.invalidate(), [canvas, n]);
  return null;
}
