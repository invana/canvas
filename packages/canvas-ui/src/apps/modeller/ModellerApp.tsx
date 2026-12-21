/**
 * `<ModellerApp>` — a schema (ER) drawn as frames of types: each frame a
 * group holding its types through `parentId`, edges between them, laid out by
 * ELK, redrawn live at three levels of Detail.
 *
 * ```tsx
 * <ModellerApp data={schema} />                                     // the presets, floating
 * <ModellerApp data={schema} summary={{ title: 'Global model', facts: '3 models · 9 node · 5 edge types' }} />
 * <ModellerApp data={schema} overrides={{ layout: 'framed' }} />      // header + footer instead
 * <ModellerApp data={schema} selected={sel} onSelect={setSel}
 *   connect={{ onConnect: (a, b) => veto(a, b), label: 'Link two types' }}
 *   card={sel ? { title: 'airport', body: <TypeFacts />, label: 'airport, selected', onClose: () => setSel(null) } : null}
 *   addType={{ label: 'Node type', onPlace: (at, frameId) => stage(at, frameId) }}
 *   lens={{ component: LensPanel }} changes={{ component: StagedPanel, staged: 3 }} />
 * ```
 *
 * **Floating** (the default, {@link MODELLER_FLOATING}) — the board chrome:
 *
 * | Where | What | From |
 * |---|---|---|
 * | top left | the tool pill: Select ▾ · Hand · node type (with `addType`) · connect (with `connect`) · undo · redo · redraw · Present | `MODELLER_FLOATING` regions |
 * | top left, under the pill | the hint strip: the tool in hand and how to use it, or a refusal | `tool-hint` widget · `connect.hint` · `addType.hint` |
 * | top left, beside it | the summary chip: `summary.title` · `summary.facts` · `summary.items` · Detail ▾ | `summary` (host-passed strings) |
 * | top right | the panel rail: Type (info) · Find (list) · the host's Lens (globe) · the host's Changes (± with the staged badge) · Export | `MODELLER_PANELS` · `lens` · `changes` |
 * | left of the rail | the host's card (`sm` 320 px, `md` 384 px), top-aligned with the rail, down to the board's foot at most; else the open rail panel | `card` · `FloatingPanel` |
 * | bottom left | the minimap over `78% ▾` · fit · lock | `MiniMapLayer` · `APP_DOCK` |
 * | centre, while `data` holds no type | the host's empty-board card | `empty` |
 * | right-click | the board menu: Node type here · Layout… · Detail ▸ · Edges ▸ · Fit · Collapse / Expand every model · Undo · Redo · Present · Minimap · Background grid · Highlight neighbours · Lock · Export… | {@link MODELLER_MENUS} |
 * | hover | a type's properties; an edge's type and title — never the card being named | `renderSchemaNode` · `renderSchemaEdge` |
 *
 * **Modes** ({@link MODELLER_MODES}): *Model* draws all of the above; *Present*
 * (the pill's last icon, the menu row, ⌘\) clears the board of everything but
 * the model and a *Leave Present* button — the card hides too and comes back
 * with Model; Esc returns.
 *
 * **Tools** are `tool.active` — the pill, the keys and ⌘K write one value, and
 * the behaviours follow it: *Select* drags types and selects (Select ▾ picks
 * click, lasso or box), *Hand* only pans (hold Space to borrow it), *Node type*
 * places a type (N), *Connect* draws from one type to another (C, or hold
 * Shift). Esc puts the tool down.
 *
 * **Framed** (`overrides={{ layout: 'framed' }}`, {@link MODELLER_APP}):
 *
 * | Where | What | From |
 * |---|---|---|
 * | header, centre | zoom · fit · lock, and the connect tool when `connect` is set | `GraphControlsToolbar` |
 * | header, right | the Detail switcher, then the dock toggles | `detail` · `SCHEMA_DETAIL` |
 * | right | the settings dock | `useSidePanels` |
 * | over the canvas, top right | the host's card | `card` |
 * | footer | the graph status, the message line | `GraphStatusBar` · `CanvasMessageBar` |
 *
 * **Lens** (`variant="lens"`, `MODELLER_LENS`): what a World sees, and
 * nothing else — the body is `ModellerLens`.
 *
 * | Part | Lens |
 * |---|---|
 * | chrome | none: no pill, chip, rail, menus, minimap or zoom dock |
 * | a type | a circle in its model's `data.hue`, named by the host's `data.label` (`airport · 1,204`), sized by its edges; drawn as `MODELLER_LENS_NODE` whatever its `type` |
 * | a hidden type | `data.hidden: true`, no hue: a muted ring, dashed |
 * | an edge | `data.label`; `MODELLER_LENS_HIDDEN_EDGE` dashed and faint; a type to itself a loop above it |
 * | a person | pans and zooms; a click selects nothing; `renderNode` adds a hover preview |
 *
 * Only `data`, `renderNode`, `theme`, `preference`, `height`, `fitInsets` and
 * `onReady` apply to a lens.
 *
 * **Opening view.** The models pack in a block (`packGroups` on the ELK
 * layout), each laying its types out inside its frame. Each layout run fits
 * the board, but never below `fitMinZoom` (default `0.7`): a board too wide
 * to read opens at the floor with its top-left in view, the rest a pan or the
 * minimap away.
 *
 * **Data.** A type's `data` is a `SchemaTypeData` (label, description, icon,
 * frame, hue, properties); a frame is a `SCHEMA_FRAME_TYPE` node with
 * `data.name`, `data.hue` and an optional `data.version` (drawn muted in its
 * tab). Hues are slots of the theme's categorical ramp, so nothing is
 * re-coloured by the host on a theme change. A card's footer
 * (`10 properties · key code`) reads `propertyCount` and `identity`; the board
 * derives both from `properties` when the host leaves them out. An edge's
 * label is its `data.label`, else its `type`.
 *
 * **Connect.** With `connect`, a drag from one type onto another names both
 * ends to `onConnect`; the board never adds the edge itself — a host that
 * accepts it adds it to `data`. A refusal is said on the hint strip (floating)
 * or in the message line (framed). A host that asks for more (a name, a stitch's join) sets `card` to its form.
 * While dragging, the source and the type under the cursor are outlined in the
 * theme's accent; the host's `describe` is a tooltip by the cursor, its
 * `draftLabel` a pill on the line, and the types its `canDrop` refuses dim (none
 * by default). `connect.pending` keeps the line and pill after the drop while
 * the host's form is open.
 *
 * **Staged types.** A host-passed `data.change` (`added` · `changed`) draws a
 * chip and a border on the card and schema levels — green dashed for added,
 * amber for changed — distinct from the selection's accent outline. The board
 * derives nothing: the host says what its draft stages.
 *
 * **Card.** `card` is the host's one floating card — the selection's
 * inspector, or the form a connect drag opened — by parts (title, icon, aside,
 * body, footer), drawn with the kit's `FloatingPanel`. It *is* the rail's
 * Type panel: while it is set the info icon is lit and the built-in element
 * panel is not drawn; its ✕, Esc, the lit icon or another rail panel call
 * `onClose`. With no card, the info icon opens the built-in panel as before.
 *
 * **Node type.** With `addType`, a click on the canvas with the node tool (or
 * *Node type here* on the board menu) hands the point and the frame under it
 * to `onPlace`; the board never adds the type — the host stages it and adds it
 * to `data`. The frame is a `SCHEMA_FRAME_TYPE` group or, for a model with no
 * types, a `SCHEMA_FRAME_EMPTY_TYPE` node; `frameId` is that node's id either
 * way, so the first type of an empty model is placed like any other. A refusal is said as a connect's is. A host that adds a pending
 * node and returns `{ id }` gets it **named on the board**: a name field over
 * the node's title (`InlineNameField`), the hint strip saying
 * `Name it, Enter to keep · Esc to drop`; Enter (or a blur with a name) hands
 * the name to `onName`, Esc (or a blur with none) calls `onDrop`. With
 * `iconPicker` the host's picker sits over the card's icon, left of the name:
 * a pick calls `onIcon` (the host draws it on the pending node) and reaches
 * `onName` as its third argument; a blur into the picker leaves the field open.
 *
 * **Hint strip** (floating). Under the pill, the `tool-hint` widget: while the
 * node or connect tool is in hand, its name and the host's `hint` —
 * `Connect · Drag from one type onto another · Esc to stop`; for a few seconds
 * after a refusal, the refusal in the error tone (a polite live region). Select
 * and Hand draw none; Present hides it.
 */

