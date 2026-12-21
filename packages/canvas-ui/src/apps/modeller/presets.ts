/**
 * The schema board's presets — the config `<ModellerApp>` mounts on and its
 * three Detail levels. They name no schema and no type: every type binds
 * through the `*` node type, a frame washes in its record's `data.hue`, and a
 * type's card, dot and icon wear its own `data.hue` — slots of the theme's
 * categorical ramp, so the whole board follows the theme.
 *
 * | Level | Menu label | A type is drawn as | Structure |
 * |---|---|---|---|
 * | `high` | Circles | an icon circle ringed in its hue, its name bold under it | `labelDot` |
 * | `medium` | Cards | a card: icon, name, frame, description, `n properties · key x`, badge | `labelCard` |
 * | `low` | Schema | its schema card, one row per property | `schema:<type>` from `schemaCardStructure` |
 *
 * A type's `data.icon` is `lucide/<name>`, a name of `TYPE_ICONS`; the layers carry
 * `TYPE_ICON_SET`, so it draws with no network. A type with no `data.icon` draws
 * `lucide/hexagon`. A host-passed
 * `data.change` marks a staged type on the card and schema levels: `added` a
 * green chip and dashed green border, `changed` an amber chip and border. The
 * selection is an outline in the theme's accent. A frame's tab is rounded
 * and carries its record's `data.version` as a muted second run
 * (`AirRoutes  v1 · v2 draft`). Edges are labelled with `data.label`, else
 * their `type`.
 */

import type { CanvasConfig } from '@invana/canvas';
import type { AppModeSpec } from '@invana/canvas-react';
import type { GraphEdge, LayoutPresetSpec } from '@invana/graph';
import type { AppMenus } from '../../menus/AppContextMenus';
import { APP_DOCK, APP_EDGE } from '../dock';
import type { AppSpec } from '../../shell/appSpec';
import type { DetailTemplates } from './detailTemplates';
import { TYPE_ICON_SET } from './typeIcons';

/** `node.type` of a frame — a group holding its types through `parentId`. */
export const SCHEMA_FRAME_TYPE = 'schema.frame';
/**
 * `node.type` of a frame with no types drawn — a sized frame, not a group,
 * because ELK sizes a group from its members and reserves nothing for none.
 */
export const SCHEMA_FRAME_EMPTY_TYPE = 'schema.frame.empty';
/** The node type every type without a binding of its own takes. */
export const SCHEMA_WILDCARD = '*';
/** The layer id the board draws on. */
export const SCHEMA_LAYER = 'graph';

/** The Detail levels {@link SCHEMA_DETAIL} ships. */
export type SchemaDetailLevel = 'high' | 'medium' | 'low';

const HUE = { bind: 'data.hue', categorical: true } as const;
/** A staged type's mark colour, host-passed `data.change`: `added` green, `changed` amber (the design's success / warning). */
const CHANGE = { bind: 'data.change', map: { added: 0x22c55e, changed: 0xf59e0b } } as const;
/** An `added` type's border is dashed; a `changed` one solid. */
const CHANGE_DASH = { bind: 'data.change', map: { added: [5, 4] } } as const;

/**
 * The node state a connect drag's two ends wear — the source and the type
 * under the cursor (and a pending line's ends): an outline in the theme's accent.
 */
export const MODELLER_CONNECT_END_STATE = 'connect-end';

/** An outline in the theme's accent, a hair off the card — the selection, and a connect drag's ends. */
const accentRing = (id: string) => ({ kind: 'ring', id, colorRole: 'accent', color: 0x52e086, width: 2, gap: 2, alpha: 1 }) as const;

const frameLabel = { fontSize: 12, fontWeight: 700, colorRole: 'heading', placement: 'inside-center' } as const;
/** The glyph a type without `data.icon` draws. */
export const SCHEMA_DEFAULT_ICON = 'lucide/hexagon';
const frameStyling = (name: string) => ({
  name,
  fillRole: 'muted',
  fillLookup: HUE,
  fillAlpha: 0.1,
  strokeRole: 'stroke',
  strokeLookup: HUE,
  strokeAlpha: 0.6,
  strokeWidth: 1.5,
  label: frameLabel,
});
/** A frame: fitted round its types, a rounded tab with the name and the host's `data.version` beside it. */
const frameGroup = (padding: number) => ({
  autoFit: true,
  padding,
  headerHeight: 28,
  tabSkew: 0,
  tabNote: '{data.version}',
  showToggle: false,
});

