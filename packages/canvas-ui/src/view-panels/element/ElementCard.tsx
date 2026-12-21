// ElementCard — one drawn element in three sizes, from one reading of the element.
//
// | Size | Where | Shows |
// |---|---|---|
// | `hover` | beside the node, while the pointer rests on it | who it is: colour, name, type, a one-line summary |
// | `popover` | at the node, after a click | the card: key properties, what it connects to, *Expand* · *Centre* · *Pin* · *Hide* |
// | `panel` | the app's rail | the {@link ElementViewPanel}: every property, its relationships, *Edit* |
//
// The sizes are one component so what a person sees on hover, in the popover and in
// the rail is the same element read the same way. Each takes the element's `id`, not
// a click's context, so a host can draw any size for any element — a search result, a
// table row — with no behaviour registered.

import type { Canvas } from '@invana/canvas';
import type { GraphLayer } from '@invana/graph';
import { Badge, Button, Eyebrow, cn } from '@invana/ui';
import { ArrowRight, Crosshair, EyeOff, Maximize2, PanelRight, Pin, PinOff, X } from 'lucide-react';
import type { ReactNode } from 'react';

import { PropertyDetailView, type PropertyRenderer } from '../../components';
import { labelOfEdge, labelOfNode, nodeSwatchColor } from '../element-display';
import { ElementViewPanel, type ElementViewPanelProps } from './ElementViewPanel';
import { elementTitle, formatValue, relationshipsOf, usePinnedNode, useResolvedElement } from './elementData';

/** How much of the element a card shows. */
export type ElementCardSize = 'hover' | 'popover' | 'panel';

export interface ElementCardProps {
  /** The live canvas engine. */
  canvas: Canvas | null;
  /** The node or relationship to draw. */
  elementId: string;
  /** How much to show. */
  size: ElementCardSize;
  /** GraphLayer the element is read from. Default `'graph'`. */
  layerId?: string;
  /** Keys the host keeps out of sight — its own bookkeeping, like provenance. */
  hiddenKeys?: (key: string) => boolean;
  /** `popover`: extra property renderers, tried before the built-ins — a data type added with one object. */
  renderers?: PropertyRenderer[];
  /** `popover`: a renderer kind forced for a key, beating the heuristics — `'masked'` draws `••••` in place of the value. */
  hints?: Record<string, string>;
  /** `popover`: closes the card — draws a ✕ when given. */
  onClose?: () => void;
  /** `popover`: opens the same element in the rail's Element panel — draws *Open in panel* when given. */
  onOpenPanel?: () => void;
  /** `panel`: the rest of the panel's props — editing, schema, footer. */
  panel?: Omit<ElementViewPanelProps, 'canvas' | 'elementId' | 'layerId' | 'hiddenKeys'>;
  /** Extra classes on the card. */
  className?: string;
}

/** `graph.*` commands the popover's acts run, each given `{ target }`. */
const EXPAND = 'graph.expand';
const CENTRE = 'graph.focus';
const HIDE = 'graph.hide';
/** Toggles the node in the board's pinned set (`view.definition.pinned`); one undoable step. */
const PIN = 'graph.pin';