import type { CanvasConfig, FitInsets, ToolbarItemEntry } from '@invana/canvas';
import { mergeItems } from '@invana/canvas';
import {
  AppModes,
  AppToolKeys,
  BackgroundLayer,
  BrushSelectBehaviour,
  CanvasThemeSync,
  ClickInspectBehaviour,
  ClickSelectBehaviour,
  CollapseExpandBehaviour,
  ParallelEdgeBehaviour,
  CreateNodeBehaviour,
  DragNodeBehaviour,
  DragPanBehaviour,
  DrawEdgeBehaviour,
  GraphLayer,
  HoverActivateBehaviour,
  HoverElementPreviewBehaviour,
  LassoSelectBehaviour,
  MiniMapLayer,
  NodeLabelLODBehaviour,
  type RenderPreference,
  TextResolutionLODBehaviour,
  ThemeBehaviour,
  Toolbar,
  useAppMode,
  useElementScreenRect,
  useGraphCanvas,
  WheelZoomBehaviour,
} from '@invana/canvas-react';
import { ElkLayout } from '@invana/canvas-react/elk';
import {
  type ClickSelectBehaviour as ClickSelect,
  type DrawEdgeBehaviour as DrawEdge,
  type GraphCanvas,
  type GraphData,
  type GraphEdge,
  type GraphLayer as GraphLayerEngine,
  type GraphNode,
  type HoverElementPreviewBehaviour as HoverPreview,
  type SchemaCardOptions,
  type SchemaTypeData,
  schemaCardStructure,
} from '@invana/graph';
import { Link2, Settings } from 'lucide-react';
import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import type { GraphCanvasAppProps } from '../../shell/GraphCanvasApp';
import { GraphCanvasApp } from '../../shell';
import { mergeAppSpec, type AppSpec, type PanelEntry } from '../../shell/appSpec';
import type { PanelComponent } from '../../registry/AppRegistry';
import { AppLayoutPopover } from '../../shell/AppLayoutPopover';
import { APP_PANEL_COMMAND } from '../../toolbar/commands';
import { EscapeToSelect, HandCursor, NOT_HAND, SPACE_HAND } from '../tools';
import { catalogItems } from '../../toolbar/catalog';
import { APP_DOCK, APP_EDGE } from '../dock';
import { CanvasSettingsEditorPanel } from '../../editor-panels/canvas-settings';
import { type UseSidePanelsOptions, useSidePanels } from '../../hooks';
import { CanvasMessageBar, GraphStatusBar, InlineNameField, ToolbarControls } from '../../components';
import { GraphControlsToolbar } from '../../toolbars';
import { type DetailStructureBuilder, type DetailTemplates, useDetailTemplates } from './detailTemplates';
import { ModellerLens } from './ModellerLens';
import {
  MODELLER_ADD_TYPE_COMMAND,
  MODELLER_APP,
  MODELLER_CONFIG,
  MODELLER_CONNECT_END_STATE,
  MODELLER_CONNECT_TOOL_ITEM,
  MODELLER_DETAIL_COMMAND,
  MODELLER_FLOATING,
  MODELLER_LAYOUT_PRESETS,
  MODELLER_MODES,
  MODELLER_NODE_TOOL_ITEM,
  MODELLER_STAGED_COMMAND,
  MODELLER_WORK_MODES,
  SCHEMA_DETAIL,
  SCHEMA_FRAME_EMPTY_TYPE,
  SCHEMA_FRAME_TYPE,
  SCHEMA_LAYER,
  SCHEMA_WILDCARD,
} from './presets';
import { renderSchemaEdge, renderSchemaNode } from './schemaPreview';
import { type ModellerCard, ModellerCardPanel } from './ModellerCard';

const LAYOUT = 'elk';
/** The rail panel the host's card stands in for: Type (info). */
const CARD_PANEL = 'element';
/** The id the minimap registers under (the canvas menu's Minimap row toggles it by this id). */
const MINIMAP = 'minimap';
/** The opening zoom floor: cards stay readable; a wider board is cropped, top-left first. */
const FIT_MIN_ZOOM = 0.7;
/** The opening zoom ceiling: a small board opens at the cards' drawn size, not blown up. */
const FIT_MAX_ZOOM = 1;
/** The command whose value is the refusal the hint strip says now (floating); a `#` keeps it off the command palette. */
const REFUSAL = 'modeller#refusal';
/** How long a refusal stays on the hint strip, ms. */
const REFUSAL_MS = 4000;
/** The hint strip's distance below the tool pill's top: the pill's height and the 8 px the regions keep apart. */
const HINT_TOP = APP_EDGE + 34 + 8;
/**
 * What the floating chrome covers, so a fit never lands a card under it: the
 * pill row on top, the rail on the right, the minimap dock at the bottom.
 */
const CHROME_INSETS: Required<FitInsets> = {
  top: APP_EDGE + 34,
  right: APP_EDGE + 34,
  bottom: APP_EDGE + APP_DOCK.minimapHeight + APP_DOCK.barHeight,
  left: 0,
};
/** The hint strip's default sentences, by tool. */
const CONNECT_HINT = 'Drag from one type onto another';
const ADD_TYPE_HINT = 'Click to place a type';
/** The hover highlight's modes: every tool but Connect. */
const NOT_CONNECT = ['!connect'];
/** The hover preview's behaviour id — hidden while a placed card is named. */
const PREVIEW = 'element-preview';
/** The Schema level's rows per card before `+ n more properties`. */
const SCHEMA_MAX_ROWS = 5;
/** The draft line: dashed, in the theme's accent, as its pill and tooltip border. */
const CONNECT_DRAFT_STYLE = { colorRole: 'accent', color: 0x52e086, width: 2, dash: [6, 4] as [number, number] };
/** The node tool's hint while a placed type is being named. */
const NAME_HINT = 'Name it, Enter to keep · Esc to drop';

/**
 * The summary chip beside the tool pill — what the board shows, in the host's
 * words, then the Detail switch: `Global model · 3 models · 9 node · 5 edge types · Detail: Cards ▾`.
 * The board counts nothing itself: every number is the host's string.
 */
export interface ModellerSummary {
  /** Bold, first: what the board is — `Global model`, `AirRoutes · Board`. */
  title: string;
  /** Muted, after the title: the host's counts or version — `3 models · 9 node · 5 edge types`, `v1 → v2 draft`. */
  facts?: string;
  /**
   * Items added to the chip, merged by `key` over its own (`title` · `facts` ·
   * `detail`) — a host's `Compare ▾` choice bound to its own command, placed
   * with `before: 'detail'`. `{ key: 'detail', hidden: true }` removes the Detail switch.
   */
  items?: ToolbarItemEntry[];
}

/** What a click selected — one node or one edge, by id. */
export type ModellerSelection = { kind: 'node' | 'edge'; id: string } | null;