/** How the board draws an edge type: its name bold and horizontal on a chip of the board's colour. */
const BOARD_EDGE_STYLE = {
  strokeWidth: 1.5,
  strokeAlpha: 0.85,
  arrowTargetShape: 'triangle',
  arrowTargetSize: 6,
  // An edge type reads by its name — the host's `data.label` (a stitch's `≡ tag = code`), else its type.
  labelText: (e: GraphEdge) => String((e.data as { label?: unknown } | undefined)?.label ?? e.type ?? ''),
  // Bold, horizontal and on a chip of the board's colour that cuts the line, as every board draws them.
  labelFontSize: 12,
  labelFontWeight: 700,
  labelAlpha: 1,
  labelAutoRotate: false,
  labelBackgroundFill: 0x0b0d12,
  labelBackgroundAlpha: 1,
  labelBackgroundPadding: 3,
  colorRoles: { labelBackgroundFill: 'surface' },
  // Circles pack edges tight; the names come in once the board is readable.
  labelMinZoom: 0.5,
};

/** The config `<ModellerApp>` mounts on, Detail `medium` merged in by the board. */
export const MODELLER_CONFIG = {
  activeLayout: 'elk',
  fitOnLoad: false,
  layers: {
    background: { type: 'pattern', patternType: 'dots', size: 1.5, spacing: 24, alpha: 0.7 },
    [SCHEMA_LAYER]: {
      // The type icon set, so `data.icon` draws with no network.
      iconSet: TYPE_ICON_SET,
      nodeStructureTemplates: {
        frame: {
          name: 'frame',
          kind: 'simple',
          // No `tabWidth`: the tab fits its title and `data.version` note, open or collapsed.
          shape: { kind: 'tabbed-rect', width: 220, height: 80, tabHeight: 28, cornerRadius: 10, tabCornerRadius: 6 },
          slots: { label: true },
        },
        labelDot: {
          name: 'labelDot',
          kind: 'freeform',
          // The box is the name's width, so the layout keeps names apart; the silhouette (border,
          // selection, hit area) is a 36 px circle at its centre — a polygon is drawn about its own
          // centre — with the name under it.
          width: 84,
          height: 72,
          frame: { kind: 'polygon', points: [{ x: 0.7143, y: 0.5 }, { x: 0.7102, y: 0.5488 }, { x: 0.698, y: 0.5957 }, { x: 0.6782, y: 0.6389 }, { x: 0.6515, y: 0.6768 }, { x: 0.6191, y: 0.7079 }, { x: 0.582, y: 0.731 }, { x: 0.5418, y: 0.7452 }, { x: 0.5, y: 0.75 }, { x: 0.4582, y: 0.7452 }, { x: 0.418, y: 0.731 }, { x: 0.3809, y: 0.7079 }, { x: 0.3485, y: 0.6768 }, { x: 0.3218, y: 0.6389 }, { x: 0.302, y: 0.5957 }, { x: 0.2898, y: 0.5488 }, { x: 0.2857, y: 0.5 }, { x: 0.2898, y: 0.4512 }, { x: 0.302, y: 0.4043 }, { x: 0.3218, y: 0.3611 }, { x: 0.3485, y: 0.3232 }, { x: 0.3809, y: 0.2921 }, { x: 0.418, y: 0.269 }, { x: 0.4582, y: 0.2548 }, { x: 0.5, y: 0.25 }, { x: 0.5418, y: 0.2548 }, { x: 0.582, y: 0.269 }, { x: 0.6191, y: 0.2921 }, { x: 0.6515, y: 0.3232 }, { x: 0.6782, y: 0.3611 }, { x: 0.698, y: 0.4043 }, { x: 0.7102, y: 0.4512 }] },
          bgRole: 'cardBg',
          strokeLookup: HUE,
          strokeWidth: 2.5,
          strokeMark: { lookup: CHANGE, dash: CHANGE_DASH },
          elements: [
            { id: 'icon', type: 'icon', x: 32, y: 26, size: 20, bind: 'data.icon', icon: SCHEMA_DEFAULT_ICON, colorLookup: HUE, strokeWidth: 2 },
            {
              id: 'name',
              type: 'text',
              x: 42,
              y: 48,
              bind: 'data.label',
              anchor: 'center',
              fontSize: 13,
              fontWeight: 700,
              colorRole: 'heading',
              maxWidth: 140,
            },
          ],
        },
        labelCard: {
          name: 'labelCard',
          kind: 'freeform',
          width: 264,
          height: 116,
          cornerRadius: 10,
          bgRole: 'cardBg',
          strokeRole: 'stroke',
          strokeWidth: 1,
          // A staged type: green dashed when `added`, amber when `changed`.
          strokeMark: { lookup: CHANGE, width: 1.5, dash: CHANGE_DASH },
          elements: [
            { id: 'tile', type: 'rect', x: 14, y: 14, width: 36, height: 36, cornerRadius: 8, fillLookup: HUE, fillAlpha: 0.16 },
            { id: 'icon', type: 'icon', x: 22, y: 22, size: 20, bind: 'data.icon', icon: SCHEMA_DEFAULT_ICON, colorLookup: HUE, strokeWidth: 2 },
            // The name runs the card's width, or stops short of the change chip.
            { id: 'name', type: 'text', x: 60, y: 0, bind: 'data.label', unless: 'data.change', fontSize: 15, fontWeight: 700, colorRole: 'heading', maxWidth: 190 },
            {
              id: 'name-changed',
              type: 'text',
              x: 60,
              y: 0,
              bind: 'data.label',
              requires: 'data.change',
              fontSize: 15,
              fontWeight: 700,
              colorRole: 'heading',
              maxWidth: 124,
            },
            // `added` / `changed`: a tinted chip outlined in the change's colour, top right.
            {
              id: 'change-chip',
              type: 'rect',
              x: 196,
              y: 12,
              width: 54,
              height: 18,
              cornerRadius: 5,
              fillLookup: CHANGE,
              fillAlpha: 0.14,
              strokeLookup: CHANGE,
              strokeWidth: 1,
              requires: 'data.change',
            },
            {
              id: 'change-text',
              type: 'text',
              x: 223,
              y: 7,
              bind: 'data.change',
              requires: 'data.change',
              anchor: 'center',
              fontSize: 10,
              fontWeight: 600,
              colorLookup: CHANGE,
            },
            {
              id: 'frame',
              type: 'text',
              x: 60,
              y: 26,
              bind: 'data.frame',
              requires: 'data.frame',
              fontSize: 10,
              fontWeight: 600,
              uppercase: true,
              colorLookup: HUE,
              maxWidth: 190,
            },
            {
              id: 'description',
              type: 'text',
              x: 14,
              y: 51,
              bind: 'data.description',
              fontSize: 11,
              colorRole: 'foreground',
              maxWidth: 236,
              maxLines: 2,
              lineHeight: 15,
            },
            {
              id: 'footer',
              type: 'text',
              x: 14,
              y: 87,
              text: '{data.propertyCount} properties · key {data.identity}',
              requires: 'data.identity',
              fontSize: 10,
              colorRole: 'muted',
              maxWidth: 176,
            },
            {
              id: 'badge-chip',
              type: 'rect',
              x: 186,
              y: 93,
              width: 64,
              height: 17,
              cornerRadius: 8,
              fill: 0xe11d48,
              fillAlpha: 0.14,
              requires: 'data.badge',
            },
            {
              id: 'badge-text',
              type: 'text',
              x: 218,
              y: 88,
              bind: 'data.badge',
              requires: 'data.badge',
              anchor: 'center',
              fontSize: 9,
              fontWeight: 700,
              color: 0xe11d48,
            },
          ],
        },
      },
      nodeStylingTemplates: {
        frame: { ...frameStyling('frame'), group: frameGroup(30) },
        frameEmpty: frameStyling('frameEmpty'),
        label: { name: 'label' },
      },
      nodeTypes: {
        [SCHEMA_FRAME_TYPE]: { structure: 'frame', styling: 'frame', bindings: { label: 'data.name' } },
        [SCHEMA_FRAME_EMPTY_TYPE]: { structure: 'frame', styling: 'frameEmpty', bindings: { label: 'data.name' } },
        [SCHEMA_WILDCARD]: { structure: 'labelCard', styling: 'label', bindings: {} },
      },
      node: {
        state: {
          // The selection is an accent outline — not the canonical yellow ring and halo, and unlike a staged type's mark.
          selected: { decorations: [accentRing('canonical-select-ring')] },
          [MODELLER_CONNECT_END_STATE]: { decorations: [accentRing('modeller-connect-end')] },
          // A type a connect drag cannot land on (the host's `connect.canDrop`).
          dimmed: { bgAlpha: 0.35 },
        },
      },
      edge: {
        style: BOARD_EDGE_STYLE,
      },
    },
  },
  layouts: {
    elk: {
      algorithm: 'layered',
      direction: 'RIGHT',
      padding: 40,
      defaultNodeSize: { width: 264, height: 116 },
      nodeSpacing: 90,
      layerSpacing: 80,
      // Each model's types flow right inside its frame; the frames pack in a block.
      packGroups: true,
      packAspectRatio: 1.6,
      // The block takes the board's own shape (F37: 1.4 in Studio packs the airways fixture 1760 wide, not 2104).
      packToViewport: true,
      packSpacing: 80,
    },
  },
  behaviours: {
    // Off until the board menu's Highlight neighbours turns it on: the boards ring the selected card alone.
    hover: { enabled: false, state: 'highlighted', degree: 1, direction: 'both' },
    // Select ▾'s Lasso and Box kinds switch these on through `select.mode`.
    'brush-select': { enabled: false },
    'lasso-select': { enabled: false },
    pan: { enabled: true },
    wheel: { enabled: true },
    'drag-node': { enabled: true },
    'click-select': { enabled: true, multiple: true },
    'collapse-expand': { enabled: true, relayoutOnToggle: true, countBadge: true },
    'label-resolution': { enabled: true },
    'text-lod': { enabled: true, minZoom: 0.3 },
    theme: { enabled: true, mode: 'system', active: 'default', accent: 'css-var' },
  },
} as unknown as CanvasConfig;

