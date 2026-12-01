/**
 * Binds an {@link ExpandController} to a board: its commands, its menu rows and
 * its status line.
 *
 * | Command | Args | Does |
 * |---|---|---|
 * | `graph.expand` | `{ direction?, via?, to?, end?, target? }` | expands the target — a node, a selection, an edge's ends (`end: 'source' \| 'target'` for one; `via` defaults to the edge's type) — else the selected nodes. `direction` defaults to `'both'` |
 * | `graph.collapse` | `{ target? }` | collapses the target node or selection, else the selected nodes; enabled while it would remove something |
 *
 * | Menu slot | Target | Rows |
 * |---|---|---|
 * | `expand-along` | node | *Expand along ▸* — the node's options, fetched as the menu opens |
 * | `collapse` | node · selection | *Collapse* / *Collapse all* with "N of M", or why not |
 * | `expand-edge` | edge | *Expand along <type>*, and from either end only |
 *
 * Without a source nothing registers and the slots draw nothing, so the rows
 * that name them drop out of the menus.
 */

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { type CommandTarget, type GraphCanvas, type GraphLayer, isAnnotationElement, selectedElementIds } from '@invana/graph';
import { Button, cn, type MenuItem, Spinner } from '@invana/ui';
import { X } from 'lucide-react';

import type { AppMenuSlot } from '../menus/AppContextMenus';
import { GRAPH_COLLAPSE_COMMAND, GRAPH_EXPAND_COMMAND } from '../menus/elementCommands';
import { type ExpandAsk, ExpandController } from './controller';
import { EXPAND_PAGE_SIZE, type ExpandDirection, type ExpandSource } from './types';

/** Options of {@link useExpand}. */
export interface UseExpandOptions {
  /** The board canvas's id, passed to the source. Default `'canvas'`. */
  canvasId?: string;
  /** Default `'graph'`. */
  layerId?: string;
  /** Default `'click-select'`. */
  selectId?: string;
}

/** What {@link useExpand} gives a board: the controller and the menu slots, both `undefined` without a source. */
export interface UseExpandResult {
  controller: ExpandController | undefined;
  slots: Readonly<Record<string, AppMenuSlot>> | undefined;
  /** Bumps on every change, to rebuild an open menu. */
  version: number;
}

/** Args of `graph.expand`. */
interface ExpandArgs {
  direction?: ExpandDirection;
  via?: string;
  to?: string;
  end?: 'source' | 'target';
  target?: CommandTarget;
}

const noop = () => () => {};
const argsOf = (args: unknown): ExpandArgs => (args && typeof args === 'object' ? (args as ExpandArgs) : {});

/** Register the expand commands on `canvas` while `source` is given, and hand back the menu slots. */
export function useExpand(canvas: GraphCanvas, source: ExpandSource | undefined, opts: UseExpandOptions = {}): UseExpandResult {
  const { canvasId = 'canvas', layerId = 'graph', selectId = 'click-select' } = opts;
  const sourceRef = useRef(source);
  sourceRef.current = source;
  const idRef = useRef(canvasId);
  idRef.current = canvasId;
  const enabled = source !== undefined;

  // Made and disposed in one effect, so StrictMode's mount, cleanup, mount leaves a live controller.
  const [controller, setController] = useState<ExpandController | undefined>(undefined);
  useEffect(() => {
    if (!enabled) {
      setController(undefined);
      return;
    }
    const made = new ExpandController(canvas, { source: () => sourceRef.current, canvasId: () => idRef.current, layerId, selectId });
    setController(made);
    return () => made.dispose();
  }, [canvas, enabled, layerId, selectId]);

  useEffect(() => {
    if (!controller) return;
    // The records a command acts on: its target's, else the selection's — never an annotation card.
    const records = (ids: readonly string[]) => {
      const store = canvas.layers.get<GraphLayer>(layerId)?.store;
      return ids.filter((id) => store?.hasNode(id) && !isAnnotationElement(store.getNode(id)));
    };
    const askOf = (args: unknown): ExpandAsk => {
      const a = argsOf(args);
      const t = a.target;
      const base = { direction: a.direction ?? 'both', ...(a.to !== undefined ? { to: a.to } : {}) };
      if (t?.kind === 'edge' && t.id) {
        const edge = canvas.layers.get<GraphLayer>(layerId)?.store.getEdge(t.id);
        const ends = !edge ? [] : a.end === 'source' ? [edge.source] : a.end === 'target' ? [edge.target] : [edge.source, edge.target];
        return { ...base, nodeIds: records(ends), via: a.via ?? String(edge?.type ?? '') };
      }
      const ids = t?.kind === 'node' && t.id ? [t.id] : t?.kind === 'selection' ? (t.nodeIds ?? []) : selectedElementIds(canvas, selectId).nodeIds;
      return { ...base, nodeIds: records(ids), ...(a.via !== undefined ? { via: a.via } : {}) };
    };
    const offs = [
      canvas.commands.register(GRAPH_EXPAND_COMMAND, {
        label: 'Expand neighbours',
        isEnabled: (_c, args) => !controller.busy && askOf(args).nodeIds.length > 0,
        run: (_c, args) => void controller.expand(askOf(args)),
      }),
      canvas.commands.register(GRAPH_COLLAPSE_COMMAND, {
        label: 'Collapse',
        isEnabled: (_c, args) => controller.collapsePlan(askOf(args).nodeIds).removeNodes.length > 0,
        run: (_c, args) => controller.collapse(askOf(args).nodeIds),
      }),
    ];
    return () => {
      for (const off of offs) off();
    };
  }, [canvas, controller, layerId, selectId]);

  const version = useSyncExternalStore(controller?.subscribe ?? noop, () => controller?.version ?? 0);
  const slots = useMemo(() => (controller ? expandMenuSlots(controller) : undefined), [controller]);
  return { controller, slots, version };
}

