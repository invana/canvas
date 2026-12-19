/**
 * The app's **right-click menus** — the empty canvas, a node, a relationship,
 * a selection — as item lists, the same JSON items a toolbar holds, merged by
 * key. Each menu is headed by what it is for (`LHR · airport` with the type's
 * colour, `Board · Network`, `Selection · 12 nodes`), then its rows.
 *
 * - A `command` / `toggle` / `choice` row runs its command with `args.target`
 *   added — what was right-clicked ({@link CommandTarget}); label, shortcut,
 *   disabled and checked follow the command, and one whose command isn't
 *   registered is left out.
 * - A `panel` row opens that panel; a `link` row opens its `href`; a `divider`
 *   is a line, dropped when it would lead, trail or double up.
 * - A `slot` row draws the rows its provider in `slots` builds for the target
 *   (rows whose content is live, or fetched) — none when nothing provides it.
 *   A change of `version` builds an open menu again, so a slot's rows can fill
 *   in after the menu opened.
 * - `{type}`, `{id}` and `{label}` in a label are the target's; `{label}` is a
 *   node's label as the canvas draws it, its id elsewhere.
 * - `modes`, `hidden`, `when`, `hiddenWhen`, `disabled` and `disabledWhen` apply
 *   as in a toolbar; `destructive` draws a row in the destructive colour.
 *
 * A right-click on a node that is one of two or more selected opens the
 * selection menu; any other node is selected as its menu opens, so a command
 * acting on the selection acts on it.
 */

import { useCallback, useMemo } from 'react';
import type { Canvas, ToolbarItemEntry, ToolbarItemSpec } from '@invana/canvas';
import { readableLabel, type ClickSelectBehaviour, type CommandTarget, type ContextMenuEvent, type GraphLayer } from '@invana/graph';
import { inAppMode, useAppMode, useCanvas } from '@invana/canvas-react';
import type { MenuItem } from '@invana/ui';

import type { MenuHeader } from '../components/MenuItemList';
import { catalogItems } from '../toolbar/catalog';
import { nodeSwatchColor } from '../view-panels/element-display';
import { commandMenuItems } from './commandMenuItems';
import { openAppPanel, useElementCommands } from './elementCommands';
import { GraphContextMenuRoot, type GraphContextMenuContext } from './GraphContextMenuBase';

/** The app's four right-click menus, by what is right-clicked. Each is an item list merged by key. */
export interface AppMenus {
  /** The empty canvas. */
  canvas?: ToolbarItemEntry[];
  /** A node that is not part of a larger selection. */
  node?: ToolbarItemEntry[];
  /** A relationship. */
  edge?: ToolbarItemEntry[];
  /** A node that is one of two or more selected. */
  selection?: ToolbarItemEntry[];
}

/**
 * Builds a `slot` row's menu rows for what was right-clicked. `opening` is
 * `true` when the menu opens and `false` when an open menu is built again — a
 * slot that fetches does so on opening only.
 */
export type AppMenuSlot = (target: CommandTarget, ctx: { opening: boolean }) => MenuItem[];

export interface AppContextMenusProps {
  /** The menus. A menu left out isn't opened. */
  menus: AppMenus;
  /** The providers of `slot` rows, by slot name. */
  slots?: Readonly<Record<string, AppMenuSlot>>;
  /** A change while a menu is open builds it again — for slot rows that fill in later. */
  version?: number;
  /** How a type reads in a row's `{type}` — "Hide every airport" for `AirRoutes.airport`. The type itself when absent. */
  typeName?: (type: string) => string;
  /** GraphLayer the menus watch. Default `'graph'`. */
  layerId?: string;
  /** `ClickSelectBehaviour` the selection is read from. Default `'click-select'`. */
  selectBehaviourId?: string;
}

/** Tailwind classes that mark a disabled row (`MenuItem` draws `disabled` only on actions). */
const DISABLED_CLASS = 'pointer-events-none opacity-50';

/** Whether a command's value counts as on. */
const truthy = (v: unknown): boolean => v !== null && v !== undefined && v !== false && v !== '' && v !== 0;