/** One level's patch: the frame padding and ELK spacing its node size needs, and the type structure. */
const level = (
  structure: string,
  padding: number,
  size: { width: number; height: number },
  nodeSpacing: number,
  layerSpacing: number,
): Partial<CanvasConfig> =>
  ({
    layers: {
      [SCHEMA_LAYER]: {
        // A styling template is replaced whole on update, so a level carries all of it.
        nodeStylingTemplates: { frame: { ...frameStyling('frame'), group: frameGroup(padding) } },
        nodeTypes: { [SCHEMA_WILDCARD]: { structure, styling: 'label', bindings: {} } },
      },
    },
    layouts: { elk: { defaultNodeSize: size, nodeSpacing, layerSpacing } },
  }) as unknown as Partial<CanvasConfig>;

/** The three Detail levels — circles, cards, schema cards. */
export const SCHEMA_DETAIL: DetailTemplates<SchemaDetailLevel> = {
  templates: {
    high: level('labelDot', 28, { width: 84, height: 72 }, 80, 100),
    medium: level('labelCard', 30, { width: 264, height: 116 }, 90, 80),
    low: level('schema:*', 32, { width: 300, height: 240 }, 110, 100),
  },
  options: { high: 'Circles', medium: 'Cards', low: 'Schema' },
  descriptions: {
    high: 'A model folds to one node',
    medium: 'A card per type (the default)',
    low: 'Every property with its type and key',
  },
  initial: 'medium',
};

