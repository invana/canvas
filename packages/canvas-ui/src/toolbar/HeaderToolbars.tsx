import { useMemo, type ReactNode } from 'react';
import type { Canvas, ToolbarPlacement, ToolbarSpec } from '@invana/canvas';
import { cn } from '@invana/ui';
import { inAppMode, useAppMode, useToolbars, useResolvedCanvas } from '@invana/canvas-react';

import { ToolbarControls, ToolbarSizeContext, type ToolbarIcon } from '../components';
import { useToolbarItems } from './ToolbarItems';
import { itemsInMode } from './Toolbars';
import type { ToolbarWidget } from './widgets';
import { surfaceClass } from './surface';

/** A rail region a panel can be placed in — left, centre or right. */
export type HeaderRegion = 'left' | 'center' | 'right';

/** An app-shell rail that draws placed panels. */
export type ToolbarRow = 'header' | 'footer';

export interface RegionToolbarsProps {
  /** The rail to draw for. */
  rail: ToolbarRow;
  /** The region to draw — panels whose `placement` is `<rail>-<region>`. */
  region: HeaderRegion;
  /** Extra / overriding icons by name, merged over `DEFAULT_TOOLBAR_ICONS`. */
  icons?: Record<string, ToolbarIcon>;
  /** Extra / overriding widgets by name, merged over `DEFAULT_TOOLBAR_WIDGETS`. */
  widgets?: Record<string, ToolbarWidget>;
  /** Explicit canvas; defaults to the context canvas. */
  canvas?: Canvas | null;
}

export type HeaderToolbarsProps = Omit<RegionToolbarsProps, 'rail'>;

/** Does `placement` put a panel in `rail`? */
function inRail(placement: ToolbarPlacement | undefined, rail: ToolbarRow): boolean {
  return placement?.startsWith(`${rail}-`) ?? false;
}

/**
 * Whether any **visible** panel in `panels` is placed in `rail` — what a shell
 * reads to show an otherwise empty rail (`GraphCanvasApp`'s footer).
 */
export function hasRegionToolbars(
  panels: Readonly<Record<string, ToolbarSpec>>,
  rail: ToolbarRow,
): boolean {
  return Object.values(panels).some((p) => p.visible !== false && inRail(p.placement, rail));
}

/** One rail-placed panel: a row of its items, no card unless `surface` asks for one. */
function RailPanelView({
  spec,
  canvas,
  rail,
  icons,
  widgets,
}: {
  spec: ToolbarSpec;
  canvas: Canvas;
  rail: ToolbarRow;
  icons?: Record<string, ToolbarIcon>;
  widgets?: Record<string, ToolbarWidget>;
}) {
  const mode = useAppMode(canvas);
  const shown = useMemo(() => itemsInMode(spec.items, mode), [spec.items, mode]);
  const items = useToolbarItems(shown, {
    canvas,
    ...(icons ? { icons } : {}),
    ...(widgets ? { widgets } : {}),
    ...(spec.display ? { display: spec.display } : {}),
  });
  const orientation = spec.orientation ?? 'horizontal';
  const controls = (
    // Tooltips open away from the window edge the rail sits on; a column's open beside it.
    <ToolbarControls
      items={items}
      orientation={orientation}
      tooltipSide={orientation === 'vertical' ? 'right' : rail === 'header' ? 'bottom' : 'top'}
    />
  );
  return (
    <div className={cn('flex shrink-0', spec.surface === true ? 'rounded-md border border-border bg-background p-0.5' : surfaceClass(spec.surface ?? false))}>
      {spec.size ? <ToolbarSizeContext.Provider value={spec.size}>{controls}</ToolbarSizeContext.Provider> : controls}
    </div>
  );
}

/**
 * Draws the **rail-placed toolbars** of one region of the header or
 * footer — every visible panel in `definition.toolbars` whose `placement`
 * is `<rail>-<region>`, in insertion order, as inline rows. So controls the
 * Studio puts in the header or footer save and restore with the canvas like any
 * other panel.
 *
 * `GraphCanvasApp` renders it in each header and footer region (after the
 * region's own content). A custom shell renders one per region where its rails
 * live; it must sit under the canvas root's context, or be given `canvas`.
 */
export function RegionToolbars({ rail, region, icons, widgets, canvas }: RegionToolbarsProps): ReactNode {
  const resolved = useResolvedCanvas(canvas);
  const panels = useToolbars(resolved);
  const placement: ToolbarPlacement = `${rail}-${region}`;
  const mode = useAppMode(resolved);

  return (
    <>
      {Object.entries(panels).map(([id, spec]) =>
        spec.visible === false || spec.placement !== placement || !inAppMode(spec.modes, mode) ? null : (
          <RailPanelView key={id} spec={spec} canvas={resolved} rail={rail} icons={icons} widgets={widgets} />
        ),
      )}
    </>
  );
}

/**
 * The header-placed toolbars of one header region —
 * `<RegionToolbars rail="header">`.
 */
export function HeaderToolbars(props: HeaderToolbarsProps): ReactNode {
  return <RegionToolbars rail="header" {...props} />;
}
