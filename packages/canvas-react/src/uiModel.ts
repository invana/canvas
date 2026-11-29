// Headless UI descriptor model — the data contract that canvas-react's builder
// hooks (`useEntityEditor`, and the deprecated section hooks `useHistorySection`,
// `useViewSection`, `useEditorSection`, `useLayoutsSection`,
// `useStyleEditorSection`) PRODUCE.
//
// The `@invana/canvas-ui` renderer (`ToolbarControls`) and building blocks own the
// **public** copies of these types (`components/ToolbarControl.ts` /
// `components/types.ts` / `components/ElementEditorPanel.tsx`). These are pure,
// structurally-identical mirrors kept here so the headless hooks can type their
// return values **without importing `@invana/canvas-ui`** (which would create a
// dependency cycle — the dependency runs canvas-ui → canvas-react, never back).
// Structural typing bridges the two: a hook's `ToolbarControl[]` is assignable to
// the canvas-ui renderer's `ToolbarControl[]` because the shapes match. Keep these
// in sync with the canvas-ui definitions.
import type { ComponentType, ReactNode } from 'react';

/**
 * Icon component accepted by the UI controls — icon-agnostic (the consumer
 * passes e.g. a `lucide-react` glyph). Mirror of the canvas-ui `ToolbarIcon`.
 */
export type ToolbarIcon = ComponentType<{ size?: number | string; className?: string }>;

/** Side a tooltip is placed on. Mirror of the canvas-ui `TooltipSide`. */
export type TooltipSide = 'top' | 'right' | 'bottom' | 'left';

/** Fields shared by every {@link ToolbarControl} variant. */
interface ToolbarControlBase {
  /** Stable React key for the rendered control. */
  key?: string;
}

/** A plain action button. */
export interface ToolbarButtonControl extends ToolbarControlBase {
  type: 'button';
  icon: ToolbarIcon;
  iconClass?: string;
  label: string;
  text?: string;
  onClick: () => void;
  disabled?: boolean;
  tooltipSide?: TooltipSide;
}

/** A two-state toggle (lock view, grid, theme, modeller tool, …). */
export interface ToolbarToggleControl extends ToolbarControlBase {
  type: 'toggle';
  icon: ToolbarIcon;
  activeIcon?: ToolbarIcon;
  iconClass?: string;
  label: string;
  activeLabel?: string;
  active: boolean;
  onToggle: () => void;
  disabled?: boolean;
  tooltipSide?: TooltipSide;
}

/** A single-select dropdown (layout / select-mode / edge-type / shape / zoom). */
export interface ToolbarSelectControl extends ToolbarControlBase {
  type: 'select';
  label: string;
  value: string;
  options: Record<string, string>;
  icons?: Record<string, ToolbarIcon>;
  iconClass?: string;
  onChange: (value: string) => void;
  display?: 'dropdown' | 'segmented';
  className?: string;
  align?: 'start' | 'center' | 'end';
  tooltip?: string;
  tooltipSide?: TooltipSide;
  triggerLabelOnly?: boolean;
  renderTrigger?: () => ReactNode;
}

/** A visual group separator. */
export interface ToolbarDividerControl extends ToolbarControlBase {
  type: 'divider';
}

/** An escape hatch for arbitrary inline content. */
export interface ToolbarCustomControl extends ToolbarControlBase {
  type: 'custom';
  render: () => ReactNode;
}

/** A single declarative toolbar control. */
export type ToolbarControl =
  | ToolbarButtonControl
  | ToolbarToggleControl
  | ToolbarSelectControl
  | ToolbarDividerControl
  | ToolbarCustomControl;

/**
 * The values a properties editor edits: a label + a flat string→string data map.
 * Mirror of the canvas-ui `ElementEditorValues`.
 */
export interface ElementEditorValues {
  label: string;
  type?: string;
  data: Record<string, string>;
}