/**
 * The panels a Modeller opens, in rail order: the clicked type (info), Find
 * (list), then Export apart. `<ModellerApp>` adds the host's Lens (globe) and
 * Changes (±, with the staged badge) between Find and Export when the host
 * passes them.
 */
const MODELLER_PANELS: NonNullable<AppSpec['panels']> = [
  { id: 'element', component: 'element', title: 'Type', icon: 'info' },
  { id: 'find', component: 'find', title: 'Find', icon: 'list' },
  { id: 'export', component: 'export', title: 'Export', icon: 'download', separatorBefore: true },
];

/** The board's modes: Model (the tools) and Present (the chrome steps aside; Esc or ⌘\ returns). */
export const MODELLER_MODES: readonly AppModeSpec[] = [
  { id: 'model', label: 'Model', icon: 'pencil', description: 'Arrange, connect and add types' },
  {
    id: 'present',
    label: 'Present',
    icon: 'presentation',
    description: 'Just the model — no tools',
    group: 'view',
    shortcut: { key: '\\', mod: true },
  },
];

/** The modes with chrome: the pill, the chip, the rail and the dock show only in these. */
export const MODELLER_WORK_MODES: string[] = ['model'];

/**
 * The board's layout presets, all on its `elk` layout — what *Layout…* offers.
 *
 * | Preset | A model's types | The models |
 * |---|---|---|
 * | Flow → | layered, left to right | packed in a block |
 * | Tree ↓ | layered, top to bottom | packed in a block |
 * | Packed | packed, no flow | packed in a block |
 */