/** The connect gesture: a drag from one type onto another, with the host's veto. */
export interface ModellerConnect {
  /** A drag landed on `targetId` from `sourceId`. Return the refusal to show, or `null` to accept. */
  onConnect: (sourceId: string, targetId: string) => string | null;
  /** The connect tool's tooltip. */
  label: string;
  /**
   * Floating: how to connect, said on the hint strip while the tool is in hand
   * — `Connect · {hint} · Esc to stop`. Default `Drag from one type onto another`.
   */
  hint?: string;
  /**
   * Floating and framed: the tooltip by the cursor while a drag is over a type
   * it may land on — what releasing does (`Release to stitch Hashtag (Twitter)
   * to airport (AirRoutes).`), optionally under a bold title (`airport ·
   * AirRoutes`). `null` or left out: no tooltip. The wording is the host's.
   */
  describe?: (sourceId: string, targetId: string) => string | { title?: string; text: string } | null;
  /**
   * The pill on the drag line while it is over a type it may land on — what
   * the drop makes (`≡ tag = code`, `POSTED →`). Also the pill of a
   * {@link pending} line that names none. `null` or left out: no pill.
   */
  draftLabel?: (sourceId: string, targetId: string) => string | null;
  /**
   * Whether a drag from `sourceId` may land on `targetId`. The types it
   * refuses dim for the whole drag and take no drop. Left out, nothing dims
   * and every type takes a drop (the host's `onConnect` still has the last
   * word). A frame never takes a drop.
   */
  canDrop?: (sourceId: string, targetId: string) => boolean;
  /**
   * A drop the host's card (a form) is still about: while set, a dashed line
   * stays between the two types, its pill reading `label` (left out,
   * `draftLabel`'s; `null`, none), both ends outlined. Clear it when the form
   * closes or saves.
   */
  pending?: ModellerPendingConnect | null;
}

/** A connect drop kept on the board while the host's form is open (`connect.pending`). */
export interface ModellerPendingConnect {
  sourceId: string;
  targetId: string;
  /** The line's pill; left out, `connect.draftLabel(sourceId, targetId)`; `null`, none. */
  label?: string | null;
}

/**
 * The node tool: a click on the canvas with it (or *Node type here* on the
 * board menu) places a type. The board never adds it — the host stages the
 * type and adds it to `data`, as it does a connection.
 */
export interface ModellerAddType {
  /** The node tool's tooltip. Default `Node type (N)`. */
  label?: string;
  /**
   * Floating: how to place a type, said on the hint strip while the node tool
   * is in hand — `Node type · {hint} · Esc to stop`. Default `Click to place a type`.
   */
  hint?: string;
  /**
   * A type is to go at `world`, inside frame `frameId` (the model whose frame
   * holds the point), or `null` on the canvas outside every frame. Return:
   *
   * | Return | Means |
   * |---|---|
   * | a string | the refusal — said on the hint strip (floating) or the message line (framed) |
   * | `{ id }` | accepted: the host added the pending node `id` to `data`; the board opens a name field over it (needs `onName`) |
   * | `null` | accepted, nothing to name here (the host names it its own way, a dialog) |
   */
  onPlace: (world: { x: number; y: number }, frameId: string | null) => string | ModellerPlaced | null;
  /**
   * The pending node `id` was named `name` (Enter, or the field left with a
   * name in it). Stage the type and return `null` — the field closes — or the
   * refusal: it is said on the hint strip and the field stays open to fix the
   * name. A promise holds the field until it settles. `icon` is the one picked
   * from `icons` while naming, if any. Left out, `{ id }` from `onPlace` opens
   * no field.
   */
  onName?: (id: string, name: string, icon?: string) => string | null | Promise<string | null>;
  /**
   * Offer an icon while a type is named: the host's picker (a kit `IconInput`
   * over `TYPE_ICONS`, say), drawn over the pending card's icon, left of the
   * name. The board keeps the name field open while focus is in it, and the
   * pick reaches `onName` as `icon`. Left out, the field has no picker.
   */
  iconPicker?: (picker: ModellerIconPicker) => ReactNode;
  /**
   * The pending node `id`'s icon was picked (a name of `icons`) or cleared
   * (`null`): draw it on the pending node (the board never edits `data`).
   */
  onIcon?: (id: string, icon: string | null) => void;
  /** The pending node `id` was dropped (Esc, or the field left empty): take it out of `data`. */
  onDrop?: (id: string) => void;
}

/** What the board hands `addType.iconPicker`: the icon picked so far and how to change it. */
export interface ModellerIconPicker {
  /** The icon picked so far, a name; unset while none is. */
  value?: string;
  /** Pick an icon, or clear it with `null`. */
  onChange: (icon: string | null) => void;
  /** The picker opened or closed; closing it gives the name field its focus back. */
  onOpenChange: (open: boolean) => void;
}

/** What `onPlace` returns when it added a pending node for the board to name. */
export interface ModellerPlaced {
  /** The pending node's id in `data`. */
  id: string;
}

/**
 * A host panel on the rail — its body, registered under the slot's own name,
 * and its rail tooltip.
 */
export interface ModellerRailSlot {
  /** The panel body; it gets the live canvas, `options` `{}` and `close`. */
  component: PanelComponent;
  /** The panel's title and its rail tooltip. */
  title?: string;
  /** The panel's width, px. Default `300`. */
  width?: number;
}

/** The host's Changes panel, with the staged count its rail icon carries. */
export interface ModellerChangesSlot extends ModellerRailSlot {
  /** What is staged, counted by the host: drawn as the badge; `0` or absent draws none. */
  staged?: number;
}

/** What a `<ModellerApp>` draws: the board (tools and chrome) or a lens (what a World sees, nothing else). */
export type ModellerVariant = 'board' | 'lens';

export interface ModellerAppProps {
  data: GraphData;
  /**
   * `board` (default): the Modeller with its tools and chrome. `lens`: what a
   * World sees — each type a circle in its model's hue, sized by its edges and
   * named by the host's `data.label`, a `data.hidden` type a dashed ring;
   * no tools, chrome, frames, selection or minimap; pan, wheel and a hover
   * preview (with `renderNode`) stay. Only `data`, `renderNode`, `theme`,
   * `preference`, `height`, `fitInsets` and `onReady` apply. See
   * `MODELLER_LENS`.
   */
  variant?: ModellerVariant;
  /** The config the board mounts on. Default {@link MODELLER_CONFIG}. */
  config?: CanvasConfig;
  /** The Detail levels. Default {@link SCHEMA_DETAIL}. */
  detail?: DetailTemplates;
  /** Opens on this level instead of `detail.initial`. */
  initialDetail?: string;
  /** The `schema:*` structure's options — the subtitle under a type's name. Default `{data.frame}` when a type has one. */
  schemaCard?: (data: SchemaTypeData) => SchemaCardOptions;
  /**
   * The app's JSON — layout, regions, panels. Default {@link MODELLER_FLOATING}
   * (the board chrome), or {@link MODELLER_APP} when `overrides.layout` is
   * `'framed'`. Keep the reference stable.
   */
  app?: AppSpec;
  /**
   * A host's changes to the app's JSON, merged by name — regions, panels by
   * `id`, items by `key`. `{ layout: 'framed' }` is the one prop that takes
   * the app from controls over the canvas back to a header and footer.
   */
  overrides?: AppSpec;
  /**
   * Panel bodies the app's panels may name (`PanelSpec.component`), by name — a
   * host's own, such as a Lens listing what each World sees of the model, added
   * to the rail with `overrides.panels`.
   */
  panels?: GraphCanvasAppProps['panels'];
  /** Framed only: the header's title. Left out, the header carries no title. */
  title?: string;
  /** Floating only: the summary chip's title and facts. Left out, the chip holds the Detail switch alone. */
  summary?: ModellerSummary;
  /**
   * The opening fit's zoom floor — a board too wide to read at this zoom opens
   * at it, its top-left in view. Default `0.7`; `0` fits everything however small.
   */
  fitMinZoom?: number;
  /**
   * The opening fit's zoom ceiling — a board smaller than the canvas opens at
   * this zoom, centred, instead of filling it. Default `1`, the cards' drawn size.
   */
  fitMaxZoom?: number;
  /**
   * Screen px a host's own chrome covers over the board (a bottom bar), held
   * clear by every fit on top of the Modeller's own floating chrome.
   */
  fitInsets?: FitInsets;
  /** Said once in the message line when the board is ready. */
  message?: string;
  selected?: ModellerSelection;
  onSelect?: (selection: ModellerSelection) => void;
  /** Left out, the board has no connect tool. */
  connect?: ModellerConnect;
  /**
   * The host's floating card, left of the rail — the selection's inspector or
   * a connect drag's form, by parts (see {@link ModellerCard}). It is the rail's
   * Type panel while set. `null` or left out: no card.
   */
  card?: ModellerCard | null;
  /** Left out, the board has no node tool and no *Node type here*. */
  addType?: ModellerAddType;
  /**
   * The host's card for a board with no type yet — `data` holds nothing, or
   * only frames (empty models). Drawn centred over the dotted canvas; the
   * chrome (pill, rail, minimap) stays. Gone as soon as `data` holds a type.
   * Left out, an empty board is just the empty canvas.
   */
  empty?: ReactNode;
  /** Floating: the host's Lens on the rail (globe), after Find. Left out, no Lens icon. */
  lens?: ModellerRailSlot;
  /** Floating: the host's Changes on the rail (±, the staged badge), after the Lens. Left out, no Changes icon. */
  changes?: ModellerChangesSlot;
  /**
   * Commands registered on the canvas while the board is mounted — a host's
   * Export or Compare that a menu row or a `summary.items` choice runs. Keep
   * the reference stable.
   */
  commands?: GraphCanvasAppProps['commands'];
  renderNode?: (node: GraphNode) => ReactNode;
  renderEdge?: (edge: GraphEdge) => ReactNode;
  /** `true` themes from the library, `'tokens'` from the host page's CSS tokens, `false` leaves it to the host. Default `true`. */
  theme?: boolean | 'tokens';
  /** The render backend; a change remounts. */
  preference?: RenderPreference;
  /** The dock's size. */
  dockSection?: UseSidePanelsOptions['section'];
  headerClassName?: string;
  /** For a host that gives no height of its own; default fills the parent. */
  height?: number;
  onReady?: (canvas: GraphCanvas | null) => void;
  /** Rendered inside the canvas, after the board's own pieces. */
  children?: ReactNode;
}

