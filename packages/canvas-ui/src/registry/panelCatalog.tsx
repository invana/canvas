/**
 * The **panel catalog** — the built-in panel bodies, registered by name:
 * `legend` · `styling` · `history` · `element` · `annotations` · `changes` ·
 * `export`. A `PanelSpec` names one in `component` and hands it JSON in
 * `options`; the component spreads those over its view panel's props. A
 * setting that is code (Changes' `onSave`) is the host's: it registers its own
 * component under a name.
 */

import { useState, type ReactNode } from 'react';
import type { Canvas } from '@invana/canvas';
import { useAppMode } from '@invana/canvas-react';
import type { GraphCanvas } from '@invana/graph';

import { useAnnotationsOptional } from '../board/annotations/AnnotationsProvider';
import { AnnotationsViewPanel } from '../view-panels/annotations';
import { ChangesViewPanel, type ChangesViewPanelProps } from '../view-panels/changes';
import { ElementViewPanel, type ElementViewPanelProps } from '../view-panels/element';
import { ExportViewPanel, type ExportViewPanelProps } from '../view-panels/export';
import { HistoryViewPanel, type HistoryViewPanelProps } from '../view-panels/history';
import { LegendViewPanel, type LegendViewPanelProps } from '../view-panels/legend';
import { StylingViewPanel } from '../view-panels/styling';
import type { TypeStylingPatch } from '../view-panels/styling/types';
import type { PanelComponent, PanelComponentProps } from './AppRegistry';

function LegendPanel({ canvas, options }: PanelComponentProps<Omit<LegendViewPanelProps, 'canvas'>>): ReactNode {
  return <LegendViewPanel className="p-2" {...options} canvas={canvas as GraphCanvas} />;
}

/**
 * Each canvas's styling, kept while its panel is closed: the panel paints what
 * it holds, and reopening with nothing would paint every type back to default.
 */
const stylingOf = new WeakMap<Canvas, TypeStylingPatch>();

function StylingPanel({ canvas }: PanelComponentProps): ReactNode {
  const [styling, setStyling] = useState<TypeStylingPatch>(() => stylingOf.get(canvas) ?? {});
  const onChange = (next: TypeStylingPatch): void => {
    stylingOf.set(canvas, next);
    setStyling(next);
  };
  return <StylingViewPanel canvas={canvas as GraphCanvas} value={styling} onChange={onChange} />;
}

function HistoryPanel({ canvas, options }: PanelComponentProps<Omit<HistoryViewPanelProps, 'canvas'>>): ReactNode {
  return <HistoryViewPanel {...options} canvas={canvas} />;
}

/** Read-only in Explore, editable in Edit — unless `options.editable` says otherwise. */
function ElementPanel({ canvas, options }: PanelComponentProps<Omit<ElementViewPanelProps, 'canvas'>>): ReactNode {
  const mode = useAppMode(canvas);
  return <ElementViewPanel {...options} canvas={canvas} editable={options.editable ?? mode === 'edit'} />;
}

/** The board's annotations; empty where the app keeps none. */
function AnnotationsPanel({ canvas }: PanelComponentProps): ReactNode {
  const annotations = useAnnotationsOptional();
  if (!annotations) return <p className="text-muted-foreground p-3 text-sm">This app keeps no annotations.</p>;
  return <AnnotationsViewPanel className="p-2" canvas={canvas} />;
}

function ChangesPanel({ canvas, options }: PanelComponentProps<Omit<ChangesViewPanelProps, 'canvas'>>): ReactNode {
  return <ChangesViewPanel {...options} canvas={canvas} />;
}

function ExportPanel({ canvas, options }: PanelComponentProps<Omit<ExportViewPanelProps, 'canvas'>>): ReactNode {
  return <ExportViewPanel {...options} canvas={canvas} />;
}

/** The built-in panel bodies, by name. */
export const PANEL_CATALOG: Readonly<Record<string, PanelComponent>> = Object.freeze({
  legend: LegendPanel,
  styling: StylingPanel,
  history: HistoryPanel,
  element: ElementPanel,
  annotations: AnnotationsPanel,
  changes: ChangesPanel,
  export: ExportPanel,
});
