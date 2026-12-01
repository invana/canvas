import { useCallback, useEffect, useRef, type CSSProperties } from 'react';
import type { Canvas } from '@invana/canvas';
import type { ClickSelectBehaviour, ContextMenuEvent, ContextMenuTargetType } from '@invana/graph';
import type { MenuItem } from '@invana/ui';

import { useCanvas } from '@invana/canvas-react';
import { ContextMenuBehaviour } from '@invana/canvas-react';
import { ContextMenuOverlay } from '../components/ContextMenuOverlay';
import type { MenuHeader } from '../components/MenuItemList';
import { useContextMenu } from '@invana/canvas-react';

/**
 * Context handed to a context-menu `items` builder for an empty-canvas
 * (background) right-click. Carries the pointer position, the live `Canvas`,
 * and a `close` callback for items that need to dismiss the menu explicitly
 * (auto-close already fires `close` after every leaf `onClick`).
 */
export interface GraphContextMenuContext {
  /** Pointer position in world (scene) coordinates — e.g. to place a new node. */
  readonly world: { readonly x: number; readonly y: number };
  /** Pointer position in canvas-relative screen px (where the overlay sits). */
  readonly screen: { readonly x: number; readonly y: number };
  /** The live engine instance, for reaching layers / behaviours / camera. */
  readonly canvas: Canvas;
  /** Dismiss the menu. Available for manual control; auto-close uses it too. */
  readonly close: () => void;
  /** `true` when an open menu is built again because its `version` changed — not a new opening. */
  readonly refreshing?: boolean;
}

/**
 * Context handed to a node/edge context-menu `items` builder. Extends
 * {@link GraphContextMenuContext} with the right-clicked element's `id` and its
 * arbitrary `data` payload (`node.data` / `edge.data`).
 */
export interface GraphTargetMenuContext extends GraphContextMenuContext {
  /** Id of the right-clicked node / edge. */
  readonly id: string;
  /** Arbitrary user payload from `node.data` / `edge.data` (`undefined` if none). */
  readonly data: unknown;
}

/** Options shared by all three `Graph*ContextMenu` components. */
export interface GraphContextMenuCommonProps {
  /** GraphLayer id whose nodes/edges this menu watches; default `'graph'`. */
  layerId?: string;
  /** Whether the menu is active; reactive. Default `true`. */
  enabled?: boolean;
  /** Stacking order of the overlay; default `1000`. */
  zIndex?: number;
  /** Extra inline style merged onto the overlay wrapper. */
  style?: CSSProperties;
  /**
   * Auto-close the menu after any leaf item's `onClick`. Default `true`.
   * Set `false` to manage dismissal yourself via `ctx.close`.
   */
  autoClose?: boolean;
  /**
   * Node / edge menus: the `ClickSelectBehaviour` id to **select the
   * right-clicked element** with as the menu opens, unless it's already part of
   * the selection — so selection commands in the menu (`clipboard.*`,
   * `graph.erase`, via `commandMenuItems`) act on what was right-clicked. Off by
   * default (the selection is left alone).
   */
  selectTarget?: string;
}

/**
 * Recursively wrap every leaf `onClick` so it also closes the menu. Items that
 * only open a submenu (no `onClick`) are left untouched; their `children` are
 * wrapped in turn. `close` is idempotent, so an `onClick` that already calls it
 * is harmless.
 */
function withAutoClose(items: MenuItem[], close: () => void): MenuItem[] {
  return items.map((item) => {
    const next: MenuItem = { ...item };
    if (item.children) next.children = withAutoClose(item.children, close);
    if (item.onClick) {
      const original = item.onClick;
      next.onClick = (): void => {
        original();
        close();
      };
    }
    return next;
  });
}