/** `{type}` and `{id}` in a label, filled from the target; `typeName` names the type. */
function fill(label: string, target: CommandTarget, typeName?: (type: string) => string, named?: string): string {
  const type = target.type ? (typeName?.(target.type) ?? target.type) : '';
  const id = target.id ?? '';
  return label.replace(/\{type\}/g, type).replace(/\{id\}/g, id).replace(/\{label\}/g, named ?? id);
}

/** Items → kit `MenuItem`s for the current mode and target, dividers tidied. `slots` provide `slot` rows. */
export function appMenuRows(
  canvas: Canvas,
  items: readonly ToolbarItemSpec[],
  mode: string | null,
  target: CommandTarget,
  slots?: { rows: Readonly<Record<string, AppMenuSlot>>; opening: boolean },
  typeName?: (type: string) => string,
  /** What `{label}` reads; the target's id when absent. */
  named?: string,
): MenuItem[] {
  const on = (name: string | undefined): boolean => !!name && canvas.commands.has(name) && truthy(canvas.commands.value(name));
  const out: MenuItem[] = [];
  let n = 0;
  for (const item of items) {
    if (item.hidden || !inAppMode(item.modes, mode)) continue;
    if (item.when !== undefined && !on(item.when)) continue;
    if (on(item.hiddenWhen)) continue;
    if (item.type === 'divider') {
      if (out.length > 0 && !out[out.length - 1]!.separator) out.push({ id: `sep-${n++}`, label: '', separator: true });
      continue;
    }
    const disabled = item.disabled === true || on(item.disabledWhen);
    const shortcut = typeof item.shortcut === 'string' ? item.shortcut : undefined;
    if (item.type === 'command' || item.type === 'toggle' || item.type === 'choice') {
      const args = { ...(item.args && typeof item.args === 'object' ? (item.args as object) : {}), target };
      const rows = commandMenuItems(canvas, [
        {
          command: item.command,
          args,
          // The row's key, so two rows on one command (Expand · Expand out) keep apart.
          ...(item.key ? { id: item.key } : {}),
          // A toggle is on or off: a check, never a submenu of the command's options.
          ...(item.type === 'toggle' ? { toggle: true } : {}),
          ...(item.label ? { label: fill(item.label, target, typeName, named) } : {}),
          ...(shortcut ? { shortcut } : {}),
        },
      ]);
      for (const row of rows) {
        const destructive = item.type === 'command' && item.destructive;
        out.push({
          ...row,
          ...(destructive ? { destructive: true } : {}),
          ...(disabled ? { onClick: undefined, className: DISABLED_CLASS } : {}),
        });
      }
      continue;
    }
    if (item.type === 'panel') {
      out.push({
        id: item.key ?? `panel-${item.panel}`,
        label: fill(item.label, target, typeName, named),
        ...(shortcut ? { shortcut } : {}),
        ...(disabled ? { className: DISABLED_CLASS } : { onClick: () => openAppPanel(canvas, item.panel) }),
      });
      continue;
    }
    if (item.type === 'slot') {
      const rows = slots?.rows[item.slot]?.(target, { opening: slots.opening }) ?? [];
      for (const row of rows) out.push(disabled ? { ...row, onClick: undefined, disabled: true } : row);
      continue;
    }
    if (item.type === 'link') {
      out.push({
        id: item.key ?? item.href,
        label: fill(item.label, target, typeName, named),
        ...(disabled ? { className: DISABLED_CLASS } : { href: item.href }),
      });
    }
  }
  while (out.length > 0 && out[out.length - 1]!.separator) out.pop();
  return out;
}

/** The active layout preset's name, for the canvas menu's header. */
function presetLabel(canvas: Canvas): string | undefined {
  const id = canvas.store.view.getState().definition.layoutPreset?.id;
  if (!id) return undefined;
  return canvas.commands.options('layout.preset').find((o) => o.value === id)?.label ?? id;
}