export const MODELLER_LAYOUT_PRESETS: readonly LayoutPresetSpec[] = [
  { id: 'flow', label: 'Flow →', layoutId: 'elk', layout: { algorithm: 'layered', direction: 'RIGHT', packGroups: true }, defaults: {}, options: {} },
  { id: 'tree', label: 'Tree ↓', layoutId: 'elk', layout: { algorithm: 'layered', direction: 'DOWN', packGroups: true }, defaults: {}, options: {} },
  { id: 'packed', label: 'Packed', layoutId: 'elk', layout: { algorithm: 'rectpacking' }, defaults: {}, options: {} },
];

/** The command `<ModellerApp>` registers while mounted: the Detail level, as a choice. Its menu row is a submenu of the levels. */
export const MODELLER_DETAIL_COMMAND = 'modeller.detail';

/**
 * The command `<ModellerApp>` registers when the host passes `changes`: the
 * host's staged count as text (`3`), `null` when nothing is staged — the
 * Changes rail icon's badge.
 */
export const MODELLER_STAGED_COMMAND = 'modeller.staged';

/**
 * The command `<ModellerApp>` registers when the host passes `addType`: place a
 * type at the right-click point (`args.target.world`), naming the frame under
 * it — the board menu's *Node type here*.
 */
export const MODELLER_ADD_TYPE_COMMAND = 'modeller.addType';

/**
 * The board's right-click menus, as item-catalog keys: a type, an edge type, a
 * selection and the canvas. They change nothing in the schema — the board draws
 * what the host's `data` says — so a host adds the verbs that write (a delete from
 * the draft, a connect from here, an open of the type's page) by key through
 * `overrides.menus`, running its own commands.
 *
 * | Menu | Rows |
 * |---|---|
 * | type | Inspect · Centre on it · Pin · Hide · Copy id |
 * | edge type | Inspect · Select its two ends · Hide |
 * | selection | Pin all · Hide · Clear selection |
 * | canvas | Node type here (with `addType`) · Layout… · Detail ▸ · Edges ▸ · Fit to screen · Collapse / Expand every model · Undo · Redo · Present · Minimap · Background grid · Highlight neighbours · Lock the view · Export… |
 *
 * A row whose command is not registered is left out: *Node type here* shows
 * only when the host passes `addType`, *Present* only on the floating board.
 */
