/**
 * The **panel catalog** — the built-in panel bodies, registered by name:
 * `legend` · `styling` · `history` · `element` · `annotations` · `changes` (the
 * unsaved content) · `board-changes` (what was done on the board, as steps) ·
 * `export` · `layers` · `filter` (rules on node fields, dim or hide) · `hidden` (the
 * elements hidden by hand) · `find` · `template` · `template-list` · `pinned`. A `PanelSpec` names one in `component` and hands it JSON in
 * `options`; the component spreads those over its view panel's props. A
 * setting that is code (Changes' `onSave`) is the host's: it registers its own
 * component under a name.
 */

import { useState, type ReactNode } from 'react';
import type { Canvas } from '@invana/canvas';
import { useAppMode } from '@invana/canvas-react';
import type { GraphCanvas } from '@invana/graph';

import { useAnnotationsOptional } from '../annotations/AnnotationsProvider';
import { AnnotationsViewPanel } from '../view-panels/annotations';
import { ChangesViewPanel, type ChangesViewPanelProps } from '../view-panels/changes';
import { BoardChangesViewPanel, type BoardChangesViewPanelProps } from '../view-panels/change-steps';
import { ElementViewPanel, type ElementViewPanelProps } from '../view-panels/element';
import { ExportViewPanel, type ExportViewPanelProps } from '../view-panels/export';
import { HistoryViewPanel, type HistoryViewPanelProps } from '../view-panels/history';
import { FilterViewPanel, type FilterViewPanelProps } from '../view-panels/filter';
import { HiddenViewPanel, type HiddenViewPanelProps } from '../view-panels/hidden';
import { FindInCanvasViewPanel, type FindInCanvasViewPanelProps } from '../view-panels/find-in-canvas';
import { LayersViewPanel } from '../view-panels/layers';
import { PinnedViewPanel, type PinnedViewPanelProps } from '../view-panels/pinned';
import { TemplateListViewPanel, type TemplateListViewPanelProps } from '../view-panels/template-list';
import { LegendViewPanel, type LegendViewPanelProps } from '../view-panels/legend';
import { StylingViewPanel } from '../view-panels/styling';
import { TemplateViewPanel, type TemplateViewPanelProps } from '../view-panels/template';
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

/**
 * Uncontrolled, the panel holds the styling itself. A host that paints the
 * styling passes `value` and `onChange` (and `apply: false`): the panel edits it
 * and the host owns it.
 */
function StylingPanel({
  canvas,
  options,
}: PanelComponentProps<{ value?: TypeStylingPatch; onChange?: (next: TypeStylingPatch) => void; apply?: boolean }>): ReactNode {
  const [styling, setStyling] = useState<TypeStylingPatch>(() => stylingOf.get(canvas) ?? {});
  if (options.value && options.onChange) {
    return (
      <StylingViewPanel
        canvas={canvas as GraphCanvas}
        {...(options.apply === undefined ? {} : { apply: options.apply })}
        value={options.value}
        onChange={options.onChange}
      />
    );
  }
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

function LayersPanel({ canvas }: PanelComponentProps): ReactNode {
  return <LayersViewPanel canvas={canvas as GraphCanvas} />;
}

function FilterPanel({ canvas, options }: PanelComponentProps<Omit<FilterViewPanelProps, 'canvas'>>): ReactNode {
  return <FilterViewPanel className="p-2" {...options} canvas={canvas as GraphCanvas} />;
}

function HiddenPanel({ canvas, options }: PanelComponentProps<Omit<HiddenViewPanelProps, 'canvas'>>): ReactNode {
  return <HiddenViewPanel {...options} canvas={canvas as GraphCanvas} />;
}

function BoardChangesPanel({ canvas, options }: PanelComponentProps<Omit<BoardChangesViewPanelProps, 'canvas'>>): ReactNode {
  return <BoardChangesViewPanel className="p-2" {...options} canvas={canvas} />;
}

function FindPanel({ canvas, options, close }: PanelComponentProps<Omit<FindInCanvasViewPanelProps, 'canvas' | 'onClose'>>): ReactNode {
  // Esc closes the panel the way its ✕ does.
  return <FindInCanvasViewPanel className="p-2" {...options} canvas={canvas as GraphCanvas} onClose={close} />;
}

function TemplatePanel({ canvas, options }: PanelComponentProps<Omit<TemplateViewPanelProps, 'canvas'>>): ReactNode {
  return <TemplateViewPanel {...options} canvas={canvas} />;
}

function TemplateListPanel({ canvas, options }: PanelComponentProps<Omit<TemplateListViewPanelProps, 'canvas'>>): ReactNode {
  return <TemplateListViewPanel {...options} canvas={canvas as GraphCanvas} />;
}

function PinnedPanel({ canvas, options }: PanelComponentProps<Omit<PinnedViewPanelProps, 'canvas'>>): ReactNode {
  return <PinnedViewPanel className="p-2" {...options} canvas={canvas as GraphCanvas} />;
}

/** The built-in panel bodies, by name. */
export const PANEL_CATALOG: Readonly<Record<string, PanelComponent>> = Object.freeze({
  legend: LegendPanel,
  styling: StylingPanel,
  history: HistoryPanel,
  element: ElementPanel,
  annotations: AnnotationsPanel,
  changes: ChangesPanel,
  'board-changes': BoardChangesPanel,
  export: ExportPanel,
  layers: LayersPanel,
  filter: FilterPanel,
  hidden: HiddenPanel,
  find: FindPanel,
  template: TemplatePanel,
  pinned: PinnedPanel,
  'template-list': TemplateListPanel,
});
