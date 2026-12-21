import { GraphCanvas, GraphData, CommandTarget } from '@invana/graph';
import { ColorPreset } from '@invana/forms';
import * as react from 'react';
import { ToolbarItemEntry, Canvas, ToolbarItemSpec } from '@invana/canvas';
import { MenuItem } from '@invana/ui';

/** Styling a host may set on one **node type**. */
interface NodeTypeStyling {
    /** CSS colour (`#rrggbb`) painted on every node of the type. */
    color?: string;
    /**
     * **Root-relative dot path** to the value that labels the node, instead of the
     * default label — `'id'`, `'type'`, `'data.name'`, `'data.meta.tier'`.
     *
     * The same addressing `ColorByBehaviour.nodeValueKey` uses, and for the same
     * reason: a string path survives serialisation, so it can be persisted on the
     * canvas record and handed back. It also disambiguates a node's root `type`
     * from a `type` **key inside `data`** — both occur (`defaultNodeTypeOf` reads
     * `data.type` as a fallback), and a bare property name could not tell them
     * apart.
     */
    labelKey?: string;
    /** Node size (radius/diameter, host's convention) in canvas units. */
    size?: number;
}
/** Styling a host may set on one **edge type**. */
interface EdgeTypeStyling {
    /** CSS colour (`#rrggbb`) painted on every edge of the type. */
    color?: string;
    /** Connector width in canvas units. */
    width?: number;
    /**
     * Draw every edge of the type dashed — a relationship of a different kind
     * than the rest, such as one that crosses between two models. The legend
     * draws it dashed too.
     */
    dashed?: boolean;
}
/**
 * The whole patch — per-type styling keyed by type name, for the node and edge
 * types on the canvas. Plain JSON by design: a host persists it as it stands and
 * hands it straight back as {@link StylingViewPanelProps.value}.
 */
interface TypeStylingPatch {
    nodeTypes?: Record<string, NodeTypeStyling>;
    edgeTypes?: Record<string, EdgeTypeStyling>;
}
interface StylingViewPanelProps {
    /**
     * The live canvas engine — the source of the type list. **Optional**: omit it
     * inside a `<GraphCanvas>` / `GraphCanvasApp` tree and the panel binds to the
     * nearest one via `GraphCanvasContext`. Pass it to target a specific instance
     * from outside that subtree.
     */
    canvas?: GraphCanvas | null;
    /** GraphLayer id whose types are styled. Default `'graph'`. */
    layerId?: string;
    /** The current styling — controlled. */
    value: TypeStylingPatch;
    /** Called with the **whole** next patch on every edit; the host persists it. */
    onChange: (next: TypeStylingPatch) => void;
    /**
     * Swatch presets offered in each colour popover. Default `COLOR_PRESETS` —
     * the same palette every `editors/` colour field offers, so a colour picked
     * here matches one picked in a style editor.
     */
    presetColors?: ColorPreset[];
    /** Smallest / largest node size offered. Defaults `4` / `64`. */
    sizeRange?: [number, number];
    /** Smallest / largest edge width offered. Defaults `0.5` / `12`. */
    widthRange?: [number, number];
    /**
     * Paint the patch onto the canvas as it's edited. Default `true`.
     *
     * The panel applies it as **template field resolvers** on the target
     * `GraphLayer`, so later-arriving nodes are styled on arrival (see
     * `useApplyTypeStyling`). Set `false` for a host that renders the patch its
     * own way, or to show the panel against a canvas it must not touch.
     *
     * Independent of {@link onChange} — that always fires, because the host still
     * owns *persisting* the patch.
     */
    apply?: boolean;
    /** Shown when the canvas holds no types yet. */
    emptyText?: string;
    /** Class on the panel's root. */
    className?: string;
}

