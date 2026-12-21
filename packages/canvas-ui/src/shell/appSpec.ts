/**
 * An **app as JSON** — the shell's layout, the toolbars in its regions, and its
 * panels. A standard app is one of these (its defaults); a host changes it with
 * another (its overrides), merged by name: regions by region, panels by `id`,
 * items by `key`. Code never goes here: a panel names a component, an item a
 * command or icon, registered by name in the app's registry.
 */

import {
  mergeConfig,
  mergeItems,
  type CanvasConfig,
  type PanelSpec,
  type ToolbarItemEntry,
  type ToolbarItemResolver,
  type ToolbarItemSpec,
  type ToolbarOverride,
  type ToolbarRegion,
} from '@invana/canvas';

import type { AppMenus } from '../menus/AppContextMenus';
import { rowOf } from '../toolbar/regions';

/**
 * The shell's layout. `framed`: the header on, controls in its rows, panels as
 * tabs in the right section. `floating`: the header off, controls over the
 * canvas, panels opened from a rail. `custom`: only what `regions` says.
 */
export type AppLayout = 'framed' | 'floating' | 'custom';

/** A panel as an override writes it: a full panel, or the fields to change by `id` (`hidden: true` removes it). */
export type PanelEntry = PanelSpec | (Partial<PanelSpec> & { id: string; hidden?: boolean; before?: string; after?: string });

/** A region's toolbar: a toolbar without its `region`, which the region's name gives. */
export type RegionToolbar = Omit<ToolbarOverride, 'region'>;

/**
 * The app's **left section**: one panel body, named in the app's registry, drawn
 * beside the canvas. Framed, it is the layout's resizable left section; floating,
 * a panel at the top left under the tools. Off by default — an app that names none
 * keeps the whole width for the canvas.
 */
export interface AppLeft {
  /** The panel body, by name in the app's registry (`PanelSpec.component`). */
  component: string;
  /** Header of the section. */
  title?: string;
  /** Handed to the body as its `options`. Merged by key over an app's defaults. */
  options?: Record<string, unknown>;
  /** Framed: initial size, percent number or CSS size. Default `18`. */
  defaultSize?: number | string;
  /** Framed: the drag handle's floor. */
  minSize?: number | string;
  /** Framed: the drag handle's ceiling. */
  maxSize?: number | string;
  /** Floating: width in px. Default `240`. */
  width?: number;
}

/** The app's JSON: its defaults, or a host's overrides of them. */
export interface AppSpec {
  /** Default `'framed'`. */
  layout?: AppLayout;
  /**
   * A toolbar per region, by region name. Its items merge by key over the
   * defaults'; `null` removes the region's toolbar. A region with `rail: true`
   * and no items lists the app's panels.
   */
  regions?: Partial<Record<ToolbarRegion, RegionToolbar | null>>;
  /** The panels the app can open, in rail order. Merged by `id`. */
  panels?: PanelEntry[];
  /** The panel open when the app opens. Default none. */
  defaultPanel?: string;
  /** The left section, e.g. a designer's template list. Off by default; `null` in an override removes it. */
  left?: AppLeft | null;
  /** The right-click menus — the canvas, a node, an edge, a selection — each merged by key. */
  menus?: AppMenus;
}

/** Panels merged by `id`: an override changes the fields it names, `hidden` removes, `before` / `after` place. */
function mergePanels(base: readonly PanelEntry[], over: readonly PanelEntry[]): PanelSpec[] {
  const asItems = (list: readonly PanelEntry[]) => list.map((p) => ({ ...p, key: p.id }) as unknown as ToolbarItemEntry);
  return mergeItems(asItems(base), asItems(over)).map((entry) => {
    const panel = { ...(entry as unknown as PanelSpec & { key?: string }) };
    delete panel.key;
    return panel;
  });
}