/** A row that says something and does nothing. */
const note = (id: string, label: string): MenuItem => ({ id, label, disabled: true });

/** The expand rows a menu draws by slot name — see the module doc. */
export function expandMenuSlots(controller: ExpandController): Record<string, AppMenuSlot> {
  const run = (ask: ExpandAsk) => () => void controller.expand(ask);
  return {
    'expand-along': (target, { opening }) => {
      if (target.kind !== 'node' || !target.id) return [];
      const nodeId = target.id;
      if (opening) controller.loadOptions(nodeId);
      const state = controller.optionsOf(nodeId);
      const children: MenuItem[] =
        !state || state.status === 'loading'
          ? [note('expand-along:loading', 'Loading…')]
          : state.status === 'error'
            ? [note('expand-along:error', `Could not load the options — ${state.message}`)]
            : state.options.length === 0
              ? [note('expand-along:none', 'Nothing to expand')]
              : state.options.map((o, i) => ({
                  id: `expand-along:${i}`,
                  label: `${o.name ?? o.via} ${o.direction === 'out' ? '→' : '←'} ${o.to}${o.stitch ? ' · stitch' : ''}`,
                  shortcut: String(o.count),
                  ...(controller.busy
                    ? { disabled: true }
                    : { onClick: run({ nodeIds: [nodeId], direction: o.direction, via: o.via, to: o.to, ...(o.name !== undefined ? { name: o.name } : {}) }) }),
                }));
      return [{ id: 'expand-along', label: 'Expand along', children }];
    },

    collapse: (target) => {
      const many = target.kind === 'selection';
      const ids = many ? [...(target.nodeIds ?? [])] : target.kind === 'node' && target.id ? [target.id] : [];
      if (ids.length === 0) return [];
      const label = many ? 'Collapse all' : 'Collapse';
      const plan = controller.collapsePlan(ids);
      if (plan.removeNodes.length === 0) {
        const why = many ? 'nothing expanded from these yet' : `nothing expanded from ${controller.label(ids[0]!)} yet`;
        return [note('collapse', plan.added.length === 0 ? `${label} — ${why}` : `${label} — what was added is linked elsewhere`)];
      }
      return [
        {
          id: 'collapse',
          label,
          shortcut: `${plan.removeNodes.length} of ${plan.added.length}`,
          onClick: () => controller.collapse(ids),
        },
      ];
    },

    'expand-edge': (target) => {
      if (target.kind !== 'edge' || !target.id) return [];
      const edge = controller.store?.getEdge(target.id);
      if (!edge) return [];
      const via = String(edge.type ?? '');
      const name = controller.nameOf(via);
      const row = (id: string, label: string, nodeIds: string[]): MenuItem => ({
        id,
        label,
        ...(controller.busy ? { disabled: true } : { onClick: run({ nodeIds, direction: 'both', via }) }),
      });
      return [
        row('expand-edge', `Expand along ${name}`, [edge.source, edge.target]),
        row('expand-edge:source', `Expand along ${name} from ${controller.label(edge.source)} only`, [edge.source]),
        row('expand-edge:target', `Expand along ${name} from ${controller.label(edge.target)} only`, [edge.target]),
      ];
    },
  };
}

/**
 * The status line over the board's bottom edge: what an expand or collapse did,
 * with *More 25* and *Undo*. Shows while the controller has a status.
 */
export function ExpandStatus({ controller, className }: { controller: ExpandController; className?: string }) {
  useSyncExternalStore(controller.subscribe, () => controller.version);
  const status = controller.status;
  if (!status) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'bg-popover text-popover-foreground pointer-events-auto absolute bottom-3 left-1/2 z-[2] flex max-w-[calc(100%-24px)] -translate-x-1/2 items-center gap-1 rounded-md border py-1 pr-1 pl-3 text-sm shadow-md',
        className,
      )}
    >
      {status.tone === 'busy' && <Spinner className="text-muted-foreground size-3.5 shrink-0" />}
      <span className={cn('min-w-0 truncate', status.tone === 'error' && 'text-destructive')}>{status.text}</span>
      {status.more && (
        <Button variant="ghost" size="xs" onClick={status.more}>
          More {EXPAND_PAGE_SIZE}
        </Button>
      )}
      {status.undo && (
        <Button variant="ghost" size="xs" onClick={status.undo}>
          Undo
        </Button>
      )}
      {status.tone !== 'busy' && (
        <Button variant="ghost" size="icon-xs" aria-label="Dismiss" onClick={() => controller.dismiss()}>
          <X />
        </Button>
      )}
    </div>
  );
}