export const MODELLER_MENUS: Required<AppMenus> = {
  canvas: [
    { type: 'command', key: 'add-here', command: MODELLER_ADD_TYPE_COMMAND, label: 'Node type here', shortcut: 'N' },
    'layout-menu',
    { type: 'choice', key: 'detail', command: MODELLER_DETAIL_COMMAND, label: 'Detail' },
    { key: 'edge-type', args: { types: ['straight', 'orth', 'bezier', 'rounded'] } },
    { key: 'fit', label: 'Fit to screen', shortcut: '⇧1' },
    { type: 'divider', key: 'd-models' },
    { key: 'collapse-all', label: 'Collapse every model' },
    { key: 'expand-all', label: 'Expand every model' },
    { type: 'divider', key: 'd-history' },
    { key: 'undo', shortcut: '⌘Z' },
    { key: 'redo', shortcut: '⇧⌘Z' },
    { type: 'divider', key: 'd-view' },
    'present',
    'show-minimap',
    'show-background',
    'highlight-neighbours',
    { key: 'lock', label: 'Lock the view' },
    { type: 'divider', key: 'd-export' },
    'export',
  ],
  node: [
    { type: 'panel', key: 'inspect', panel: 'element', label: 'Inspect', shortcut: '↵' },
    'focus',
    { type: 'divider', key: 'd-keep' },
    'pin',
    { key: 'hide', shortcut: 'H' },
    { type: 'divider', key: 'd-copy' },
    'copy-id',
  ],
  edge: [{ type: 'panel', key: 'inspect', panel: 'element', label: 'Inspect' }, 'select-ends', { type: 'divider', key: 'd-hide' }, 'hide'],
  selection: [{ key: 'pin', label: 'Pin all' }, 'hide', { type: 'divider', key: 'd-clear' }, 'clear-selection'],
};

/**
 * The app's JSON, framed: the header and footer draw it, the panels open as tabs
 * in the right section. A host changes it by `overrides` — regions by name,
 * panels by `id`, items by `key`; `{ layout: 'floating' }` switches to
 * {@link MODELLER_FLOATING}'s controls over the canvas.
 */
export const MODELLER_APP: AppSpec = { layout: 'framed', panels: MODELLER_PANELS, menus: MODELLER_MENUS };

/**
 * The app's JSON, floating — `<ModellerApp>`'s default: the tool pill top left
 * (Select ▾ · Hand | node type · connect, added by the app when the host passes
 * `addType` / `connect` | undo · redo · redraw | Present), the summary chip
 * beside it (drawn by the app), the minimap over `zoom · fit · lock` bottom
 * left, the panel rail top right. All of it shows in Model mode only: Present
 * clears the board.
 */
export const MODELLER_FLOATING: AppSpec = {
  layout: 'floating',
  panels: MODELLER_PANELS,
  menus: MODELLER_MENUS,
  regions: {
    'top-left': {
      surface: 'hairline',
      offset: APP_EDGE,
      modes: MODELLER_WORK_MODES,
      items: [
        'pointer-tools',
        { type: 'divider', key: 'd-tools' },
        { type: 'divider', key: 'd-history' },
        'undo',
        'redo',
        'redraw',
        { type: 'divider', key: 'd-present' },
        'present',
      ],
    },
    'top-right': { rail: true, orientation: 'vertical', surface: 'hairline', modes: MODELLER_WORK_MODES },
    'bottom-left': {
      surface: 'hairline',
      offset: APP_EDGE,
      width: APP_DOCK.width,
      modes: MODELLER_WORK_MODES,
      // The field and its ▾ only: the boards draw no − and +.
      items: [{ type: 'widget', key: 'zoom-field', widget: 'zoom-field', options: { steppers: false } }, 'fit', 'lock'],
    },
  },
};

/**
 * The pill's node tool, placed after the pointer tools when the host passes
 * `addType` — the catalog's `node-tool` (`tool.active` → `add`) with the
 * board's hexagon.
 */
export const MODELLER_NODE_TOOL_ITEM = { key: 'node-tool', icon: 'hexagon', label: 'Node type (N)', after: 'd-tools' } as const;

/**
 * The pill's connect tool, after the node tool when the host passes `connect`
 * — the catalog's `connect-tool` (`tool.active` → `connect`); the label is the
 * host's `connect.label`.
 */
export const MODELLER_CONNECT_TOOL_ITEM = { key: 'connect-tool', icon: 'share', label: 'Connect (C)', before: 'd-history' } as const;

/** `node.type` every lens node is drawn as, whatever type the host gave it (the lens has one look). */
export const MODELLER_LENS_NODE = 'lens.type';
/** `edge.type` of a lens edge with a hidden end: drawn dashed and faint. */
export const MODELLER_LENS_HIDDEN_EDGE = 'lens.hidden';
/** `edge.type` the lens gives an edge from a type to itself: a loop above the circle, clear of the largest one. */
export const MODELLER_LENS_LOOP_EDGE = 'lens.loop';
/** The lens's one node structure: a circle sized by its edges, named under it. */
const LENS_DOT = 'lensDot';
/** The lens's layout id: a force layout that settles before it draws. */
export const MODELLER_LENS_LAYOUT = 'lens-force';