/** One element, at the size asked for. */
export function ElementCard({
  canvas,
  elementId,
  size,
  layerId = 'graph',
  hiddenKeys,
  renderers,
  hints,
  onClose,
  onOpenPanel,
  panel,
  className,
}: ElementCardProps): ReactNode {
  const { layer, store, resolved } = useResolvedElement(canvas, layerId, elementId);
  // Pin vs Unpin. Read here, before any return, and null-safe: the card may draw
  // before its canvas is ready, where the command-state hooks throw.
  const pinned = usePinnedNode(canvas, layerId, resolved?.kind === 'node' ? elementId : null);

  if (size === 'panel') {
    return <ElementViewPanel {...panel} canvas={canvas} layerId={layerId} elementId={elementId} {...(hiddenKeys ? { hiddenKeys } : {})} {...(className ? { className } : {})} />;
  }
  if (!resolved || !store) {
    return <p className={cn('text-muted-foreground p-3 text-sm', className)}>This element is not on the board.</p>;
  }

  const element = resolved.kind === 'node' ? resolved.node : resolved.edge;
  const properties = Object.entries(element.data ?? {}).filter(([k]) => !hiddenKeys?.(k));
  const relationships = resolved.kind === 'node' ? relationshipsOf(store, resolved.node.id) : [];
  const total = relationships.reduce((n, r) => n + r.names.length, 0);
  const type = resolved.kind === 'node' ? labelOfNode(resolved.node) : labelOfEdge(resolved.edge);

  const identity = (
    <div className="flex min-w-0 items-center gap-2">
      <ElementDot layer={layer} resolved={resolved} />
      <span className="min-w-0 truncate font-semibold">{elementTitle(resolved, store)}</span>
      <Badge variant="outline" size="xs" className="shrink-0 font-mono">
        {type}
      </Badge>
      {size === 'popover' && (onOpenPanel || onClose) && (
        <div className="ml-auto flex shrink-0 items-center">
          {onOpenPanel && (
            <Button variant="ghost" size="icon-sm" onClick={onOpenPanel} aria-label="Open in panel" title="Open in panel">
              <PanelRight />
            </Button>
          )}
          {onClose && (
            <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label="Close" title="Close">
              <X />
            </Button>
          )}
        </div>
      )}
    </div>
  );

  if (size === 'hover') {
    const lead = properties.map(([, v]) => formatValue(v)).find((v): v is string => !!v);
    const summary = [lead, resolved.kind === 'node' && total > 0 ? `${total} relationship${total === 1 ? '' : 's'}` : null]
      .filter(Boolean)
      .join(' · ');
    return (
      <div className={cn('flex min-w-0 flex-col gap-1 p-2.5 text-sm', className)}>
        {identity}
        {summary ? <span className="text-muted-foreground truncate text-xs">{summary}</span> : null}
      </div>
    );
  }

  const target = { kind: resolved.kind, id: element.id };
  const can = (command: string): boolean => !!canvas?.commands.has(command);
  const run = (command: string): void => void canvas?.commands.run(command, { target });
  return (
    <div className={cn('flex min-w-0 flex-col gap-2 p-3 text-sm', className)}>
      {identity}
      <PropertyDetailView
        title=""
        data={Object.fromEntries(properties)}
        {...(renderers ? { renderers } : {})}
        {...(hints ? { hints } : {})}
      />
      {relationships.length > 0 && (
        <div className="flex flex-col gap-0.5">
          <Eyebrow>Connects to</Eyebrow>
          {relationships.map((r) => (
            <div key={r.dir + r.type} className="flex min-h-6 items-center gap-2 text-xs">
              <ArrowRight className={cn('text-muted-foreground size-3 shrink-0', r.dir === 'in' && 'rotate-180')} />
              <span className="min-w-0 flex-1 truncate font-mono">{r.type}</span>
              <span className="text-muted-foreground">{r.names.length}</span>
            </div>
          ))}
        </div>
      )}
      <div className="flex flex-wrap gap-1.5">
        {resolved.kind === 'node' && can(EXPAND) && (
          <Button variant="outline" size="sm" onClick={() => run(EXPAND)} className="gap-1.5 [&_svg]:size-3.5">
            <Maximize2 /> Expand
          </Button>
        )}
        {can(CENTRE) && (
          <Button variant="outline" size="sm" onClick={() => run(CENTRE)} className="gap-1.5 [&_svg]:size-3.5">
            <Crosshair /> Centre
          </Button>
        )}
        {resolved.kind === 'node' && can(PIN) && (
          <Button
            variant="outline"
            size="sm"
            aria-pressed={pinned}
            onClick={() => void canvas?.commands.run(PIN, { layerId, target })}
            className="gap-1.5 [&_svg]:size-3.5"
          >
            {pinned ? <PinOff /> : <Pin />} {pinned ? 'Unpin' : 'Pin'}
          </Button>
        )}
        {can(HIDE) && (
          <Button variant="outline" size="sm" onClick={() => run(HIDE)} className="gap-1.5 [&_svg]:size-3.5">
            <EyeOff /> Hide
          </Button>
        )}
      </div>
    </div>
  );
}

/** The node's colour, hollow when it has none a swatch can show; an arrow for a relationship. */
function ElementDot({ layer, resolved }: { layer: GraphLayer | undefined; resolved: NonNullable<ReturnType<typeof useResolvedElement>['resolved']> }): ReactNode {
  if (resolved.kind === 'edge') return <ArrowRight className="text-muted-foreground/70 size-3 shrink-0" />;
  const color = layer ? nodeSwatchColor(layer.resolveNodeStyle(resolved.node)) : undefined;
  return (
    <span
      className="border-muted-foreground/40 block size-2.5 shrink-0 rounded-full border"
      style={color ? { backgroundColor: color } : undefined}
    />
  );
}

