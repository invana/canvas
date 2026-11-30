// PinnedViewPanel — the nodes the user pinned, and the two acts that go with them.
//
// The rail's **Pinned** panel over the store's `pinned` flag (the one a drag-end
// and the `graph.pin` command write): each pinned node is a row — name, type —
// that frames it when clicked, and its pin button unpins it. The head holds
// **Show all pinned** (`graph.fitPinned`: the camera fits the pinned nodes) and
// **Only pinned** (`graph.onlyPinned`: everything else dims). Both are commands,
// so a menu, a key or a story drives the same thing.
//
// Like `FindInCanvasViewPanel` it takes a *live* `GraphCanvas` and reads its
// `GraphLayer` store; `@invana/graph` is imported for types only.

import type { GraphCanvas, GraphLayer, GraphNode } from '@invana/graph';
import { Button, EmptyState, cn } from '@invana/ui';
import { useCommandStates } from '@invana/canvas-react';
import { Crosshair, Pin, PinOff } from 'lucide-react';
import { useEffect, useState } from 'react';

import { displayNameOf, labelOfNode } from '../element-display';

export interface PinnedViewPanelProps {
  /** The live canvas engine. */
  canvas: GraphCanvas | null;
  /** The graph layer whose pinned nodes this lists. Default `'graph'`. */
  layerId?: string;
  /** Minimum zoom a row click zooms in to. Default `2`. */
  focusZoom?: number;
  className?: string;
}

/** The pinned nodes of `layer`, in store order. */
function pinnedNodes(layer: GraphLayer | undefined): GraphNode[] {
  if (!layer) return [];
  const out: GraphNode[] = [];
  for (const id of layer.store.pinnedIds()) {
    const node = layer.store.getNode(id);
    if (node) out.push(node);
  }
  return out;
}

export function PinnedViewPanel({ canvas, layerId = 'graph', focusZoom = 2, className }: PinnedViewPanelProps) {
  const layer = canvas?.layers.get<GraphLayer>(layerId) ?? undefined;
  const store = layer?.store;
  const [nodes, setNodes] = useState<GraphNode[]>(() => pinnedNodes(layer));
  const args = { layerId };
  const { states, run } = useCommandStates(
    [
      { command: 'graph.fitPinned', args },
      { command: 'graph.onlyPinned', args },
    ],
    canvas,
  );
  const [fit, only] = states;

  // Follow the store: a pin, an unpin, a removal — coalesced to one read per frame.
  useEffect(() => {
    if (!store) {
      setNodes([]);
      return;
    }
    let frame = 0;
    const recompute = (): void => setNodes(pinnedNodes(layer));
    const schedule = (): void => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        recompute();
      });
    };
    recompute();
    const offs = [
      store.events.on('node:add', schedule),
      store.events.on('node:remove', schedule),
      store.events.on('node:update', ({ patch }) => {
        if (patch.pinned !== undefined) schedule();
      }),
    ];
    return () => {
      if (frame) cancelAnimationFrame(frame);
      for (const off of offs) off();
    };
  }, [store, layer]);

  if (!canvas || !layer) return <EmptyState title="No graph here" description="Pinned nodes need a graph layer." />;

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={!fit?.enabled}
          onClick={() => run('graph.fitPinned', args)}
          className="gap-1.5 [&_svg]:size-3.5"
        >
          <Crosshair /> Show all pinned
        </Button>
        <Button
          variant={only?.active ? 'default' : 'outline'}
          size="sm"
          aria-pressed={only?.active ?? false}
          onClick={() => run('graph.onlyPinned', args)}
          className="gap-1.5 [&_svg]:size-3.5"
        >
          <Pin /> Only pinned
        </Button>
      </div>
      {nodes.length === 0 ? (
        <EmptyState title="Nothing pinned" description="Right-click a node and choose Pin to keep it here." />
      ) : (
        <ul className="flex flex-col">
          {nodes.map((node) => (
            <li key={node.id} className="hover:bg-muted flex items-center gap-1 rounded-md pr-1">
              <button
                type="button"
                onClick={() => layer.focusNode(node.id, { zoom: focusZoom })}
                className="flex min-w-0 flex-1 flex-col items-start px-2 py-1.5 text-left"
              >
                <span className="w-full truncate text-sm">{displayNameOf(node)}</span>
                <span className="text-muted-foreground text-xs">{labelOfNode(node)}</span>
              </button>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`Unpin ${displayNameOf(node)}`}
                onClick={() => layer.store.setPinned(node.id, false)}
              >
                <PinOff />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