const defaultSchemaCard = (d: SchemaTypeData): SchemaCardOptions => (d.frame ? { subtitle: '{data.frame}' } : {});

const sameSelection = (a: ModellerSelection, b: ModellerSelection) => a?.kind === b?.kind && a?.id === b?.id;

/**
 * A type's card footer reads `propertyCount` and `identity`; the data contract
 * (`SchemaTypeData`) carries only `properties`, the key one marked `identity`.
 * Fill both in from it when the host has not set them — a new object only for
 * the nodes that change, the same `data` when none does.
 */
export function withCardFacts(data: GraphData): GraphData {
  let changed = false;
  const nodes = data.nodes.map((n) => {
    const d = n.data as (Record<string, unknown> & { properties?: unknown }) | undefined;
    if (!d || !Array.isArray(d.properties)) return n;
    const props = d.properties as { name?: unknown; identity?: unknown }[];
    const key = props.find((p) => p?.identity === true)?.name;
    const count = d.propertyCount === undefined;
    const identity = d.identity === undefined && typeof key === 'string';
    if (!count && !identity) return n;
    changed = true;
    return { ...n, data: { ...d, ...(count ? { propertyCount: props.length } : {}), ...(identity ? { identity: key } : {}) } };
  });
  return changed ? ({ ...data, nodes } as GraphData) : data;
}

/** One identity per equal value — a host that rebuilds equal data each render re-seeds nothing. */
function useStableValue<T>(value: T): T {
  const signature = JSON.stringify(value);
  const ref = useRef({ signature, value });
  if (ref.current.signature !== signature) ref.current = { signature, value };
  return ref.current.value;
}

/** The rail id and registry name of the host's Lens / Changes panels. */
const LENS = 'modeller.lens';
const CHANGES = 'modeller.changes';

/** The tool in hand (`tool.active`), live — `null` before the canvas is up. */
function useActiveTool(canvas: GraphCanvas | null): string | null {
  const subscribe = useCallback((on: () => void) => canvas?.store.view.subscribe(on) ?? (() => {}), [canvas]);
  return useSyncExternalStore(subscribe, () => (canvas ? String(canvas.commands.value('tool.active') ?? 'select') : null));
}

/** Frames drawn as a node, not a group: the node tool places a type on them as in a frame. */
const FRAME_NODE_TYPES: readonly string[] = [SCHEMA_FRAME_EMPTY_TYPE];
/** Every frame type — a board holding only these has no type yet (`empty`). */
const FRAME_TYPES: ReadonlySet<string> = new Set([SCHEMA_FRAME_TYPE, SCHEMA_FRAME_EMPTY_TYPE]);

/**
 * The host's empty-board card, centred over the canvas: under the pill, the
 * hint strip and the rail, and only the card itself takes the pointer — the
 * canvas around it still pans and takes the board menu.
 */
function ModellerEmpty({ children }: { children: ReactNode }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-[3] flex items-center justify-center p-16">
      <div className="pointer-events-auto max-h-full max-w-full overflow-auto">{children}</div>
    </div>
  );
}

/**
 * The frame under `world` — the smallest that holds it — or `null`. A frame
 * is a `SCHEMA_FRAME_TYPE` group or an empty model's `SCHEMA_FRAME_EMPTY_TYPE`
 * node; either way its id is the host's own frame id.
 */
function frameAt(canvas: GraphCanvas, world: { x: number; y: number }): string | null {
  const layer = canvas.layers.get<GraphLayerEngine>(SCHEMA_LAYER);
  const renderer = layer?.getRenderer();
  if (!layer || !renderer) return null;
  let best: { id: string; area: number } | null = null;
  for (const n of layer.store.nodes()) {
    if (n.type !== SCHEMA_FRAME_TYPE && n.type !== SCHEMA_FRAME_EMPTY_TYPE) continue;
    const b = renderer.getShapeWorldBounds(n.id);
    if (!b || world.x < b.x || world.y < b.y || world.x > b.x + b.width || world.y > b.y + b.height) continue;
    const area = b.width * b.height;
    if (!best || area < best.area) best = { id: n.id, area };
  }
  return best?.id ?? null;
}

/** The Modeller: the board, or with `variant="lens"` a World's lens ({@link ModellerLens}). */
export function ModellerApp(props: ModellerAppProps) {
  return props.variant === 'lens' ? (
    <ModellerLens
      data={props.data}
      {...(props.renderNode ? { renderNode: props.renderNode } : {})}
      {...(props.theme !== undefined ? { theme: props.theme } : {})}
      {...(props.preference !== undefined ? { preference: props.preference } : {})}
      {...(props.height !== undefined ? { height: props.height } : {})}
      {...(props.fitInsets ? { fitInsets: props.fitInsets } : {})}
      {...(props.onReady ? { onReady: props.onReady } : {})}
    />
  ) : (
    <ModellerBoard {...props} />
  );
}

