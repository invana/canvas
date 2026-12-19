import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { ChevronDown, ChevronLeft } from 'lucide-react';
import type { Canvas, CanvasDensity, ToolbarItemSpec, ToolbarAnchor, ToolbarSpec } from '@invana/canvas';
import { cn } from '@invana/ui';
import { inAppMode, useAppMode, useToolbars, useResolvedCanvas } from '@invana/canvas-react';

import { ToolbarSizeContext, ToolbarControls, type ToolbarControl, type TooltipSide } from '../components';
import { showsAtDensity, useCanvasDensity } from './density';
import { useToolbarItems } from './ToolbarItems';
import { surfaceClass } from './surface';
import { anchorOf, rowOf } from './regions';
import { tidyDividers } from './tidyDividers';

export interface ToolbarsProps {
  /** Stacking order over the canvas. Default `5`. */
  zIndex?: number;
  /** Explicit canvas; defaults to the context canvas. */
  canvas?: Canvas | null;
}

/** Default flow for an anchor: stacked on the side edges, a row everywhere else. */
function defaultOrientation(anchor: ToolbarAnchor): 'horizontal' | 'vertical' {
  return anchor === 'left' || anchor === 'right' ? 'vertical' : 'horizontal';
}

/** Tooltips open away from the edge the toolbar hugs. */
function tooltipSideFor(anchor: ToolbarAnchor): TooltipSide {
  if (anchor === 'right') return 'left';
  if (anchor === 'left') return 'right';
  if (anchor.startsWith('bottom')) return 'top';
  return 'bottom';
}

/** `stretch` applies only to the four edge-centre anchors, never with insets. */
function stretches(spec: ToolbarSpec): boolean {
  const a = anchorOf(spec);
  return spec.stretch === true && !spec.insets && (a === 'top' || a === 'bottom' || a === 'left' || a === 'right');
}

/**
 * Absolute placement for a toolbar inside the positioned canvas host. Its
 * region's anchor pins to its edge(s) at `offset` and centres on the free axis;
 * `stretch` spans the anchored edge instead of centring; `insets` pass through.
 */
function placement(spec: ToolbarSpec): CSSProperties {
  if (spec.insets) return { position: 'absolute', ...spec.insets };
  const anchor = anchorOf(spec);

  const off = spec.offset ?? 8;
  const ox = typeof off === 'number' ? off : off.x;
  const oy = typeof off === 'number' ? off : off.y;
  const vertical = anchor.startsWith('top') ? 'top' : anchor.startsWith('bottom') ? 'bottom' : 'middle';
  const horizontal = anchor.endsWith('left') ? 'left' : anchor.endsWith('right') ? 'right' : 'middle';
  const stretch = stretches(spec);

  const style: CSSProperties = { position: 'absolute' };
  const translate: string[] = [];
  if (vertical === 'top') style.top = oy;
  else if (vertical === 'bottom') style.bottom = oy;
  else if (stretch) {
    style.top = oy;
    style.bottom = oy;
  } else {
    style.top = '50%';
    translate.push('translateY(-50%)');
  }

  if (horizontal === 'left') style.left = ox;
  else if (horizontal === 'right') style.right = ox;
  else if (stretch) {
    style.left = ox;
    style.right = ox;
  } else {
    style.left = '50%';
    translate.push('translateX(-50%)');
  }

  if (translate.length) style.transform = translate.join(' ');
  return style;
}

/**
 * The items that show in app mode `mode` — and, on a board, at board density
 * `density` — with the dividers that would now lead, trail or double up
 * removed: a group hidden by its mode takes its separator with it.
 */
export function itemsInMode(
  items: readonly ToolbarItemSpec[],
  mode: string | null,
  density?: CanvasDensity | null,
): ToolbarItemSpec[] {
  return tidyDividers(items.filter((item) => inAppMode(item.modes, mode) && showsAtDensity(item.density, density)));
}

/** Where a toolbar's `align` puts its items along a stretched or fixed-width toolbar. */
export const JUSTIFY: Record<NonNullable<ToolbarSpec['align']>, string> = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
};

/** How long the pointer rests before an `fade: 'idle'` panel fades. */
const IDLE_MS = 2000;

