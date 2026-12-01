/**
 * The **element commands** a menu or toolbar names to open and add elements —
 * UI verbs, so they live here rather than in `@invana/graph`:
 *
 * | Name | Args | Does |
 * |---|---|---|
 * | `element.edit` | `{ target }` (a node or edge) | opens it in the Element panel's editor |
 * | `element.add` | `{ layerId?, target }` (`target.world`) | adds a node at that point and opens it in the editor |
 *
 * `useElementCommands` registers them while mounted. The helpers below are
 * what they — and the board's draw tools — call.
 */

import { useEffect } from 'react';
import type { Canvas } from '@invana/canvas';
import { type CommandTarget, type GraphLayer, type GraphNode, UNKNOWN_TYPE } from '@invana/graph';

import { APP_PANEL_COMMAND } from '../toolbar/commands';
import { editElement } from '../view-panels/element';

/** Expand a node's (or the selection's) neighbours — registered while the board has an `ExpandSource`. */
export const GRAPH_EXPAND_COMMAND = 'graph.expand';

/** Take back what a node's expands added — registered with {@link GRAPH_EXPAND_COMMAND}. */
export const GRAPH_COLLAPSE_COMMAND = 'graph.collapse';

/** Open an app panel — unless it is already open, which the command would close. */
export function openAppPanel(canvas: Canvas, id: string): void {
  if (canvas.commands.value(APP_PANEL_COMMAND) !== id) void canvas.commands.run(APP_PANEL_COMMAND, { value: id });
}

/** Open an element in the Element panel's editor. */
export function openElementEditor(canvas: Canvas, kind: 'node' | 'edge', id: string, isNew = false): void {
  editElement(canvas, { kind, id }, { isNew });
  openAppPanel(canvas, 'element');
}

/** A drawn element's id until a backend gives it its own. */
export function newElementId(): string {
  return `new-${globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)}`;
}

const targetOf = (args: unknown): CommandTarget | undefined =>
  args && typeof args === 'object' ? (args as { target?: CommandTarget }).target : undefined;

/** Register `element.edit` and `element.add` on `canvas` while mounted. */
export function useElementCommands(canvas: Canvas | null, layerId = 'graph', newId: () => string = newElementId): void {
  useEffect(() => {
    if (!canvas) return;
    const offs = [
      canvas.commands.register('element.edit', {
        label: 'Edit',
        category: 'Edit',
        isEnabled: (_c, args) => {
          const t = targetOf(args);
          return (t?.kind === 'node' || t?.kind === 'edge') && !!t.id;
        },
        run: (c, args) => {
          const t = targetOf(args);
          if ((t?.kind === 'node' || t?.kind === 'edge') && t.id) openElementEditor(c, t.kind, t.id);
        },
      }),
      canvas.commands.register('element.add', {
        label: 'Add a node here',
        category: 'Edit',
        isEnabled: (c, args) => !!targetOf(args)?.world && !!c.layers.get<GraphLayer>(layerId),
        run: (c, args) => {
          const world = targetOf(args)?.world;
          const store = c.layers.get<GraphLayer>(layerId)?.store;
          if (!world || !store) return;
          const node: GraphNode = { id: newId(), type: UNKNOWN_TYPE, position: { x: world.x, y: world.y }, pinned: true };
          store.addData({ nodes: [node], edges: [] });
          openElementEditor(c, 'node', node.id, true);
        },
      }),
    ];
    return () => {
      for (const off of offs) off();
    };
  }, [canvas, layerId, newId]);
}
