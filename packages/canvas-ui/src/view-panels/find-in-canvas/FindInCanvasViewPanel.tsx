// FindInCanvasViewPanel — find a node on the board by typing part of its name.
//
// | Piece | Does |
// |---|---|
// | The box | focused when the panel opens; a node matches when its name, its id or one of its property values holds the text, case ignored (`findNodes`) |
// | "k of n" | where you are among the matches the board draws |
// | ↵ · ⇧↵ | centre on the current match and select it; again, the next (⇧ the previous) |
// | A row click | centres on that match and selects it |
// | "not on this board" | a match the board doesn't draw — hidden by hand, by type, by the filter, under a collapsed group — listed after the rest, muted, never stepped to |
// | Esc | closes the panel (`onClose`) |
//
// It searches what is loaded, not the graph behind it: a host's own search is the
// host's. Field-by-field queries are the Filter panel's (`airport.routes > 40`).
//
// Like the other view panels it takes the live `GraphCanvas` as a prop and reads
// its `GraphLayer` store; until the canvas is ready it says there is no graph.

import { findNodes } from '@invana/graph';
import type { ClickSelectBehaviour, FindMatch, GraphCanvas, GraphLayer } from '@invana/graph';
import { Input } from '@invana/forms';
import { Badge, EmptyState, cn } from '@invana/ui';
import { Search } from 'lucide-react';
import { type KeyboardEvent, type ReactNode, useEffect, useMemo, useState } from 'react';

export interface FindInCanvasViewPanelProps {
  /** The live canvas engine (null until `<Canvas>` publishes it). */
  canvas: GraphCanvas | null;
  /** GraphLayer whose nodes it finds. Default `'graph'`. */
  layerId?: string;
  /** Minimum zoom a match is centred at. Default `2`. */
  focusZoom?: number;
  /**
   * `ClickSelectBehaviour` the current match is selected on — the app-wide
   * selection, as the node menu's *Select*. Default `'click-select'`; with none
   * registered a match is only centred.
   */
  selectBehaviourId?: string;
  /** The text in the box when it opens — a host that opens Find from its own search. Default `''`. */
  defaultQuery?: string;
  /** Most rows listed; the count still counts every match. Default `50`. */
  maxResults?: number;
  /** Esc: close the panel. An app's rail passes its own close. */
  onClose?: () => void;
  className?: string;
}

/** Find a node by a word; step through the matches the board draws. */
export function FindInCanvasViewPanel({ canvas, layerId = 'graph', ...rest }: FindInCanvasViewPanelProps): ReactNode {
  const layer = canvas?.layers.get<GraphLayer>(layerId) ?? undefined;
  if (!canvas || !layer) return <EmptyState title="No graph here" description="Find needs a graph layer." />;
  return <FindBody canvas={canvas} layer={layer} {...rest} />;
}

interface FindBodyProps extends Omit<FindInCanvasViewPanelProps, 'canvas' | 'layerId'> {
  canvas: GraphCanvas;
  layer: GraphLayer;
}