function ModellerBoard({
  data: dataProp,
  app,
  overrides,
  panels,
  config = MODELLER_CONFIG,
  detail = SCHEMA_DETAIL as unknown as DetailTemplates,
  initialDetail,
  schemaCard = defaultSchemaCard,
  title,
  summary,
  fitMinZoom = FIT_MIN_ZOOM,
  fitMaxZoom = FIT_MAX_ZOOM,
  fitInsets: hostInsets,
  message,
  selected = null,
  onSelect,
  connect,
  card = null,
  addType,
  empty,
  lens,
  changes,
  commands,
  renderNode = renderSchemaNode,
  renderEdge = renderSchemaEdge,
  theme = true,
  preference,
  dockSection,
  headerClassName,
  height,
  onReady: onReadyProp,
  children,
}: ModellerAppProps) {
  const stable = useStableValue(dataProp);
  const data = useMemo(() => withCardFacts(stable), [stable]);
  const typeless = useMemo(() => !data.nodes.some((n) => !FRAME_TYPES.has(n.type ?? '')), [data]);
  const [canvas, setCanvas] = useState<GraphCanvas | null>(null);

  // The tool in hand is `tool.active`: the pill, the keys and ⌘K write it, the behaviours follow it.
  const tool = useActiveTool(canvas);
  const connectRef = useRef(connect);
  connectRef.current = connect;
  const addTypeRef = useRef(addType);
  addTypeRef.current = addType;

  const schemaCardRef = useRef(schemaCard);
  schemaCardRef.current = schemaCard;
  const structures = useMemo<Record<string, DetailStructureBuilder>>(
    () => ({
      schema: (name, node) =>
        // The Schema level caps a card at `SCHEMA_MAX_ROWS` rows (`+ n more properties`) unless the host says otherwise.
        schemaCardStructure(name, node.data as unknown as SchemaTypeData, {
          maxRows: SCHEMA_MAX_ROWS,
          ...schemaCardRef.current(node.data as unknown as SchemaTypeData),
        }),
    }),
    [],
  );
  // Floating chrome floats over the canvas; framed chrome sits outside it.
  const floatingChrome = (overrides?.layout ?? app?.layout ?? MODELLER_FLOATING.layout) === 'floating';
  const fitInsets = useMemo<FitInsets | undefined>(() => {
    if (!floatingChrome) return hostInsets;
    const h = hostInsets ?? {};
    return {
      top: CHROME_INSETS.top + (h.top ?? 0),
      right: CHROME_INSETS.right + (h.right ?? 0),
      bottom: Math.max(CHROME_INSETS.bottom, h.bottom ?? 0),
      left: CHROME_INSETS.left + (h.left ?? 0),
    };
  }, [floatingChrome, hostInsets?.top, hostInsets?.right, hostInsets?.bottom, hostInsets?.left]);
  const { level, setLevel, initialConfig } = useDetailTemplates({
    canvas,
    config,
    detail,
    data,
    layout: LAYOUT,
    layerId: SCHEMA_LAYER,
    wildcard: SCHEMA_WILDCARD,
    structures,
    fitPadding: 60,
    ...(fitMinZoom > 0 ? { fitMinZoom } : {}),
    fitMaxZoom,
    ...(fitInsets ? { fitInsets } : {}),
    ...(initialDetail !== undefined ? { initial: initialDetail } : {}),
  });

  // The Detail level as a command, so the canvas menu's Detail row is a submenu of the levels.
  const levelRef = useRef({ level, setLevel, detail });
  levelRef.current = { level, setLevel, detail };
  useEffect(() => {
    if (!canvas) return;
    return canvas.commands.register(MODELLER_DETAIL_COMMAND, {
      label: 'Detail',
      category: 'View',
      value: () => levelRef.current.level,
      options: () => {
        const { options, descriptions } = levelRef.current.detail;
        return Object.entries(options).map(([value, label]) => ({
          value,
          label: label as string,
          ...(descriptions?.[value] ? { description: descriptions[value] as string } : {}),
        }));
      },
      run: (_c, args) => {
        const value = (args as { value?: string } | undefined)?.value;
        if (value && value in levelRef.current.detail.templates) levelRef.current.setLevel(value as typeof level);
      },
    });
  }, [canvas]);
  useEffect(() => canvas?.commands.invalidate(), [canvas, level]);

  // *Node type here*: the right-click point and the frame under it, to the host.
  const hasAddType = !!addType;
  useEffect(() => {
    if (!canvas || !hasAddType) return;
    return canvas.commands.register(MODELLER_ADD_TYPE_COMMAND, {
      label: addTypeRef.current?.label ?? 'Node type here',
      category: 'Edit',
      isEnabled: (_c, args) => !!(args as { target?: { world?: unknown } } | undefined)?.target?.world,
      run: (c, args) => {
        const world = (args as { target?: { world?: { x: number; y: number } } } | undefined)?.target?.world;
        if (world) place(c as GraphCanvas, world);
      },
    });
  }, [canvas, hasAddType]);

  // The Changes badge: the host's staged count, as the text a rail badge reads.
  const staged = changes?.staged ?? 0;
  const stagedRef = useRef(staged);
  stagedRef.current = staged;
  const hasChanges = !!changes;
  useEffect(() => {
    if (!canvas || !hasChanges) return;
    return canvas.commands.register(MODELLER_STAGED_COMMAND, {
      label: 'Staged',
      category: 'View',
      value: () => (stagedRef.current > 0 ? String(stagedRef.current) : null),
      // Run, it opens the Changes panel the badge sits on.
      run: (c) => void c.commands.run(APP_PANEL_COMMAND, { value: CHANGES }),
    });
  }, [canvas, hasChanges]);
  useEffect(() => canvas?.commands.invalidate(), [canvas, staged]);

  const dock = useSidePanels(
    [
      {
        id: 'settings',
        icon: Settings,
        label: 'Settings',
        render: (c) => <CanvasSettingsEditorPanel canvas={c} className="border-0 bg-transparent shadow-none" />,
      },
    ],
    dockSection ? { section: dockSection } : undefined,
  );

  // The host's card, drawn in the Type panel's place while that panel is open (`ModellerCardSync` opens it).
  const panelCard = useMemo(() => (card ? { panel: CARD_PANEL, content: <ModellerCardPanel card={card} /> } : null), [card]);

  const canvasRef = useRef(canvas);
  canvasRef.current = canvas;

  // The refusal the hint strip says now, as a command's value; it clears itself after `REFUSAL_MS`.
  const refusalRef = useRef<string | null>(null);
  const refusalTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!canvas) return;
    const off = canvas.commands.register(REFUSAL, { label: 'Refusal', value: () => refusalRef.current, run: () => {} });
    return () => {
      off();
      if (refusalTimer.current !== null) clearTimeout(refusalTimer.current);
      refusalTimer.current = null;
      refusalRef.current = null;
    };
  }, [canvas]);
  /** Say the host's refusal: in the message line (framed) and on the hint strip for a few seconds (floating). */
  const refuse = useCallback((c: GraphCanvas, refusal: string) => {
    c.showMessage(refusal);
    refusalRef.current = refusal;
    if (refusalTimer.current !== null) clearTimeout(refusalTimer.current);
    refusalTimer.current = setTimeout(() => {
      refusalTimer.current = null;
      refusalRef.current = null;
      c.commands.invalidate();
    }, REFUSAL_MS);
    c.commands.invalidate();
  }, []);
  const refuseRef = useRef(refuse);
  refuseRef.current = refuse;

  // Always `null`: the board never draws the edge — the host's data does.
  const createEdge = useCallback((source: string, target: string) => {
    const refusal = connectRef.current?.onConnect(source, target) ?? null;
    const c = canvasRef.current;
    if (refusal && c) refuseRef.current(c, refusal);
    return null;
  }, []);
  // The drag's feedback, from the host's `connect` (read live: the behaviour's options are init-only).
  const isFrame = useCallback((id: string) => {
    const type = canvasRef.current?.layers.get<GraphLayerEngine>(SCHEMA_LAYER)?.store.getNode(id)?.type;
    return type === SCHEMA_FRAME_TYPE || type === SCHEMA_FRAME_EMPTY_TYPE;
  }, []);
  const canDrop = useCallback(
    (source: string, target: string) => !isFrame(target) && (connectRef.current?.canDrop?.(source, target) ?? true),
    [isFrame],
  );
  const describeDrop = useCallback((source: string, target: string) => connectRef.current?.describe?.(source, target) ?? null, []);
  const draftLabel = useCallback((source: string, target: string) => connectRef.current?.draftLabel?.(source, target) ?? null, []);
  // Dimming is the host's (D10): with no `canDrop`, nothing dims.
  const dimsTargets = !!connect?.canDrop;
  // The line a host's form is about stays drawn while `connect.pending` is set.
  const pending = useStableValue(connect?.pending ?? null);
  useEffect(() => {
    if (!canvas || !pending) return;
    let draw: DrawEdge | undefined;
    let frame = 0;
    // The behaviour registers in the canvas's own children; wait a frame or two for it (and for a remount).
    const attach = (tries: number) => {
      draw = canvas.behaviours.get<DrawEdge>('draw-edge');
      if (draw) draw.setPending({ source: pending.sourceId, target: pending.targetId, ...(pending.label !== undefined ? { label: pending.label } : {}) });
      else if (tries > 0) frame = requestAnimationFrame(() => attach(tries - 1));
    };
    attach(10);
    return () => {
      cancelAnimationFrame(frame);
      draw?.setPending(null);
    };
  }, [canvas, pending, dimsTargets]);
  // Always `null`: the board never adds the type — the host's data does.
  const createNode = useCallback((world: { x: number; y: number }) => {
    const c = canvasRef.current;
    if (c) place(c, world);
    return null;
  }, []);
  /** Hand the host a point and the frame under it; say its refusal, or open the name field on the node it added. */
  function place(c: GraphCanvas, world: { x: number; y: number }): void {
    const placed = addTypeRef.current?.onPlace({ x: world.x, y: world.y }, frameAt(c, world)) ?? null;
    if (typeof placed === 'string') refuseRef.current(c, placed);
    else if (placed && addTypeRef.current?.onName) setNaming(placed.id);
  }

  // The pending node being named on the board, by id (`addType.onPlace` → `{ id }`).
  const [naming, setNaming] = useState<string | null>(null);
  const keepName = useCallback(async (id: string, name: string, icon?: string): Promise<string | null> => {
    const refusal = (await addTypeRef.current?.onName?.(id, name, icon)) ?? null;
    const c = canvasRef.current;
    if (refusal) {
      if (c) refuseRef.current(c, refusal);
      return refusal;
    }
    setNaming((now) => (now === id ? null : now));
    return null;
  }, []);
  const dropName = useCallback((id: string) => {
    addTypeRef.current?.onDrop?.(id);
    setNaming((now) => (now === id ? null : now));
  }, []);
  // No hover preview over the card being named: the pointer rests where it clicked, right on it.
  const previewEnable = useCallback((element: GraphNode | GraphEdge) => element.id !== naming, [naming]);
  useEffect(() => {
    if (naming === null) return;
    canvasRef.current?.behaviours.get<HoverPreview>(PREVIEW)?.hide();
  }, [naming]);

  const onReady = useCallback(
    (c: GraphCanvas | null) => {
      setCanvas(c);
      // *Layout…* offers the board's own presets — Flow, Tree, Packed — over its ELK layout.
      c?.setLayoutPresets(MODELLER_LAYOUT_PRESETS);
      if (message) c?.showMessage(message);
      onReadyProp?.(c);
    },
    [message, onReadyProp],
  );

  const selectRef = useRef(onSelect);
  selectRef.current = onSelect;
  const selectedRef = useRef(selected);
  selectedRef.current = selected;
  useEffect(() => {
    const select = canvas?.behaviours.get<ClickSelect>('click-select');
    if (!select) return;
    return select.events.on('selection:change', (snapshot) => {
      const [node] = snapshot.shapeIds;
      const [edge] = snapshot.connectorIds;
      const next: ModellerSelection =
        snapshot.shapeIds.length + snapshot.connectorIds.length !== 1
          ? null
          : node
            ? { kind: 'node', id: node }
            : { kind: 'edge', id: edge as string };
      if (!sameSelection(next, selectedRef.current)) selectRef.current?.(next);
    });
  }, [canvas]);
  useEffect(() => {
    const select = canvas?.behaviours.get<ClickSelect>('click-select');
    if (!select) return;
    if (!selected) select.clearSelection();
    else select.select(selected.id, selected.kind === 'node' ? 'shape' : 'connector');
  }, [canvas, selected]);

  const levels = Object.keys(detail.options);
  const floating = (overrides?.layout ?? app?.layout ?? MODELLER_FLOATING.layout) === 'floating';
  const connectLabel = connect?.label;
  const addTypeLabel = addType ? (addType.label ?? MODELLER_NODE_TOOL_ITEM.label) : undefined;
  const lensSlot = floating ? lens : undefined;
  const changesSlot = floating ? changes : undefined;
  const appSpec = useMemo<AppSpec>(() => {
    const base = app ?? (floating ? MODELLER_FLOATING : MODELLER_APP);
    if (!floating) {
      // Framed has no modes to leave Present by, so the row stays off the board menu.
      return mergeAppSpec(base, { menus: { canvas: [{ key: 'present', hidden: true }] } });
    }
    // The pill's node and connect tools, and the host's rail panels, only when the host can take them.
    const tools = [
      ...(addTypeLabel !== undefined ? [{ ...MODELLER_NODE_TOOL_ITEM, label: addTypeLabel }] : []),
      ...(connectLabel !== undefined ? [{ ...MODELLER_CONNECT_TOOL_ITEM, label: connectLabel }] : []),
    ];
    const rail: PanelEntry[] = [
      ...(lensSlot
        ? [{ id: LENS, component: LENS, title: lensSlot.title ?? 'Lens', icon: 'globe', before: 'export', ...(lensSlot.width ? { width: lensSlot.width } : {}) }]
        : []),
      ...(changesSlot
        ? [
            {
              id: CHANGES,
              component: CHANGES,
              title: changesSlot.title ?? 'Changes',
              icon: 'changes',
              badge: MODELLER_STAGED_COMMAND,
              before: 'export',
              ...(changesSlot.width ? { width: changesSlot.width } : {}),
            },
          ]
        : []),
    ];
    return mergeAppSpec(base, { regions: { 'top-left': { items: tools } }, panels: rail });
    // The slots' identity is their component; a new title or width re-merges.
  }, [app, floating, connectLabel, addTypeLabel, lensSlot?.component, lensSlot?.title, lensSlot?.width, changesSlot?.component, changesSlot?.title, changesSlot?.width]);
  const panelRegistry = useMemo(
    () =>
      lensSlot || changesSlot || panels
        ? {
            ...panels,
            ...(lensSlot ? { [LENS]: lensSlot.component } : {}),
            ...(changesSlot ? { [CHANGES]: changesSlot.component } : {}),
          }
        : undefined,
    [panels, lensSlot?.component, changesSlot?.component],
  );
  const summaryItems = useMemo(
    () =>
      catalogItems(
        mergeItems(
          [
            ...(summary ? [{ type: 'text' as const, key: 'title', text: summary.title }] : []),
            ...(summary?.facts ? [{ type: 'text' as const, key: 'facts', text: summary.facts, muted: true }] : []),
            ...(levels.length > 1 ? [{ type: 'choice' as const, key: 'detail', command: MODELLER_DETAIL_COMMAND, label: 'Detail' }] : []),
          ],
          summary?.items ?? [],
        ),
      ),
    // `levels` is derived from `detail`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [summary?.title, summary?.facts, summary?.items, detail],
  );
  const connectHint = connect ? (connect.hint ?? CONNECT_HINT) : undefined;
  const addTypeHint = addType ? (addType.hint ?? ADD_TYPE_HINT) : undefined;
  const hintItems = useMemo(
    () => [
      {
        type: 'widget' as const,
        key: 'tool-hint',
        widget: 'tool-hint',
        options: {
          hints: {
            ...(addTypeHint !== undefined
              ? { add: { title: 'Node type', text: naming !== null ? NAME_HINT : addTypeHint, icon: MODELLER_NODE_TOOL_ITEM.icon } }
              : {}),
            ...(connectHint !== undefined ? { connect: { title: 'Connect', text: connectHint } } : {}),
          },
          // While naming, the line ends with the field's own keys, not `Esc to stop`.
          ...(naming !== null ? { stop: '' } : {}),
          refusalCommand: REFUSAL,
        },
      },
    ],
    [addTypeHint, connectHint, naming],
  );
  const connecting = tool === 'connect';
  const connectItem = connect
    ? [
        {
          key: 'connect',
          type: 'toggle' as const,
          icon: Link2,
          label: connect.label,
          active: connecting,
          onToggle: () => void canvas?.commands.run('tool.active', { value: connecting ? 'select' : 'connect' }),
        },
      ]
    : [];
  const detailItem =
    levels.length > 1
      ? [
          {
            type: 'select' as const,
            key: 'detail',
            label: 'Detail',
            value: level,
            options: detail.options,
            ...(detail.descriptions ? { descriptions: detail.descriptions as Record<string, string> } : {}),
            onChange: (v: string) => setLevel(v),
          },
        ]
      : [];
  return (
    <GraphCanvasApp
      data={data}
      config={initialConfig}
      onReady={onReady}
      bundle={false}
      {...(preference !== undefined ? { preference, instanceKey: preference } : {})}
      {...(height !== undefined ? { height } : {})}
      app={appSpec}
      {...(overrides ? { overrides } : {})}
      {...(panelRegistry ? { panels: panelRegistry } : {})}
      {...(commands ? { commands } : {})}
      {...(floating
        ? { showHeader: false }
        : {
            header: {
              ...(headerClassName ? { className: headerClassName } : {}),
              ...(title ? { title } : { left: null }),
              center: <GraphControlsToolbar sections={{ layout: false }} {...(connect ? { extraItems: connectItem } : {})} />,
              right: () => (
                <ToolbarControls
                  orientation="horizontal"
                  items={[...detailItem, ...dock.items]}
                />
              ),
            },
            footer: { left: <GraphStatusBar />, right: <CanvasMessageBar /> },
          })}
      right={dock.region}
      panelCard={panelCard}
    >
      <BackgroundLayer id="background" />
      <GraphLayer id={SCHEMA_LAYER} data={data} />
      {theme !== false ? <ThemeBehaviour id="theme" /> : null}
      {theme === 'tokens' ? <CanvasThemeSync source="tokens" /> : theme ? <CanvasThemeSync source="library" /> : null}
      <DragPanBehaviour id="pan" />
      <WheelZoomBehaviour id="wheel" />
      {/* Select drags a type; Add, Connect and Hand leave the press to their own gesture. */}
      <DragNodeBehaviour id="drag-node" targetLayerId={SCHEMA_LAYER} modes={['select']} />
      <BrushSelectBehaviour id="brush-select" targetLayerId={SCHEMA_LAYER} modes={NOT_HAND} />
      <LassoSelectBehaviour id="lasso-select" targetLayerId={SCHEMA_LAYER} modes={NOT_HAND} />
      {/* The drag outlines its two ends, dims what `canDrop` refuses, and draws the host's pill and tooltip. */}
      {connect ? (
        <DrawEdgeBehaviour
          key={dimsTargets ? 'dims' : 'plain'}
          id="draw-edge"
          targetLayerId={SCHEMA_LAYER}
          modes={['connect']}
          createEdge={createEdge}
          canDrop={canDrop}
          dimState={dimsTargets ? 'dimmed' : null}
          describeDrop={describeDrop}
          draftLabel={draftLabel}
          sourceState={MODELLER_CONNECT_END_STATE}
          targetState={MODELLER_CONNECT_END_STATE}
          draftStyle={CONNECT_DRAFT_STYLE}
        />
      ) : null}
      {/* `throughGroups` / `throughTypes`: a click inside a model's frame — a group, or an empty model's sized node — places a type in it, not on the frame. */}
      {addType ? (
        <CreateNodeBehaviour
          id="create-node"
          targetLayerId={SCHEMA_LAYER}
          modes={['add']}
          throughGroups
          throughTypes={FRAME_NODE_TYPES}
          createNode={createNode}
        />
      ) : null}
      {/* Not while connecting: the drag outlines its own two ends, and a hovered neighbourhood would light others. */}
      <HoverActivateBehaviour id="hover" targetLayerId={SCHEMA_LAYER} modes={NOT_CONNECT} />
      <ClickSelectBehaviour id="click-select" targetLayerId={SCHEMA_LAYER} modes={NOT_HAND} />
      {/* The Type panel reads the clicked type. */}
      {floating ? <ClickInspectBehaviour id="click-inspect" targetLayerId={SCHEMA_LAYER} /> : null}
      {/* The level re-runs frame themselves (`useDetailTemplates`); this frames the board's own runs, with the same floor. */}
      <ElkLayout
        id={LAYOUT}
        targetLayerId={SCHEMA_LAYER}
        fitPadding={60}
        fitOptions={{
          maxZoom: fitMaxZoom,
          ...(fitMinZoom > 0 ? { minZoom: fitMinZoom, align: 'start' as const } : {}),
          ...(fitInsets ? { insets: fitInsets } : {}),
        }}
      />
      <CollapseExpandBehaviour id="collapse-expand" targetLayerId={SCHEMA_LAYER} enabled />
      {/* Edges a collapse draws between the same two frames fan out, each label readable (F41). */}
      <ParallelEdgeBehaviour id="parallel-edges" targetLayerId={SCHEMA_LAYER} byVisibleEnds spacing={32} enabled />
      <TextResolutionLODBehaviour id="label-resolution" targetLayerId={SCHEMA_LAYER} />
      <NodeLabelLODBehaviour id="text-lod" targetLayerId={SCHEMA_LAYER} />
      {/* Under the host card and the open panel (z 6): a held-open preview never covers the card a click opened. */}
      <HoverElementPreviewBehaviour
        id={PREVIEW}
        targetLayerId={SCHEMA_LAYER}
        renderNode={renderNode}
        renderEdge={renderEdge}
        enable={previewEnable}
        zIndex={5}
      />
      <ModellerTools connect={!!connect} addType={!!addType} />
      <ModellerCardSync card={card} />
      {naming !== null ? (
        <ModellerNameField
          key={naming}
          id={naming}
          onKeep={keepName}
          onDrop={dropName}
          iconPicker={addType?.iconPicker}
          onIcon={addType?.onIcon}
        />
      ) : null}
      <AppLayoutPopover />
      {empty && typeless ? <ModellerEmpty>{empty}</ModellerEmpty> : null}
      {floating ? (
        <>
          <MiniMapLayer
            id={MINIMAP}
            backgroundLayerId="background"
            position="bottom-left"
            width={APP_DOCK.width}
            height={APP_DOCK.minimapHeight}
            margin={{ x: APP_EDGE, y: APP_EDGE + APP_DOCK.barHeight }}
          />
          {summaryItems.length > 0 ? (
            // Beside the pill: both sit top-left, so `<Toolbars>` flows them side by side.
            <Toolbar id="summary" region="top-left" offset={APP_EDGE} surface="hairline" modes={MODELLER_WORK_MODES} items={summaryItems} />
          ) : null}
          {/* Under the pill: the tool in hand and how to use it, or the host's refusal. */}
          <Toolbar id="tool-hint" region="top-left" offset={{ x: APP_EDGE, y: HINT_TOP }} surface={false} modes={MODELLER_WORK_MODES} items={hintItems} />
          {/* Present's one control: the way back, for a pointer (Esc and ⌘\ are the keys). */}
          <Toolbar id="present-exit" region="top-left" offset={APP_EDGE} surface="hairline" modes={['present']} items={PRESENT_EXIT} />
          <PresentTidy />
        </>
      ) : null}
      {children}
    </GraphCanvasApp>
  );
}