/**
 * The **expand contract** — what a board asks of its host to grow the graph
 * around a node, page by page.
 *
 * The board owns everything on the canvas (the menus, the merge, the ledger of
 * what each expand added, Collapse, the status line, undo); the host only
 * answers two questions about its data through an {@link ExpandSource}:
 *
 * | Call | Answers | Used by |
 * |---|---|---|
 * | `options(canvasId, nodeId)` | which edge types lead away from the node, each way, and how many | *Expand along ▸* |
 * | `neighbours(req)` | one page of the node's neighbours, with the edges between | every expand, *More 25* |
 *
 * `via` is exactly an edge's `type` as it appears in the canvas's `GraphData`.
 */

/** Which way an expand walks from a node: its outgoing edges, its incoming ones, or both. */
type ExpandDirection = 'out' | 'in' | 'both';
/** One row of *Expand along*: an edge type (or stitch) and direction around a node, counted by the host. */
interface ExpandOption {
    /** The edge type walked — an edge's `type` as the canvas has it. */
    via: string;
    /** How the edge type reads to people in the menu and the status line; `via` when absent. */
    name?: string;
    /** Out of the node, or into it. */
    direction: 'out' | 'in';
    /** The type of the nodes at the far end. */
    to: string;
    /** How many neighbours lie that way. */
    count: number;
    /** A stitch — a link the model draws between types rather than a stored edge. */
    stitch?: boolean;
}
/** One page of neighbours, asked of {@link ExpandSource.neighbours}. */
interface ExpandRequest {
    /** The board canvas the node is on (`AppCanvasPanel`'s `canvasId`). */
    canvasId: string;
    /** The node expanded. */
    nodeId: string;
    direction: ExpandDirection;
    /** Only along this edge type; every type when absent. */
    via?: string;
    /** How many neighbours earlier pages already returned — `0` for the first page. */
    after: number;
    /** Page size: at most this many neighbours. */
    limit: number;
}
/** A page of neighbours: the node, its neighbours and the edges between, as GraphData; `next` is the `after` of the next page, null at the end. */
interface ExpandPage {
    data: GraphData;
    next: number | null;
}
/** The host's side of expanding — see the module doc. */
interface ExpandSource {
    options(canvasId: string, nodeId: string): Promise<ExpandOption[]>;
    neighbours(req: ExpandRequest): Promise<ExpandPage>;
    /** How an edge type (`via`) reads to people in the edge menu and the status line; `via` itself when absent. */
    name?(via: string): string;
}
/** Neighbours fetched per node per page. */
declare const EXPAND_PAGE_SIZE = 25;

/** The app's four right-click menus, by what is right-clicked. Each is an item list merged by key. */
interface AppMenus {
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
type AppMenuSlot = (target: CommandTarget, ctx: {
    opening: boolean;
}) => MenuItem[];
interface AppContextMenusProps {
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
/** Items → kit `MenuItem`s for the current mode and target, dividers tidied. `slots` provide `slot` rows. */
declare function appMenuRows(canvas: Canvas, items: readonly ToolbarItemSpec[], mode: string | null, target: CommandTarget, slots?: {
    rows: Readonly<Record<string, AppMenuSlot>>;
    opening: boolean;
}, typeName?: (type: string) => string, 
/** What `{label}` reads; the target's id when absent. */
named?: string): MenuItem[];
/** The app's right-click menus. Mount it inside the canvas root. Registers `element.edit` / `element.add`. */
declare function AppContextMenus({ menus, slots, version, typeName, layerId, selectBehaviourId }: AppContextMenusProps): react.JSX.Element;

export { type AppMenus as A, type ExpandSource as E, type NodeTypeStyling as N, type StylingViewPanelProps as S, type TypeStylingPatch as T, EXPAND_PAGE_SIZE as a, type ExpandDirection as b, type ExpandOption as c, type ExpandPage as d, type ExpandRequest as e, type AppMenuSlot as f, AppContextMenus as g, type AppContextMenusProps as h, type EdgeTypeStyling as i, appMenuRows as j };