/** `true` once the pointer has rested `IDLE_MS` over the page; any movement wakes it. */
function usePointerIdle(on: boolean): boolean {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    if (!on) {
      setIdle(false);
      return;
    }
    let timer = setTimeout(() => setIdle(true), IDLE_MS);
    const wake = () => {
      setIdle(false);
      clearTimeout(timer);
      timer = setTimeout(() => setIdle(true), IDLE_MS);
    };
    window.addEventListener('pointermove', wake);
    window.addEventListener('keydown', wake);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('pointermove', wake);
      window.removeEventListener('keydown', wake);
    };
  }, [on]);
  return idle;
}

/** One panel: its specs resolved by {@link useToolbarItems}, pinned over the canvas. */
function ToolbarView({
  spec,
  canvas,
  zIndex,
  folded,
  onFold,
  mode,
  grouped = false,
}: {
  spec: ToolbarSpec;
  /** Drawn inside a shared positioner with other toolbars on its anchor ({@link Toolbars}) — no positioner of its own. */
  grouped?: boolean;
  /** The board's mode; items limited to other modes are left out. */
  mode: string | null;
  canvas: Canvas;
  zIndex: number;
  /**
   * Whether a collapsible panel is folded. The viewer's, not the spec's: a host
   * re-writes its spec whenever its items change, which would undo a fold kept there.
   */
  folded: boolean;
  onFold: (folded: boolean) => void;
}) {
  const fold = spec.collapsible;
  const density = useCanvasDensity();
  const shown = useMemo(() => {
    const items = itemsInMode(spec.items, mode, density);
    return fold && folded ? items.filter((it) => it.key !== undefined && fold.keep.includes(it.key)) : items;
  }, [spec.items, fold, folded, mode, density]);
  const idle = usePointerIdle(spec.fade === 'idle');
  const controls = useToolbarItems(shown, { canvas, ...(spec.display ? { display: spec.display } : {}) });
  const items: ToolbarControl[] = fold
    ? [
        ...controls,
        { type: 'divider', key: 'fold-divider' },
        folded
          ? {
              type: 'button',
              key: 'fold',
              icon: ChevronDown,
              label: fold.showLabel ?? 'Show the tools',
              text: fold.showLabel ?? 'Show the tools',
              onClick: () => onFold(false),
            }
          : { type: 'button', key: 'fold', icon: ChevronLeft, label: fold.hideLabel ?? 'Hide the tools', onClick: () => onFold(true) },
      ]
    : controls;

  // On a board, a panel with nothing left at this density draws no empty surface.
  if (density !== null && shown.length === 0) return null;

  const orientation = spec.orientation ?? defaultOrientation(anchorOf(spec));
  const surface = spec.surface ?? true;
  const fill = stretches(spec);
  const width = spec.width;

  const panel = (
      <div
        style={width !== undefined ? { width } : undefined}
        className={cn(
          'pointer-events-auto flex transition-opacity duration-300',
          fill ? 'h-full w-full' : 'shrink-0',
          surfaceClass(surface),
          idle && 'opacity-35 focus-within:opacity-100 hover:opacity-100',
        )}
      >
        {/* The panel lays its items out itself — a tight row or column, 4 px
            apart — rather than in the kit's nav shell, which is full-width as a
            row and a 45 px rail as a column. Canvas chrome is the kit's small
            control size (GC21) unless `size` says otherwise, every control in a
            row alike. A fixed width spreads the items across it; `align` packs
            them to its start, centre or end instead. */}
        <div
          className={cn(
            'flex items-center gap-0.5',
            orientation === 'vertical' && 'flex-col',
            (width !== undefined || fill) && (orientation === 'vertical' ? 'h-full' : 'w-full'),
            spec.align ? JUSTIFY[spec.align] : width !== undefined && 'justify-between',
          )}
        >
          <ToolbarSizeContext.Provider value={spec.size ?? 'sm'}>
            <ToolbarControls items={items} orientation={orientation} tooltipSide={tooltipSideFor(anchorOf(spec))} bare />
          </ToolbarSizeContext.Provider>
        </div>
      </div>
  );
  if (grouped) return panel;
  return (
    // The positioner lets the canvas keep every pointer event its content doesn't claim.
    <div style={{ ...placement(spec), zIndex, pointerEvents: 'none' }}>{panel}</div>
  );
}