/** The app's right-click menus. Mount it inside the canvas root. Registers `element.edit` / `element.add`. */
export function AppContextMenus({ menus, slots, version, typeName, layerId = 'graph', selectBehaviourId = 'click-select' }: AppContextMenusProps) {
  const canvas = useCanvas();
  const mode = useAppMode(canvas);
  useElementCommands(canvas, layerId);

  // Strings and patches resolve from the item catalog.
  const lists = useMemo(
    () => ({
      canvas: menus.canvas ? catalogItems(menus.canvas) : undefined,
      node: menus.node ? catalogItems(menus.node) : undefined,
      edge: menus.edge ? catalogItems(menus.edge) : undefined,
      selection: menus.selection ? catalogItems(menus.selection) : undefined,
    }),
    [menus],
  );
  const at = (base: GraphContextMenuContext) => ({ world: { ...base.world }, screen: { ...base.screen } });
  const slotsFor = useCallback(
    (base: GraphContextMenuContext) => (slots ? { rows: slots, opening: !base.refreshing } : undefined),
    [slots],
  );

  const buildCanvas = useCallback(
    (_e: ContextMenuEvent, base: GraphContextMenuContext) =>
      lists.canvas
        ? {
            items: appMenuRows(canvas, lists.canvas, mode, { kind: 'canvas', ...at(base) }, slotsFor(base), typeName),
            header: { title: 'Board', sub: presetLabel(canvas) },
          }
        : [],
    [lists, canvas, mode, slotsFor, typeName],
  );

  const buildNode = useCallback(
    (e: ContextMenuEvent, base: GraphContextMenuContext) => {
      const id = e.id as string;
      const select = canvas.behaviours.get<ClickSelectBehaviour>(selectBehaviourId);
      const picked = select?.getSelectedShapeIds() ?? [];
      if (lists.selection && picked.length > 1 && picked.includes(id)) {
        const edgeIds = select?.getSelectedConnectorIds() ?? [];
        return {
          items: appMenuRows(canvas, lists.selection, mode, { kind: 'selection', nodeIds: picked, edgeIds, ...at(base) }, slotsFor(base), typeName),
          header: { title: 'Selection', sub: `${picked.length} nodes` },
        };
      }
      if (!lists.node) return [];
      if (select && !select.isSelected(id)) {
        select.clearSelection();
        select.select(id, 'shape');
      }
      const layer = canvas.layers.get<GraphLayer>(layerId);
      const n = layer?.store.getNode(id);
      const type = n?.type ?? '';
      const swatch = n && layer ? nodeSwatchColor(layer.resolveNodeStyle(n)) : undefined;
      const header: MenuHeader = { title: id, sub: type && (typeName?.(type) ?? type), ...(swatch ? { swatch } : {}) };
      const named = n ? readableLabel(n) : undefined;
      return { items: appMenuRows(canvas, lists.node, mode, { kind: 'node', id, type, ...at(base) }, slotsFor(base), typeName, named), header };
    },
    [canvas, layerId, selectBehaviourId, lists, mode, slotsFor, typeName],
  );

  const buildEdge = useCallback(
    (e: ContextMenuEvent, base: GraphContextMenuContext) => {
      if (!lists.edge) return [];
      const id = e.id as string;
      const ed = canvas.layers.get<GraphLayer>(layerId)?.store.getEdge(id);
      const type = ed?.type ?? '';
      const title = ed ? `${ed.source} → ${ed.target}` : id;
      return {
        items: appMenuRows(canvas, lists.edge, mode, { kind: 'edge', id, type, ...at(base) }, slotsFor(base), typeName),
        header: { title, sub: type && (typeName?.(type) ?? type) },
      };
    },
    [canvas, layerId, lists, mode, slotsFor, typeName],
  );

  return (
    <>
      {lists.canvas && <GraphContextMenuRoot target="canvas" id="board-menu" layerId={layerId} build={buildCanvas} version={version} />}
      {(lists.node || lists.selection) && (
        <GraphContextMenuRoot target="node" id="board-node-menu" layerId={layerId} build={buildNode} version={version} />
      )}
      {lists.edge && <GraphContextMenuRoot target="edge" id="board-edge-menu" layerId={layerId} build={buildEdge} version={version} />}
    </>
  );
}