/** Merge a host's overrides over an app's defaults. */
export function mergeAppSpec(base: AppSpec, over: AppSpec | undefined): AppSpec {
  if (!over) return base;
  const regions = { ...base.regions };
  for (const [region, toolbar] of Object.entries(over.regions ?? {}) as [ToolbarRegion, RegionToolbar | null][]) {
    const prev = regions[region];
    regions[region] =
      toolbar === null || !prev
        ? toolbar
        : { ...prev, ...toolbar, items: mergeItems(prev.items ?? [], toolbar.items ?? []) as ToolbarItemSpec[] };
  }
  const layout = over.layout ?? base.layout;
  const defaultPanel = over.defaultPanel ?? base.defaultPanel;
  const left =
    over.left === undefined
      ? base.left
      : over.left === null || !base.left
        ? over.left
        : { ...base.left, ...over.left, options: { ...base.left.options, ...over.left.options } };
  const menus: AppMenus = { ...base.menus };
  for (const [menu, items] of Object.entries(over.menus ?? {}) as [keyof AppMenus, ToolbarItemEntry[]][]) {
    menus[menu] = mergeItems(menus[menu] ?? [], items);
  }
  return {
    ...(layout ? { layout } : {}),
    regions,
    panels: mergePanels(base.panels ?? [], over.panels ?? []),
    ...(defaultPanel ? { defaultPanel } : {}),
    ...(left ? { left } : {}),
    ...(Object.keys(menus).length > 0 ? { menus } : {}),
  };
}

/** A rail's items when it lists none: one `panel` item per panel, except those marked `rail: false`. */
function railItems(panels: readonly PanelSpec[]): ToolbarItemSpec[] {
  return panels.filter((p) => p.rail !== false).flatMap((p): ToolbarItemSpec[] => [
    ...(p.separatorBefore ? [{ type: 'divider' as const, ...(p.modes ? { modes: p.modes } : {}) }] : []),
    {
      type: 'panel',
      key: p.id,
      panel: p.id,
      icon: p.icon,
      label: p.title,
      ...(p.badge ? { badge: p.badge } : {}),
      ...(p.modes ? { modes: p.modes } : {}),
      ...(p.when ? { when: p.when } : {}),
      ...(p.density ? { density: p.density } : {}),
    },
  ]);
}

/** The floating layout's rail, when the app has panels and names no `top-right` region. */
const FLOATING_RAIL: RegionToolbar = { rail: true, orientation: 'vertical', surface: 'hairline' };

/**
 * The app's regions as canvas config: each region's toolbar, saved in
 * `definition.toolbars` under the region's name, its items resolved from the
 * item catalog. A floating app with panels gets a rail top-right.
 */
export function appToolbars(spec: AppSpec, resolve: ToolbarItemResolver): CanvasConfig {
  const panels = (spec.panels ?? []) as PanelSpec[];
  const regions = { ...spec.regions };
  if (spec.layout === 'floating' && panels.length > 0 && regions['top-right'] === undefined) regions['top-right'] = FLOATING_RAIL;
  const toolbars: Record<string, ToolbarOverride | null> = {};
  for (const [region, toolbar] of Object.entries(regions) as [ToolbarRegion, RegionToolbar | null | undefined][]) {
    if (toolbar === undefined) continue;
    if (toolbar === null) {
      toolbars[region] = null;
      continue;
    }
    const items = toolbar.rail && !toolbar.items?.length ? railItems(panels) : toolbar.items;
    toolbars[region] = { ...toolbar, region, ...(items ? { items } : {}) };
  }
  return mergeConfig({}, { toolbars }, resolve);
}

/**
 * The region of the app's rail over the canvas, if it has one — the open panel
 * sits beside it. A rail in the header or footer lists the panels, but they
 * open as tabs in the right section.
 */
export function railRegion(spec: AppSpec): ToolbarRegion | null {
  const regions = spec.regions ?? {};
  for (const [region, toolbar] of Object.entries(regions) as [ToolbarRegion, RegionToolbar | null | undefined][]) {
    if (toolbar?.rail && rowOf(region) === null) return region;
  }
  if (spec.layout === 'floating' && (spec.panels?.length ?? 0) > 0 && regions['top-right'] === undefined) return 'top-right';
  return null;
}

/** Whether the header shows by default: on when framed, off when floating, as the regions say when custom. */
export function headerShown(spec: AppSpec): boolean {
  if (spec.layout === 'floating') return false;
  if (spec.layout === 'custom') return Object.keys(spec.regions ?? {}).some((r) => r.startsWith('header-'));
  return true;
}