/**
 * The positioner key of a toolbar over the canvas: toolbars that share an
 * anchor and offset share one, so they sit **side by side** instead of on top
 * of each other — a tool pill and a summary chip both at `top-left`. A toolbar
 * with `insets` or `stretch` places itself, alone.
 */
function placementKey(id: string, spec: ToolbarSpec): string {
  if (spec.insets || stretches(spec)) return `own:${id}`;
  return `${anchorOf(spec)}|${JSON.stringify(spec.offset ?? 8)}`;
}

/**
 * Draws every **canvas-placed toolbar** in the canvas's
 * `definition.toolbars` — the UI projection of the toolbar specs, however
 * they got there (`<Toolbar>` children, `canvas.update({ toolbars })`,
 * an imported state, the Studio). Toolbars in a `header-*` / `footer-*` region
 * are left to {@link RegionToolbars}; a custom shell that doesn't mount it won't
 * show them.
 *
 * Toolbars that share an anchor and offset (no `insets`, no `stretch`) sit
 * **side by side** in one positioner — the app's own toolbar for that region
 * (saved under the region's name) first, then the rest in definition order: a tool pill and a
 * summary chip both `top-left` read as two bars, not one on top of the other.
 *
 * Mount it once **inside** the `<Canvas>` / `<GraphCanvas>` (whose host is the
 * positioned ancestor the panels pin to). `GraphCanvasApp` mounts it for you.
 * Item names resolve against the canvas's `commands` registry and the app's
 * icon / widget registry (`useAppRegistry`); an unknown widget renders nothing
 * and an unknown icon falls back to the item's text.
 */
export function Toolbars({ zIndex = 5, canvas }: ToolbarsProps): ReactNode {
  const resolved = useResolvedCanvas(canvas);
  const panels = useToolbars(resolved);
  const mode = useAppMode(resolved);
  // Which collapsible panels are folded — held here, not per panel, so a folded
  // panel can hide the ones its `collapsible.hides` names.
  const [folded, setFolded] = useState<Record<string, boolean>>({});
  const isFolded = (id: string, spec: ToolbarSpec) => folded[id] ?? spec.collapsed === true;
  const hidden = new Set<string>();
  for (const [id, spec] of Object.entries(panels)) {
    if (spec.collapsible && isFolded(id, spec)) for (const other of spec.collapsible.hides ?? []) hidden.add(other);
  }

  // Shown toolbars, grouped by where they sit; a group of one draws as before.
  const groups = new Map<string, [string, ToolbarSpec][]>();
  for (const [id, spec] of Object.entries(panels)) {
    if (spec.visible === false || hidden.has(id) || !inAppMode(spec.modes, mode) || rowOf(spec.region) !== null) continue;
    const key = placementKey(id, spec);
    groups.set(key, [...(groups.get(key) ?? []), [id, spec]]);
  }
  const view = ([id, spec]: [string, ToolbarSpec], grouped: boolean) => (
    <ToolbarView
      key={id}
      spec={spec}
      canvas={resolved}
      zIndex={zIndex}
      folded={isFolded(id, spec)}
      mode={mode}
      grouped={grouped}
      onFold={(next) => setFolded((f) => ({ ...f, [id]: next }))}
    />
  );

  return (
    <>
      {[...groups.entries()].map(([key, members]) => {
        if (members.length === 1) return view(members[0]!, false);
        const first = members[0]![1];
        const anchor = anchorOf(first);
        const column = anchor === 'left' || anchor === 'right';
        return (
          // One positioner for the anchor; the toolbars flow along its free edge, 8 px apart.
          <div key={key} style={{ ...placement(first), zIndex, pointerEvents: 'none' }}>
            <div className={cn('flex gap-2', column ? 'flex-col' : 'items-start', anchor.startsWith('bottom') && 'items-end')}>
              {/* An app's own toolbar for the region (saved under the region's name) leads; the rest follow in definition order. */}
              {[...members].sort(([a], [b]) => Number(b === anchor) - Number(a === anchor)).map((m) => view(m, true))}
            </div>
          </div>
        );
      })}
    </>
  );
}