/** Present's toolbar: back to Model. */
const PRESENT_EXIT = catalogItems([
  { type: 'command', key: 'leave-present', command: 'app.mode', args: { value: 'model' }, icon: 'x', label: 'Leave Present (Esc)', text: 'Leave Present' },
]);

/** Space borrows Hand on every board; N, C and Shift only where the host takes a type or a connection. */
const NO_KEYS = {};
const SHIFT_CONNECT = { key: 'Shift', tool: 'connect' } as const;

/**
 * The board's modes and keys: `<AppModes>` (Model · Present, Esc back to
 * Model), N for the node tool and C / held Shift for connect where the host
 * takes them, held Space for Hand, Esc to put a tool down, and the open hand
 * over the board while Hand is in hand. Leaving Model puts the tool down.
 */
function ModellerTools({ connect, addType }: { connect: boolean; addType: boolean }) {
  const canvas = useGraphCanvas();
  const mode = useAppMode(canvas);
  const keys = useMemo(
    () => ({ ...(addType ? { n: 'add' } : {}), ...(connect ? { c: 'connect' } : {}) }),
    [addType, connect],
  );
  useEffect(() => {
    if (mode && mode !== 'model') void canvas.commands.run('tool.active', { value: 'select' });
  }, [canvas, mode]);
  return (
    <>
      <AppModes modes={MODELLER_MODES} escapeTo="model" />
      <AppToolKeys mode={MODELLER_WORK_MODES} keys={keys} hold={connect ? SHIFT_CONNECT : null} />
      <AppToolKeys mode={MODELLER_WORK_MODES} keys={NO_KEYS} hold={SPACE_HAND} />
      <EscapeToSelect />
      <HandCursor />
    </>
  );
}