/** The panel once the canvas and its graph layer exist. */
function FindBody({
  canvas,
  layer,
  focusZoom = 2,
  selectBehaviourId = 'click-select',
  defaultQuery = '',
  maxResults = 50,
  onClose,
  className,
}: FindBodyProps) {
  const [query, setQuery] = useState(defaultQuery);
  // Which drawn match is current, and whether the camera has gone to it yet:
  // the first ↵ centres on the first match, the next ↵ moves on.
  const [current, setCurrent] = useState(0);
  const [visited, setVisited] = useState(false);

  // Re-run the match when the graph changes under it — once a frame.
  const [rev, setRev] = useState(0);
  useEffect(() => {
    const store = layer.store;
    let frame = 0;
    const bump = (): void => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setRev((r) => r + 1);
      });
    };
    const offs = (['node:add', 'node:remove', 'node:update', 'node:visibility'] as const).map((ev) => store.events.on(ev, bump));
    return () => {
      for (const off of offs) off();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [layer]);

  const matches = useMemo(() => {
    void rev; // the store is mutable: `rev` is what says it changed
    return findNodes(layer.store, query);
  }, [layer, query, rev]);
  const drawn = useMemo(() => matches.filter((m) => m.drawn), [matches]);
  const at = drawn.length === 0 ? -1 : Math.min(current, drawn.length - 1);

  const go = (index: number): void => {
    const match = drawn[index];
    if (!match) return;
    setCurrent(index);
    setVisited(true);
    layer.focusNode(match.id, { zoom: focusZoom });
    canvas.behaviours.get<ClickSelectBehaviour>(selectBehaviourId)?.select(match.id, 'shape');
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose?.();
      return;
    }
    if (e.key !== 'Enter' || drawn.length === 0) return;
    e.preventDefault();
    if (!visited) go(at);
    else go((at + (e.shiftKey ? drawn.length - 1 : 1)) % drawn.length);
  };

  const listed = matches.slice(0, maxResults);
  const more = matches.length - listed.length;

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div className="relative flex items-center">
        <Search className="text-muted-foreground pointer-events-none absolute left-2 size-3.5" aria-hidden="true" />
        <Input
          aria-label="Find"
          autoFocus
          value={query}
          placeholder="Find a node"
          onChange={(e) => {
            setQuery(e.target.value);
            setCurrent(0);
            setVisited(false);
          }}
          onKeyDown={onKeyDown}
          className="h-8 pr-16 pl-7"
        />
        {query.trim() !== '' && (
          <span className="text-muted-foreground pointer-events-none absolute right-2 text-xs" role="status">
            {drawn.length === 0 ? 'none' : `${at + 1} of ${drawn.length}`}
          </span>
        )}
      </div>

      {query.trim() !== '' && matches.length === 0 && (
        <p className="text-muted-foreground px-1 text-sm">Nothing on this board matches “{query.trim()}”.</p>
      )}

      {listed.length > 0 && (
        <ul className="flex flex-col" aria-label="Matches">
          {listed.map((m) => (
            <li key={m.id}>
              <MatchRow match={m} current={m.drawn && drawn[at]?.id === m.id} onPick={() => go(drawn.findIndex((d) => d.id === m.id))} />
            </li>
          ))}
        </ul>
      )}
      {more > 0 && <p className="text-muted-foreground px-1 text-xs">and {more.toLocaleString()} more — type more to narrow</p>}

      <p className="text-muted-foreground px-1 text-xs">↵ centres on the next · ⇧↵ the previous · Esc closes</p>
    </div>
  );
}

/** One match: its name and what else matched, its type; a match not drawn is muted and not a button. */
function MatchRow({ match, current, onPick }: { match: FindMatch; current: boolean; onPick: () => void }): ReactNode {
  const detail = match.rank === 3 ? `${match.matchedField}: ${match.matchedValue}` : match.id !== match.name ? match.id : null;
  const body = (
    <>
      <span className="min-w-0 flex-1 truncate">
        {match.name}
        {detail && <span className="text-muted-foreground"> · {detail}</span>}
      </span>
      {match.drawn ? (
        <Badge variant="outline" size="xs" className="shrink-0 font-mono">
          {match.type}
        </Badge>
      ) : (
        <span className="text-muted-foreground shrink-0 text-xs">not on this board</span>
      )}
    </>
  );
  if (!match.drawn) {
    return <div className="text-muted-foreground flex h-8 items-center gap-2 px-2 text-sm">{body}</div>;
  }
  return (
    <button
      type="button"
      aria-current={current || undefined}
      onClick={onPick}
      className={cn('hover:bg-muted flex h-8 w-full items-center gap-2 rounded-md px-2 text-left text-sm', current && 'bg-primary/15 text-primary')}
    >
      {body}
    </button>
  );
}
