import { useCallback, useEffect, useMemo, useState } from 'react';
import type { PanelRendererProps } from '@invana/boards';
import type { GraphCanvas } from '@invana/graph';

import { ExplorerApp } from '../explorer/ExplorerApp';
import { ModellerApp } from '../modeller/ModellerApp';
import { VisualiserApp } from '../visualiser/VisualiserApp';
import type { TypeStylingPatch } from '../../view-panels/styling/types';
import { useAppPanelsContext } from './provider';
import { DEFAULT_CANVAS_ID, type AppCanvasPanelOptions } from './types';

/**
 * `kind: "canvas"` — one app as a panel of a kit board, sized by the panel:
 * `ExplorerApp` by default, or `ModellerApp` / `VisualiserApp` by `app`.
 *
 * Resolves its graph from `dataRef` and registers its engine under `canvasId`,
 * so host code finds it with `usePanelApp(canvasId)`. It has no height of its
 * own: put it in a `fill` row and it takes what the board's other rows leave.
 *
 * Explorer's `styling` is where the panel starts — each type's colour and
 * label, an edge type dashed. What a viewer changes in the Styling rail stays
 * on this panel and is not written back to the spec.
 */
export function AppCanvasPanel({ options }: PanelRendererProps<AppCanvasPanelOptions>) {
  const { resolveData, register } = useAppPanelsContext('canvas');
  const canvasId = options.canvasId ?? DEFAULT_CANVAS_ID;
  const data = useMemo(() => resolveData(options.dataRef), [resolveData, options.dataRef]);
  const onReady = useCallback((canvas: GraphCanvas | null) => register(canvasId, canvas), [register, canvasId]);

  // The spec's styling seeds the panel; a new spec styling replaces the viewer's.
  const seed = JSON.stringify(options.styling ?? {});
  const [styling, setStyling] = useState<TypeStylingPatch>(() => options.styling ?? {});
  useEffect(() => setStyling(JSON.parse(seed) as TypeStylingPatch), [seed]);

  if (!data) {
    return (
      <p className="text-muted-foreground p-3 text-base">
        No graph for <span className="font-mono">{options.dataRef}</span>.
      </p>
    );
  }

  const shared = {
    data,
    onReady,
    ...(options.config ? { config: options.config } : {}),
    ...(options.preference ? { preference: options.preference } : {}),
  };
  const app = options.app ?? 'explorer';
  return (
    <div className="min-h-0 flex-1">
      {app === 'modeller' ? (
        <ModellerApp {...shared} />
      ) : app === 'visualiser' ? (
        <VisualiserApp {...shared} />
      ) : (
        <ExplorerApp {...shared} styling={styling} onStylingChange={setStyling} defaultPanel={options.defaultPanel ?? null} />
      )}
    </div>
  );
}