/** A card at least this wide (world units) is named in its title slot; a smaller shape (a circle) below it. */
const CARD_MIN_WORLD_WIDTH = 200;

/**
 * The name field over the pending node `id`, following the camera: on a card,
 * over its title (right of the icon, as `md.node-tool` draws it); on a
 * smaller shape, under it. Not drawn while the node is off screen; the
 * name typed so far comes back with it. When it opens, and after each layout
 * run while it is open, the camera brings the node into view if it is not.
 */
function ModellerNameField({
  id,
  onKeep,
  onDrop,
  iconPicker,
  onIcon,
}: {
  id: string;
  onKeep: (id: string, name: string, icon?: string) => Promise<string | null>;
  onDrop: (id: string) => void;
  iconPicker?: (picker: ModellerIconPicker) => ReactNode;
  onIcon?: (id: string, icon: string | null) => void;
}) {
  const canvas = useGraphCanvas();
  const rect = useElementScreenRect(id, { layerId: SCHEMA_LAYER }, canvas);
  // The name typed so far: the field unmounts while the node is off screen and opens again with it.
  const draft = useRef('');
  // The icon picked so far, kept with the name the same way.
  const [icon, setIcon] = useState<string | undefined>(undefined);
  const layer = useRef<HTMLDivElement>(null);
  // A blur into the picker or its popover (a portal, outside this layer) leaves the name field open.
  const intoPicker = useCallback(
    (next: Element | null) =>
      !!next && (!!layer.current?.contains(next) || !!next.closest('[data-radix-popper-content-wrapper]')),
    [],
  );
  const nameInput = () => layer.current?.querySelector<HTMLInputElement>('input[aria-label="Name the new type"]');
  // The pending node comes into view: adding it re-runs the layout, whose fit frames the board's
  // top-left — a frame at the far edge (a new, empty model's) would leave the field off screen.
  useEffect(() => {
    let frame = 0;
    const reveal = (): void => {
      cancelAnimationFrame(frame);
      // Two frames: after the layout's own fit (one frame after `end`) and the position flush.
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          const b = canvas.layers.get<GraphLayerEngine>(SCHEMA_LAYER)?.getRenderer()?.getShapeWorldBounds(id);
          if (!b) return;
          const v = canvas.camera.getVisibleBounds();
          const inView = b.x >= v.x && b.y >= v.y && b.x + b.width <= v.x + v.width && b.y + b.height <= v.y + v.height;
          if (!inView) canvas.camera.centerOn(b.x + b.width / 2, b.y + b.height / 2, { durationMs: 300 });
        });
      });
    };
    reveal();
    const layout = canvas.layouts.list().find((l) => l.id === LAYOUT);
    const off = layout?.events.on('end', ({ reason }) => {
      if (reason !== 'stopped') reveal();
    });
    return () => {
      cancelAnimationFrame(frame);
      off?.();
    };
  }, [canvas, id]);
  if (!rect) return null;
  const s = canvas.camera.scale;
  // The schema card's name sits at x 48 and draws centred on y ≈ 24 (`schemaCardStructure`); the `sm` field is 26 px high.
  const slot =
    rect.width / s >= CARD_MIN_WORLD_WIDTH
      ? { x: rect.x + 44 * s, y: rect.y + 24 * s - 13, width: rect.width - 56 * s }
      : { x: rect.x + rect.width / 2 - 80, y: rect.y + rect.height + 6, width: 160 };
  // ▾ sits over the card's icon, left of the name (`md.node-tool`); on a smaller shape, left of the field.
  const pick = slot.width === 160 ? { x: slot.x - 40, y: slot.y } : { x: rect.x + 12 * s, y: slot.y };
  return (
    <div ref={layer} className="pointer-events-none absolute inset-0 z-[4] overflow-hidden">
      {iconPicker ? (
        <div className="pointer-events-auto absolute" style={{ left: pick.x, top: pick.y }}>
          {iconPicker({
            value: icon,
            onChange: (next) => {
              setIcon(next ?? undefined);
              onIcon?.(id, next);
            },
            onOpenChange: (open) => {
              if (!open) requestAnimationFrame(() => nameInput()?.focus());
            },
          })}
        </div>
      ) : null}
      <InlineNameField
        rect={slot}
        label="Name the new type"
        placeholder="Type name"
        defaultValue={draft.current}
        onChange={(v) => {
          draft.current = v;
        }}
        onKeep={(name) => onKeep(id, name, icon)}
        onDrop={() => onDrop(id)}
        keepOpenOnBlurTo={iconPicker ? intoPicker : undefined}
      />
    </div>
  );
}