/**
 * The lens (`<ModellerApp variant="lens">`): what a World sees of the models
 * and nothing else.
 *
 * | Part | Lens |
 * |---|---|
 * | `app` | floating, no regions, panels or menus — no pill, chip, rail, minimap or zoom dock |
 * | a type | drawn as `MODELLER_LENS_NODE` whatever its `type`, as Detail › Circles draws one: a circle tinted with its model's `data.hue`, ringed in it, its icon in it (`data.icon`, else the hexagon), `data.label` bold under it, sized by its edges (`degree-size`) |
 * | a hidden type | `data.hidden: true` and no `data.hue`: a `muted` ring, dashed, its icon `muted` |
 * | an edge | labelled with `data.label`, else its type; where labels meet an edge label gives way to a name (shown again on zoom); `type: 'lens.hidden'` (`MODELLER_LENS_HIDDEN_EDGE`) dashed and faint, its label always shown; one from a type to itself drawn as a loop above it (`MODELLER_LENS_LOOP_EDGE`) |
 * | layout | `MODELLER_LENS_LAYOUT`: a d3 force layout that settles before it draws, spread to the box's shape; fit on its end |
 *
 * The host passes every number in `data.label` (`airport · 1,204`); the lens
 * counts nothing.
 */
export const MODELLER_LENS = {
  app: { layout: 'floating' } satisfies AppSpec,
  config: {
    activeLayout: MODELLER_LENS_LAYOUT,
    fitOnLoad: false,
    layers: {
      background: { type: 'pattern', patternType: 'dots', size: 1.5, spacing: 24, alpha: 0.7 },
      [SCHEMA_LAYER]: {
        iconSet: TYPE_ICON_SET,
        nodeStructureTemplates: {
          [LENS_DOT]: { name: LENS_DOT, kind: 'simple', shape: { kind: 'circle', radius: 10 }, slots: { label: true, icon: true } },
        },
        nodeStylingTemplates: {
          [LENS_DOT]: {
            name: LENS_DOT,
            // Detail › Circles' look: the hue as a tint, a ring in the hue, the type's icon in the hue.
            fillLookup: { ...HUE, fallback: 'surface' },
            fillAlpha: 0.16,
            strokeLookup: { ...HUE, fallback: 'muted' },
            strokeWidth: 2.5,
            // The type's own icon (`data.icon`, from the type icon set), else the hexagon.
            icon: { kind: 'named', name: SCHEMA_DEFAULT_ICON, nameBind: 'data.icon', strokeWidth: 2, sizeRatio: 0.6 },
            iconColorLookup: { ...HUE, fallback: 'muted' },
            strokeDashLookup: { bind: 'data.hidden', map: { true: [4, 4] } },
            label: { placement: 'bottom', offsetY: 6, fontSize: 13, fontWeight: 700, colorRole: 'heading' },
          },
        },
        nodeTypes: { [MODELLER_LENS_NODE]: { structure: LENS_DOT, styling: LENS_DOT, bindings: { label: 'data.label' } } },
        edge: { style: { ...BOARD_EDGE_STYLE, labelMinZoom: 0 } },
        edgeTypes: {
          // Its label always shows, even where the lens's label pass hides an edge label: it says why a type is hidden.
          [MODELLER_LENS_HIDDEN_EDGE]: { strokeDashArray: [4, 4], strokeAlpha: 0.45, arrowTargetShape: 'none', labelForceShow: true },
          [MODELLER_LENS_LOOP_EDGE]: {
            arrowTargetShape: 'none',
            shape: {
              pathType: 'loop-curve',
              sourceAnchor: 'center',
              targetAnchor: 'center',
              pathStyleOpts: { side: 'top', baseOffset: 2, radius: 62, width: 14, bulge: 30 },
            },
          },
        },
      },
    },
    behaviours: {
      pan: { enabled: true },
      wheel: { enabled: true },
      theme: { enabled: true, mode: 'system', active: 'default', accent: 'css-var' },
    },
  } as unknown as CanvasConfig,
};
