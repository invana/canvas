import type { Canvas } from '@invana/canvas';
import type { EdgePathType } from '@invana/graph';
import { Cable, CornerDownRight, Minus, Spline, Waypoints } from 'lucide-react';

import type { ToolbarControl } from '../uiModel';
import type { ToolbarIcon } from '../uiModel';
import { useEdgeType } from './useEdgeType';

/** Baked (lucide) icon per edge-routing type; override via `options.icons`. */
const DEFAULT_ICONS: Record<string, ToolbarIcon> = {
  straight: Minus,
  orth: CornerDownRight,
  bezier: Spline,
  rounded: Waypoints,
  smooth: Cable,
};

export interface UseStyleEditorSectionOptions {
  /** Target `GraphLayer` id. Default `'graph'`. */
  layerId?: string;
  /** Trigger label. Default `'Edge'`. */
  label?: string;
  /** Initially-selected path type. Default: the layer's current edge default. */
  initial?: EdgePathType;
  /** Path types to expose, in order. Default: straight / orth / bezier / rounded / smooth. */
  types?: readonly EdgePathType[];
  /** Optional key → human label map. Default: the built-in path-type labels. */
  labels?: Record<string, string>;
  /** Menu alignment. */
  align?: 'start' | 'center' | 'end';
  /** Explicit canvas instance; defaults to the context canvas. */
  canvas?: Canvas | null;
}

/**
 * **Style Editor** toolbar section — an edge-routing `select` {@link ToolbarControl}
 * built off {@link useEdgeType}. Selecting a type re-routes every edge in the
 * layer (straight / orthogonal / curved / …) and becomes the default for future
 * edges.
 *
 * @deprecated A second way to draw toolbar controls beside the control specs
 * `useToolbarItems` (in `@invana/canvas-ui`) renders. Use the `graph.edgeType` control spec (`EDGE_TYPE_TOOLBAR_ITEMS`), or {@link useEdgeType} for bespoke UI.
 * Kept for compatibility; removal waits for the next breaking release
 * (`rfc:feat-2026-09-28-hooks-and-commands-duplicate-the-same-logic` X1).
 */
export function useStyleEditorSection(options: UseStyleEditorSectionOptions = {}): ToolbarControl[] {
  const { layerId, label = 'Edge', initial, types, labels, align, canvas } = options;
  const { edgeType, edgeTypeOptions, setEdgeType } = useEdgeType(
    {
      ...(layerId ? { layerId } : {}),
      ...(initial ? { initial } : {}),
      ...(types ? { types } : {}),
      ...(labels ? { labels } : {}),
    },
    canvas,
  );
  return [{ type: 'select', key: 'edge-type', label, value: edgeType, options: edgeTypeOptions, icons: DEFAULT_ICONS, onChange: setEdgeType, align, triggerLabelOnly: true }];
}