/** The open rail panel (`app.panel`), live — `null` when none is, `undefined` before the command is up. */
function useOpenPanel(canvas: GraphCanvas): string | null | undefined {
  const subscribe = useCallback(
    (on: () => void) => {
      const offs = [canvas.commands.subscribe(on), canvas.store.view.subscribe(on)];
      return () => {
        for (const off of offs) off();
      };
    },
    [canvas],
  );
  const read = () => (canvas.commands.has(APP_PANEL_COMMAND) ? ((canvas.commands.value(APP_PANEL_COMMAND) as string | null) ?? null) : undefined);
  return useSyncExternalStore(subscribe, read, read);
}

/**
 * The host card is the rail's Type panel (D13). A card set in Model opens
 * Type, so its icon is lit and the card draws in its place; closing Type, or
 * opening another rail panel, calls the card's `onClose`; the card going away
 * closes Type, so the built-in panel does not appear in its stead. Present
 * closes the panel without closing the card (`PresentTidy`); back in Model it
 * opens again. Renders nothing.
 */
function ModellerCardSync({ card }: { card: ModellerCard | null }) {
  const canvas = useGraphCanvas();
  const mode = useAppMode(canvas);
  const open = useOpenPanel(canvas);
  const closeRef = useRef(card?.onClose);
  closeRef.current = card?.onClose;
  const hasCard = card !== null;
  const was = useRef<{ open: string | null | undefined; mode: string | null; hasCard: boolean }>({ open: undefined, mode: null, hasCard: false });
  // Set when this component opened or closed Type, so its own toggle is not read as the person's.
  const ours = useRef(false);
  useEffect(() => {
    const prev = was.current;
    was.current = { open, mode, hasCard };
    const moved = prev.open !== open;
    const byUs = ours.current && moved;
    if (moved) ours.current = false;
    if (open === undefined) return;
    const working = (m: string | null) => !m || m === 'model';
    if (hasCard && working(mode)) {
      if (open === CARD_PANEL) return;
      if (!byUs && prev.hasCard && prev.open === CARD_PANEL && working(prev.mode)) {
        // The person closed Type or opened another panel: the card closes with it.
        closeRef.current?.();
      } else {
        ours.current = true;
        void canvas.commands.run(APP_PANEL_COMMAND, { value: CARD_PANEL });
      }
    } else if (!hasCard && prev.hasCard && open === CARD_PANEL) {
      ours.current = true;
      void canvas.commands.run(APP_PANEL_COMMAND, { value: CARD_PANEL });
    }
  }, [canvas, open, mode, hasCard]);
  return null;
}

/**
 * Present clears the board: the open panel closes and the minimap hides; back
 * in Model the minimap returns as it was.
 */
function PresentTidy() {
  const canvas = useGraphCanvas();
  const mode = useAppMode(canvas);
  const minimapWas = useRef<boolean | null>(null);
  useEffect(() => {
    const minimap = canvas.layers.get(MINIMAP);
    if (mode === 'present') {
      if (canvas.commands.value(APP_PANEL_COMMAND)) void canvas.commands.run(APP_PANEL_COMMAND, { value: null });
      if (minimap && minimapWas.current === null) {
        minimapWas.current = minimap.visible;
        minimap.setVisible(false);
      }
    } else if (minimap && minimapWas.current !== null) {
      minimap.setVisible(minimapWas.current);
      minimapWas.current = null;
    }
  }, [canvas, mode]);
  return null;
}