/** Props for the internal single-target root the public components delegate to. */
interface GraphContextMenuRootProps extends GraphContextMenuCommonProps {
  /** The one target type this menu responds to. */
  target: ContextMenuTargetType;
  /** Behaviour id — unique per target so the three menus coexist. */
  id: string;
  /** Transient state to mark the right-clicked node/edge while open (node/edge only). */
  state?: string | null;
  /** Build the menu tree — or the tree and its header — from the right-click event + shared context. */
  build: (event: ContextMenuEvent, base: GraphContextMenuContext) => MenuItem[] | { items: MenuItem[]; header?: MenuHeader };
  /**
   * A change while the menu is open builds it again in place, with
   * `base.refreshing` — for rows whose content arrives after the menu opened.
   */
  version?: unknown;
}

/**
 * Shared engine for the three target-scoped context menus. Owns one
 * single-target `ContextMenuBehaviour`, the open/close state (via
 * `useContextMenu`), and the overlay. The public components are thin wrappers
 * that fix `target` / `id` and adapt the event into their typed `items` builder.
 *
 * Not exported from the package — use `GraphNodeContextMenu`,
 * `GraphEdgeContextMenu`, or `GraphBackgroundContextMenu`.
 */
export function GraphContextMenuRoot({
  target,
  id,
  layerId = 'graph',
  enabled = true,
  zIndex,
  style,
  autoClose = true,
  state = null,
  selectTarget,
  build,
  version,
}: GraphContextMenuRootProps) {
  const canvas = useCanvas();
  const { menu, open, close } = useContextMenu<{ items: MenuItem[]; header?: MenuHeader }>();
  // The opening's event, for building the open menu again.
  const opened = useRef<{ event: ContextMenuEvent; base: GraphContextMenuContext } | null>(null);

  // Builds and opens; read through a ref so a rebuild sees the latest builder.
  const showRef = useRef<(event: ContextMenuEvent, base: GraphContextMenuContext) => void>(() => {});
  showRef.current = (event, base) => {
    const built = build(event, base);
    const { items, header } = Array.isArray(built) ? { items: built, header: undefined } : built;
    if (items.length === 0) {
      // Nothing to open: a later version must not open it.
      if (!base.refreshing) opened.current = null;
      return;
    }
    open(event.screen.x, event.screen.y, {
      items: autoClose ? withAutoClose(items, close) : items,
      ...(header ? { header } : {}),
    });
  };
  const show = useCallback((event: ContextMenuEvent, base: GraphContextMenuContext) => showRef.current(event, base), []);

  const onContextMenu = useCallback(
    (event: ContextMenuEvent): void => {
      const base: GraphContextMenuContext = {
        world: event.world,
        screen: event.screen,
        canvas,
        close,
      };
      // Select the right-clicked element first, so the builder — and the
      // selection commands its items run — see it selected.
      if (selectTarget && target !== 'canvas' && typeof event.id === 'string') {
        const select = canvas.behaviours.get<ClickSelectBehaviour>(selectTarget);
        if (select && !select.isSelected(event.id)) select.select(event.id, target === 'edge' ? 'connector' : 'shape');
      }
      opened.current = { event, base };
      show(event, base);
    },
    [canvas, close, selectTarget, target, show],
  );

  const isOpen = menu !== null;
  useEffect(() => {
    if (!isOpen) opened.current = null;
  }, [isOpen]);
  useEffect(() => {
    const last = opened.current;
    if (version === undefined || !last) return;
    show(last.event, { ...last.base, refreshing: true });
  }, [version, show]);

  return (
    <>
      <ContextMenuBehaviour
        id={id}
        targetLayerId={layerId}
        enabled={enabled}
        targets={[target]}
        state={state}
        onContextMenu={onContextMenu}
      />
      {menu && (
        <ContextMenuOverlay
          x={menu.x}
          y={menu.y}
          items={menu.items.items}
          {...(menu.items.header ? { header: menu.items.header } : {})}
          zIndex={zIndex}
          style={style}
        />
      )}
    </>
  );
}
