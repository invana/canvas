/**
 * The graph domain's {@link CanvasCommand}s — registered on every
 * `GraphCanvas`'s `commands` registry at construction, so a saved toolbar
 * can switch the selection mode, route edges and clear the graph with no app
 * code.
 *
 * | Name | Args | Kind |
 * |---|---|---|
 * | `select.mode` | `{ modes?, labels?, value }` — `modes` maps mode → behaviour id (`''` = no behaviour) | choice |
 * | `graph.edgeType` | `{ layerId?, types?, value }` (default `'graph'`, {@link DEFAULT_EDGE_TYPES}) | choice |
 * | `graph.clear` | `{ layerId? }` (default `'graph'`) | button — one undoable `'clear'` entry in `canvas.history` |
 * | `graph.redraw` | `{ layerId? }` (default `'graph'`) | button — re-project the layer |
 * | `graph.typeVisible` | `{ layerId?, kind, type }` — `kind` is `'node'` or `'edge'` | toggle — active while the type is drawn; one undoable `edit:type-visibility` write of the layer's `hiddenTypes` |
 * | `graph.erase` | `{ layerId?, clickSelectId? }` (default `'graph'` / `'click-select'`) | button — deletes the click-selection when there is one (active), else clears the layer via `graph.clear`; undoable |
 * | `clipboard.cut` / `.copy` / `.paste` / `.delete` | `{ layerId?, clickSelectId? }` | button — over the layer's `GraphClipboard` and the click-selection; undoable |
 * | `layout.activate` | `{ value }` | choice — overrides the engine's so the facade's auto-run is the only run |
 * | `layout.preset` | `{ value, overrides? }` | choice — `GraphCanvas.applyLayoutPreset`; a preset whose layout isn't registered, or whose `maxNodes` the board exceeds, is offered disabled with the reason |
 * | `layout.presetRun` | — | button — *Run again*: `GraphCanvas.runLayoutPreset` |
 * | `tool.active` | `{ tools?, value }` — the modeller tool = `view.interaction.viewMode` | choice; also a per-tool toggle (active while the mode is `args.value`) |
 * | `tool.nodeKind` | `{ kinds?, value }` — `viewModeArgs.nodeKind`; `kinds` maps key → label | choice, enabled while the tool is `add` |
 * | `graph.hide` | `{ layerId?, clickSelectId?, target? }` | button — hides the target element, else the selected nodes and edges, in one undoable entry |
 * | `graph.hideType` | `{ layerId?, target }` | button — hides every element of the target's kind and type, in one undoable entry |
 * | `graph.focus` | `{ layerId?, clickSelectId?, target?, zoom? }` | button — centres on the target node, else the first selected one, zooming to at least `zoom` (default `2`) |
 * | `graph.selectEnds` | `{ layerId?, clickSelectId?, target }` | button — selects the target edge's two nodes |
 * | `graph.copyId` | `{ target }` | button — copies the target's id to the system clipboard |
 * | `graph.pin` | `{ layerId?, clickSelectId?, target? }` | toggle — pins the target node, else the selected nodes, else the hovered node (all pinned → unpins them), in the board's pinned set (`view.definition.pinned`); one undoable `edit:pinned:*` step; never moves or locks a node; active while the target is pinned |
 * | `graph.fitPinned` | `{ layerId?, padding? }` | button — fits the camera to the pinned nodes present in the data; enabled while any is |
 * | `graph.pinnedCount` | `{ layerId? }` | value — `n` pinned nodes present in the data as text, `null` when none; a rail badge reads it; `GraphCanvas` re-reads it when the count moves |
 * | `graph.onlyPinned` | `{ layerId? }` | toggle — dims every node that is not pinned (the `dimmed` state); off restores them |
 * | `graph.hiddenCount` | `{ layerId? }` | value — `n` elements hidden one by one as text, `null` when none; the hidden chip reads it; `GraphCanvas` re-reads it when the count moves |
 * | `graph.showAll` | `{ layerId? }` | button — shows every element hidden one by one, in one undoable entry; enabled while any is hidden |
 * | `select.clear` | `{ clickSelectId? }` | button — clears the click-selection; enabled while there is one |
 * | `graph.filter` | `{ layerId?, filter?, rules?, mode?, match? }` — `filter` replaces the layer's whole; the others patch it | button — one undoable `edit:filter:rules` write of the layer's `filter` option (rules on node fields; the rest dimmed or hidden) |
 * | `graph.filterMode` | `{ layerId?, value }` — `'dim'` or `'hide'` | choice — what the filter does to the nodes that do not match; one undoable `edit:filter:mode` step |
 * | `graph.filterCount` | `{ layerId? }` | value — `"4 of 10"` (matched of the nodes drawn apart from the filter), `null` with no rules; `GraphCanvas` re-reads it when the result moves |
 * | `graph.filterClear` | `{ layerId? }` | button — removes every rule (keeps the mode), one undoable `edit:filter:clear` step; enabled while any rule exists |
 * | `graph.collapseAll` | `{ layerId? }` | button — collapses every expanded group frame, in one batch, then re-runs the active layout; enabled while any group is expanded |
 * | `graph.expandAll` | `{ layerId? }` | button — expands every collapsed group frame (its document `collapsed` state too), in one batch, then re-runs the active layout; enabled while any group is collapsed |
 *
 * The clipboard a command uses is the owning `GraphCanvas`'s, per layer
 * ({@link GraphEditAccess}) — so saved Cut / Paste controls work on every graph
 * canvas, with no provider mounted. Undo / redo are the engine's
 * `history.undo` / `history.redo` over `canvas.history`, which every graph
 * layer's store records into.
 *
 * A right-click menu adds `args.target` — what was right-clicked
 * ({@link CommandTarget}) — to every command it runs; a command reading it falls
 * back to the selection when there is none (⌘K, a toolbar).
 *
 * Names are public API (`namespace.verb`): renaming one breaks saved panels.
 */

import type { Canvas, CanvasCommand, CommandArgSpec, CommandOption, CommandRegistry, EngineCommandMap } from '@invana/canvas';

import { GraphClipboard } from '../clipboard/GraphClipboard';
import type { GraphLayer } from '../layer/GraphLayer';
import type { ClickSelectBehaviour } from '../behaviours/ClickSelectBehaviour';
import { COLLAPSED_STATE, type EdgePathType } from '../layer/types';
import type { FilterMode, FilterRule, GraphFilter } from '../filter/types';
import { elementName, elementsTitle, filterTitle, namesOrCount } from './stepTitles';
import {
  clearGraphLayer,
  copySelection,
  cutSelection,
  deleteSelection,
  edgePathType,
  pasteAndSelect,
  selectedElementIds,
  setEdgePathType,
} from './graphActions';
import type { LayoutPresetSpec } from './layoutPresets';
import { resolveSelectMode, selectModePatch } from './selectMode';

/**
 * Default path types an edge-type picker offers, in display order — the three
 * common routing styles plus the rounded / smooth orthogonal variants.
 */
export const DEFAULT_EDGE_TYPES: readonly EdgePathType[] = ['straight', 'orth', 'bezier', 'rounded', 'smooth'];

/** Human labels for the built-in {@link EdgePathType} values. */
export const DEFAULT_EDGE_TYPE_LABELS: Record<string, string> = {
  straight: 'Straight',
  orth: 'Orthogonal',
  bezier: 'Curved',
  quadratic: 'Quadratic',
  rounded: 'Rounded',
  smooth: 'Smooth',
  manhattan: 'Manhattan',
  'bump-radial': 'Bump (radial)',
  'bump-horizontal': 'Bump (horizontal)',
  'bump-vertical': 'Bump (vertical)',
  'step-radial': 'Step (radial)',
  bundle: 'Bundled',
  spline: 'Spline',
};

/**
 * One line under an edge type in a picker — what it draws, in the board's
 * words. A type left out shows its label alone.
 */
const EDGE_TYPE_DESCRIPTIONS: Record<string, string> = {
  straight: 'The shortest line',
  orth: 'Right angles, for dense boards',
  bezier: 'Parallel edges fan apart',
  rounded: 'Right angles with soft corners',
};

/** Default `select.mode` modes: click needs no behaviour; brush / lasso enable theirs. */
const DEFAULT_SELECT_MODES: Record<string, string> = { click: '', brush: 'brush-select', lasso: 'lasso-select' };
const DEFAULT_SELECT_LABELS: Record<string, string> = {
  click: 'Click select',
  brush: 'Brush select',
  lasso: 'Lasso select',
};
/** Icon names (the UI kit's registry) for the default modes / edge types. */
const SELECT_ICONS: Record<string, string> = { click: 'pointer', brush: 'select-box', lasso: 'lasso' };

/** Read a field off a JSON `args` bag, or `undefined`. */
function arg<T>(args: unknown, key: string): T | undefined {
  return args && typeof args === 'object' ? ((args as Record<string, unknown>)[key] as T | undefined) : undefined;
}

/** The graph layer a command targets (`args.layerId`, else `defaultLayerId`). */
function graphLayer(canvas: Canvas, args: unknown, defaultLayerId = 'graph'): GraphLayer | undefined {
  return canvas.layers.get<GraphLayer>(arg<string>(args, 'layerId') ?? defaultLayerId);
}

/** `{ layerId? }` — the graph layer a command targets, described with its default. */
function layerArg(defaultLayerId: string): Record<string, CommandArgSpec> {
  return { layerId: { kind: 'layer', label: 'Layer', default: defaultLayerId } };
}
/** `{ layerId? }` with the usual default, `'graph'`. */
const LAYER_ARG = layerArg('graph');

/** `{ layerId?, clickSelectId? }` — `graph.erase`'s and the `clipboard.*` args. */
function selectionArgs(defaultLayerId: string): Readonly<Record<string, CommandArgSpec>> {
  return {
    ...layerArg(defaultLayerId),
    clickSelectId: { kind: 'behaviour', label: 'Selection', default: 'click-select', description: 'The click-select behaviour to read' },
  };
}

/** The ids of `layer`'s group frames in `role` (`'expanded'` / `'collapsed'`), in store order. */
function groupsIn(layer: GraphLayer | undefined, role: 'expanded' | 'collapsed'): string[] {
  if (!layer) return [];
  const ids: string[] = [];
  for (const n of layer.store.nodes()) if (layer.getGroupRole(n.id) === role) ids.push(n.id);
  return ids;
}

/**
 * Collapse (`true`) or expand (`false`) every group frame of `layer` that is
 * not already so — the same write `CollapseExpandBehaviour`'s toggle makes (the
 * runtime `collapsed` state; opening also strips a document `states:
 * ['collapsed']`), in one batch — then re-run the active layout once the
 * frames have re-projected, so the board closes up round the new sizes.
 */
function setGroupsCollapsed(canvas: Canvas, layer: GraphLayer | undefined, collapse: boolean): void {
  if (!layer) return;
  const ids = groupsIn(layer, collapse ? 'expanded' : 'collapsed');
  if (ids.length === 0) return;
  // Armed before the write: a synchronous store flushes inside the batch.
  const off = layer.events.on('data:changed', () => {
    off();
    void canvas.runActiveLayout();
  });
  const store = layer.store;
  store.batch(() => {
    for (const id of ids) {
      store.setNodeState(id, COLLAPSED_STATE, collapse);
      const states = store.getNode(id)?.states;
      if (!collapse && states?.includes(COLLAPSED_STATE)) {
        store.updateNode(id, { states: states.filter((s) => s !== COLLAPSED_STATE) });
      }
    }
  });
}

/** Every modeller tool, in toolbar order, with its default label + icon name. */
const TOOL_OPTIONS: Record<string, CommandOption> = {
  select: { value: 'select', label: 'Select', icon: 'pointer' },
  add: { value: 'add', label: 'Add node', icon: 'plus' },
  connect: { value: 'connect', label: 'Connect', icon: 'spline' },
  delete: { value: 'delete', label: 'Delete', icon: 'eraser' },
};

/** The live interaction slice (mode + mode args). */
const interaction = (canvas: Canvas) => canvas.store.view.getState().interaction;

/** The click-select behaviour's current selection (`args.clickSelectId`, default `'click-select'`). */
const clickSelection = (canvas: Canvas, args: unknown) =>
  selectedElementIds(canvas, arg<string>(args, 'clickSelectId') ?? 'click-select');

/** The menu target in `args`, if a menu ran the command. */
const targetOf = (args: unknown): CommandTarget | undefined => arg<CommandTarget>(args, 'target');

/** The click-select behaviour a command reads. */
const clickSelect = (canvas: Canvas, args: unknown) =>
  canvas.behaviours.get<ClickSelectBehaviour>(arg<string>(args, 'clickSelectId') ?? 'click-select');

/** The target's own element, else the selection: the nodes and edges a command acts on. */
function targetElements(canvas: Canvas, args: unknown): { nodeIds: readonly string[]; edgeIds: readonly string[] } {
  const t = targetOf(args);
  if (t?.kind === 'node' && t.id) return { nodeIds: [t.id], edgeIds: [] };
  if (t?.kind === 'edge' && t.id) return { nodeIds: [], edgeIds: [t.id] };
  if (t?.kind === 'selection') return { nodeIds: t.nodeIds ?? [], edgeIds: t.edgeIds ?? [] };
  return clickSelection(canvas, args);
}

/** The menu target's kind and type, when it names one element. */
const targetType = (args: unknown): { kind: 'node' | 'edge'; type: string } | null => {
  const t = targetOf(args);
  return (t?.kind === 'node' || t?.kind === 'edge') && t.type ? { kind: t.kind, type: t.type } : null;
};

/** A layer's filter with its defaults filled in (an empty one when unset). */
function currentFilter(layer: GraphLayer): GraphFilter {
  const f = layer.filter;
  return { mode: f?.mode ?? 'dim', match: f?.match ?? 'all', rules: f?.rules ?? [] };
}

/**
 * Write `filter` as the layer's option — whole, so the layer's `setOptions`
 * (which gets the patch, not the merged option) sees every key — as one
 * undoable step named `action`.
 */
function writeFilter(canvas: Canvas, layer: GraphLayer, filter: GraphFilter, action: FilterAction): void {
  const title =
    action === 'edit:filter:mode' ? `Filter: ${filter.mode === 'hide' ? 'hide' : 'dim'} the rest` : filterTitle(filter);
  canvas.history.group({ title }, () => canvas.update({ layers: { [layer.id]: { filter: jsonClone(filter) } } }, action));
}

/**
 * The undo step a filter write is named as. Distinct per kind of change: the
 * history merges consecutive edits *of the same action* made close together
 * (a slider drag), and a mode switch must never fold into a rule edit.
 */
type FilterAction = 'edit:filter:rules' | 'edit:filter:mode' | 'edit:filter:clear';

/** A plain-JSON copy (the definition must not share arrays with the caller). */
function jsonClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

/**
 * The nodes each layer's `graph.onlyPinned` has dimmed — kept so turning it off
 * clears exactly those, and a later pin or unpin can bring them up to date.
 */
const onlyPinnedDimmed = new WeakMap<GraphLayer, Set<string>>();

/** The owner `graph.onlyPinned` holds its `dimmed` states as. */
const ONLY_PINNED_OWNER = { owner: 'only-pinned' } as const;

/** Dim every unpinned node of `layer` (`on`), or clear what `onlyPinned` dimmed. */
function applyOnlyPinned(canvas: Canvas, layer: GraphLayer, on: boolean): void {
  const store = layer.store;
  const had = onlyPinnedDimmed.get(layer) ?? new Set<string>();
  const want = new Set<string>();
  const pinned = pinnedSet(canvas, layer);
  if (on) for (const n of store.nodes()) if (!pinned.has(n.id)) want.add(n.id);
  store.batch(() => {
    // Held as owner `only-pinned`, so a focus or a filter clearing its own dim leaves these.
    for (const id of had) if (!want.has(id) && store.hasNode(id)) store.internal.setNodeState(id, 'dimmed', false, ONLY_PINNED_OWNER);
    for (const id of want) if (!had.has(id)) store.internal.setNodeState(id, 'dimmed', true, ONLY_PINNED_OWNER);
  });
  if (on) onlyPinnedDimmed.set(layer, want);
  else onlyPinnedDimmed.delete(layer);
}

/**
 * The nodes `graph.pin` acts on: the target's own node, else the selection, else
 * the hovered node (so *P* pins what the pointer is over when nothing is selected).
 */
function pinTargets(canvas: Canvas, args: unknown, layer: GraphLayer | undefined): readonly string[] {
  const { nodeIds } = targetElements(canvas, args);
  if (nodeIds.length > 0 || targetOf(args)) return nodeIds;
  const hover = interaction(canvas).hover;
  return hover && layer?.store.hasNode(hover) ? [hover] : [];
}

/** The layer's entry in the board's pinned set, present in the data or not. */
const pinnedSet = (canvas: Canvas, layer: GraphLayer): ReadonlySet<string> =>
  new Set(canvas.store.view.getState().definition.pinned?.[layer.id] ?? []);

/** The ids of the layer's pinned nodes that are in the data, in set order. */
export const pinnedNodeIds = (canvas: Canvas, layer: GraphLayer): string[] =>
  [...pinnedSet(canvas, layer)].filter((id) => layer.store.hasNode(id));

/** How many nodes and edges are hidden one by one — a hidden *type* is the legend's, not counted. */
export const hiddenElementCount = (layer: GraphLayer): number =>
  layer.store.hiddenNodeCount() + [...layer.store.hiddenEdges()].length;

/**
 * The `graph.erase` command body: delete the click-selection (one undoable
 * entry), or clear the layer when nothing is selected — through the
 * registry's `graph.clear` (aimed at the same layer), so an override applies.
 * Carries no palette metadata — {@link registerGraphEditCommands} adds it.
 *
 * @param defaultLayerId The layer when `args.layerId` is absent. Default `'graph'`.
 */
export function eraseCommand(defaultLayerId = 'graph'): CanvasCommand<Canvas> {
  return {
    label: 'Erase',
    args: selectionArgs(defaultLayerId),
    isEnabled: (canvas, args) => graphLayer(canvas, args, defaultLayerId) !== undefined,
    isActive: (canvas, args) => {
      const { nodeIds, edgeIds } = clickSelection(canvas, args);
      return nodeIds.length + edgeIds.length > 0;
    },
    run: (canvas, args) => {
      const layer = graphLayer(canvas, args, defaultLayerId);
      if (!layer) return;
      const { nodeIds, edgeIds } = clickSelection(canvas, args);
      if (nodeIds.length + edgeIds.length === 0) {
        // Name the layer: whichever `graph.clear` is live may default to another.
        canvas.commands.run('graph.clear', { ...(args && typeof args === 'object' ? args : {}), layerId: layer.id });
        return;
      }
      new GraphClipboard(layer.store).delete(nodeIds, edgeIds);
    },
  };
}

/**
 * What a right-click menu was opened on, added as `args.target` to every
 * command it runs: the empty canvas, one node or edge, or a selection.
 */
export interface CommandTarget {
  kind: 'canvas' | 'node' | 'edge' | 'selection';
  /** The node or edge id. */
  id?: string;
  /** The node or edge type. */
  type?: string;
  /** The selection's nodes. */
  nodeIds?: readonly string[];
  /** The selection's edges. */
  edgeIds?: readonly string[];
  /** Where the pointer was, in world coordinates. */
  world?: { x: number; y: number };
  /** Where the pointer was, in screen coordinates (relative to the canvas). */
  screen?: { x: number; y: number };
}

/** `{ layerId? }` args (default `'graph'`). */
type LayerArgs = { layerId?: string } | undefined;
/** Args of a command that acts on a menu's target, else the selection. */
type TargetArgs = { layerId?: string; clickSelectId?: string; target?: CommandTarget } | undefined;
/** `{ layerId?, clickSelectId? }` args — a command over the click-selection of a layer. */
type SelectionArgs = { layerId?: string; clickSelectId?: string } | undefined;

/**
 * The graph commands and their `args` — the command map `GraphCanvas.commands`
 * is typed with (over {@link GraphCanvasCommandMap}). Keys match the table above.
 */
export interface GraphCommandMap {
  'select.mode': { value?: string; modes?: Record<string, string>; labels?: Record<string, string> } | undefined;
  'graph.edgeType': { layerId?: string; types?: string[]; value?: string } | undefined;
  'graph.clear': LayerArgs;
  'graph.redraw': LayerArgs;
  'graph.typeVisible': { layerId?: string; kind: 'node' | 'edge'; type: string } | undefined;
  'graph.erase': SelectionArgs;
  'clipboard.cut': SelectionArgs;
  'clipboard.copy': SelectionArgs;
  'clipboard.paste': SelectionArgs;
  'clipboard.delete': SelectionArgs;
  'tool.active': { value?: string; tools?: string[] } | undefined;
  'tool.nodeKind': { value?: string; kinds?: Record<string, string> } | undefined;
  'layout.activate': { value?: string } | undefined;
  'layout.preset': { value?: string; overrides?: Record<string, string> } | undefined;
  'layout.presetRun': undefined;
  'graph.hide': TargetArgs;
  'graph.hideType': TargetArgs;
  'graph.focus': (TargetArgs & { zoom?: number }) | undefined;
  'graph.selectEnds': TargetArgs;
  'graph.copyId': TargetArgs;
  'graph.pin': TargetArgs;
  'graph.fitPinned': { layerId?: string; padding?: number } | undefined;
  'graph.onlyPinned': LayerArgs;
  'graph.pinnedCount': LayerArgs;
  'graph.hiddenCount': LayerArgs;
  'graph.showAll': LayerArgs;
  'select.clear': { clickSelectId?: string } | undefined;
  'graph.collapseAll': LayerArgs;
  'graph.expandAll': LayerArgs;
  'graph.filter':
    | { layerId?: string; filter?: GraphFilter; rules?: readonly FilterRule[]; mode?: FilterMode; match?: 'all' | 'any' }
    | undefined;
  'graph.filterMode': { layerId?: string; value?: FilterMode } | undefined;
  'graph.filterCount': LayerArgs;
  'graph.filterClear': LayerArgs;
}

/**
 * Every command a `GraphCanvas` holds: the engine's, with the graph's
 * override (`layout.activate`) replacing its.
 */
export type GraphCanvasCommandMap = Omit<EngineCommandMap, keyof GraphCommandMap> & GraphCommandMap;

/**
 * How the graph commands reach the per-layer edit state their canvas owns —
 * `GraphCanvas.clipboard`.
 */
export interface GraphEditAccess {
  /** The `GraphClipboard` over graph layer `layerId`'s store, or `null`. */
  clipboard(layerId: string): GraphClipboard | null;
}

/** How the preset commands reach their canvas's presets — `GraphCanvas`. */
export interface GraphLayoutPresetAccess {
  layoutPresets(): readonly LayoutPresetSpec[];
  applyLayoutPreset(id: string, overrides?: Readonly<Record<string, string>>): void;
  runLayoutPreset(): Promise<void>;
}

/** The click-select behaviour id a command reads (`args.clickSelectId`, default `'click-select'`). */
const clickSelectIdOf = (args: unknown): string => arg<string>(args, 'clickSelectId') ?? 'click-select';

/**
 * The commands over the per-layer clipboard, and the undoable `graph.clear` /
 * `graph.erase` — with their palette metadata. Bodies are the
 * shared `graphActions` functions, the same ones canvas-react's hooks call.
 * Every one honours `args.layerId`, falling back to `defaultLayerId`.
 */
function editCommands(access: GraphEditAccess, defaultLayerId = 'graph'): EditCommands {
  /** The graph layer id a command targets (`args.layerId`, else `defaultLayerId`). */
  const layerIdOf = (args: unknown): string => arg<string>(args, 'layerId') ?? defaultLayerId;
  const clipboardArgs = selectionArgs(defaultLayerId);
  const hasSelection = (canvas: Canvas, args: unknown) => {
    const { nodeIds, edgeIds } = clickSelection(canvas, args);
    return nodeIds.length + edgeIds.length > 0;
  };
  /** A clipboard command: enabled while its clipboard exists and `when` holds. */
  const clipboardCommand = (
    label: string,
    when: (canvas: Canvas, args: unknown, clipboard: GraphClipboard) => boolean,
    run: (canvas: Canvas, clipboard: GraphClipboard, clickSelectId: string) => void,
  ): CanvasCommand<Canvas> => ({
    label,
    args: clipboardArgs,
    isEnabled: (canvas, args) => {
      const clipboard = access.clipboard(layerIdOf(args));
      return clipboard !== null && when(canvas, args, clipboard);
    },
    run: (canvas, args) => {
      const clipboard = access.clipboard(layerIdOf(args));
      if (clipboard) run(canvas, clipboard, clickSelectIdOf(args));
    },
  });
  const commands: EditCommands = {
    'graph.clear': {
      label: 'Clear canvas',
      args: layerArg(defaultLayerId),
      isEnabled: (canvas, args) => graphLayer(canvas, args, defaultLayerId) !== undefined,
      run: (canvas, args) => clearGraphLayer(canvas, layerIdOf(args)),
    },
    'graph.erase': eraseCommand(defaultLayerId),
    'clipboard.cut': clipboardCommand('Cut', (c, a) => hasSelection(c, a), (c, cb, sel) => cutSelection(c, cb, sel)),
    'clipboard.copy': clipboardCommand('Copy', (c, a) => hasSelection(c, a), (c, cb, sel) => copySelection(c, cb, sel)),
    'clipboard.paste': clipboardCommand('Paste', (_c, _a, cb) => cb.hasContent, (c, cb, sel) => pasteAndSelect(c, cb, sel)),
    'clipboard.delete': clipboardCommand('Delete', (c, a) => hasSelection(c, a), (c, cb, sel) => deleteSelection(c, cb, sel)),
  };
  for (const name of Object.keys(commands) as EditCommandName[]) commands[name] = { ...GRAPH_META[name], ...commands[name] } as never;
  return commands;
}

const selectModes = (args: unknown) => arg<Record<string, string>>(args, 'modes') ?? DEFAULT_SELECT_MODES;

/** The graph commands that don't touch the per-layer edit state. */
type StatelessGraphCommands = {
  [K in Exclude<keyof GraphCommandMap, keyof EditCommands | PresetCommandName>]: CanvasCommand<Canvas, GraphCommandMap[K]>;
};
/** The preset commands — over the canvas's presets, see {@link GraphLayoutPresetAccess}. */
type PresetCommandName = 'layout.preset' | 'layout.presetRun';
/** The graph commands over the per-layer clipboard — see {@link registerGraphEditCommands}. */
export type EditCommandName =
  | 'graph.clear'
  | 'graph.erase'
  | 'clipboard.cut'
  | 'clipboard.copy'
  | 'clipboard.paste'
  | 'clipboard.delete';
/** The graph commands over the per-layer clipboard ({@link editCommands}). */
type EditCommands = {
  [K in EditCommandName]: CanvasCommand<Canvas, GraphCommandMap[K]>;
};

const GRAPH_COMMANDS: StatelessGraphCommands = {
  'select.mode': {
    label: 'Select',
    args: {
      value: { kind: 'string', label: 'Mode', pick: true },
      modes: { kind: 'json', label: 'Modes', default: DEFAULT_SELECT_MODES, description: 'Mode → behaviour id' },
      labels: { kind: 'json', label: 'Labels', default: DEFAULT_SELECT_LABELS, description: 'Mode → label' },
    },
    // The first mode whose behaviour is enabled, else the behaviour-less mode
    // (`click`), else the first — `resolveSelectMode`, shared with `useSelectMode`.
    // Reads the live behaviours (the hook reads the definition).
    value: (canvas, args) => resolveSelectMode(selectModes(args), (id) => !!canvas.behaviours.get(id)?.enabled),
    options: (_canvas, args) => {
      const labels = arg<Record<string, string>>(args, 'labels') ?? DEFAULT_SELECT_LABELS;
      return Object.keys(selectModes(args)).map((mode): CommandOption => ({
        value: mode,
        label: labels[mode] ?? mode,
        ...(SELECT_ICONS[mode] ? { icon: SELECT_ICONS[mode] } : {}),
      }));
    },
    // Through `canvas.update`, so the definition and the behaviours move together.
    run: (canvas, args) => {
      const next = arg<string>(args, 'value');
      if (next === undefined) return;
      canvas.update({ behaviours: selectModePatch(selectModes(args), next) });
    },
  },
  'graph.edgeType': {
    label: 'Edges',
    args: {
      ...LAYER_ARG,
      value: { kind: 'string', label: 'Edge type', pick: true },
      types: { kind: 'strings', label: 'Types', default: DEFAULT_EDGE_TYPES },
    },
    value: (canvas, args) => {
      const layer = graphLayer(canvas, args);
      if (!layer) return null;
      const types = arg<string[]>(args, 'types') ?? DEFAULT_EDGE_TYPES;
      return edgePathType(layer) ?? types[0] ?? null;
    },
    options: (_canvas, args) =>
      (arg<string[]>(args, 'types') ?? DEFAULT_EDGE_TYPES).map((t) => ({
        value: t,
        label: DEFAULT_EDGE_TYPE_LABELS[t] ?? t,
        icon: `edge-${t}`,
        ...(EDGE_TYPE_DESCRIPTIONS[t] ? { description: EDGE_TYPE_DESCRIPTIONS[t] } : {}),
      })),
    isEnabled: (canvas, args) => graphLayer(canvas, args) !== undefined,
    run: (canvas, args) => {
      const layer = graphLayer(canvas, args);
      const next = arg<string>(args, 'value');
      if (!layer || !next) return;
      // Shared with `useEdgeType`. The layer's `style:changed` is bridged to
      // `commands.invalidate()` by `GraphCanvas`, so bound controls re-read.
      setEdgePathType(layer, next);
    },
  },
  'graph.typeVisible': {
    label: 'Show type',
    args: {
      ...LAYER_ARG,
      kind: { kind: 'enum', label: 'Kind', options: [{ value: 'node', label: 'Node' }, { value: 'edge', label: 'Relationship' }], required: true },
      type: { kind: 'string', label: 'Type', required: true },
    },
    isEnabled: (canvas, args) => graphLayer(canvas, args) !== undefined && !!arg<string>(args, 'type'),
    isActive: (canvas, args) => {
      const layer = graphLayer(canvas, args);
      const kind = arg<'node' | 'edge'>(args, 'kind') ?? 'node';
      const type = arg<string>(args, 'type');
      return !!layer && !!type && !layer.hiddenTypes[kind].includes(type);
    },
    run: (canvas, args) => {
      const layer = graphLayer(canvas, args);
      const kind = arg<'node' | 'edge'>(args, 'kind') ?? 'node';
      const type = arg<string>(args, 'type');
      if (!layer || !type) return;
      const hidden = layer.hiddenTypes;
      hidden[kind] = hidden[kind].includes(type) ? hidden[kind].filter((t) => t !== type) : [...hidden[kind], type];
      const hiding = hidden[kind].includes(type);
      canvas.history.group({ title: `${hiding ? 'Hid' : 'Showed'} type ${type}` }, () =>
        canvas.update({ layers: { [layer.id]: { hiddenTypes: hidden } } }, 'edit:type-visibility'),
      );
    },
  },
  'graph.redraw': {
    label: 'Redraw',
    args: LAYER_ARG,
    isEnabled: (canvas, args) => graphLayer(canvas, args) !== undefined,
    run: (canvas, args) => graphLayer(canvas, args)?.redraw(),
  },
  // The modeller tool lives in the view store, so these re-read on every mode
  // write with no `invalidate()`. Behaviours follow it through their `modes`.
  'tool.active': {
    label: 'Tool',
    args: {
      value: { kind: 'enum', label: 'Tool', pick: true, options: Object.values(TOOL_OPTIONS) },
      tools: { kind: 'strings', label: 'Tools', default: Object.keys(TOOL_OPTIONS), description: 'Tools the picker offers, in order' },
    },
    value: (canvas) => interaction(canvas).viewMode,
    // As a toggle item (`args: { value: 'add' }`): pressed while that tool is on.
    isActive: (canvas, args) => interaction(canvas).viewMode === arg<string>(args, 'value'),
    // `args.tools` narrows / reorders the offered tools.
    options: (_canvas, args) => {
      const tools = arg<string[]>(args, 'tools') ?? Object.keys(TOOL_OPTIONS);
      return tools.filter((t) => t in TOOL_OPTIONS).map((t) => TOOL_OPTIONS[t]!);
    },
    run: (canvas, args) => {
      const value = arg<string>(args, 'value');
      if (value) canvas.store.actions.viewMode.set(value);
    },
  },
  'tool.nodeKind': {
    label: 'Shape',
    args: {
      value: { kind: 'string', label: 'Shape', pick: true },
      kinds: { kind: 'json', label: 'Shapes', description: 'Shape key → label' },
    },
    value: (canvas) => interaction(canvas).viewModeArgs.nodeKind ?? null,
    // `args.kinds` (key → label) lists the shapes; without it, only the current one.
    options: (canvas, args) => {
      const kinds = arg<Record<string, string>>(args, 'kinds');
      if (kinds) return Object.entries(kinds).map(([value, label]) => ({ value, label }));
      const current = interaction(canvas).viewModeArgs.nodeKind;
      return current ? [{ value: current, label: current }] : [];
    },
    isEnabled: (canvas) => interaction(canvas).viewMode === 'add',
    run: (canvas, args) => {
      const value = arg<string>(args, 'value');
      if (value) canvas.store.actions.viewMode.setArgs({ nodeKind: value });
    },
  },
  'graph.hide': {
    label: 'Hide',
    args: LAYER_ARG,
    isEnabled: (canvas, args) => {
      const { nodeIds, edgeIds } = targetElements(canvas, args);
      return graphLayer(canvas, args) !== undefined && nodeIds.length + edgeIds.length > 0;
    },
    run: (canvas, args) => {
      const store = graphLayer(canvas, args)?.store;
      if (!store) return;
      const { nodeIds, edgeIds } = targetElements(canvas, args);
      // One undoable step, however many were hidden, named for them.
      store.batch(
        () => {
          for (const id of nodeIds) store.setNodeHidden(id, true);
          for (const id of edgeIds) store.setEdgeHidden(id, true);
        },
        { title: elementsTitle('Hid', store, nodeIds, edgeIds) },
      );
    },
  },
  'graph.hideType': {
    label: 'Hide every one of its type',
    args: LAYER_ARG,
    isEnabled: (canvas, args) => graphLayer(canvas, args) !== undefined && targetType(args) !== null,
    run: (canvas, args) => {
      const store = graphLayer(canvas, args)?.store;
      const t = targetType(args);
      if (!store || !t) return;
      // One undoable step, however many share the type.
      store.batch(
        () => {
          if (t.kind === 'node') {
            for (const n of store.nodes()) if (String(n.type) === t.type) store.setNodeHidden(n.id, true);
          } else {
            for (const e of store.edges()) if (String(e.type) === t.type) store.setEdgeHidden(e.id, true);
          }
        },
        { title: `Hid every ${t.type}` },
      );
    },
  },
  'graph.focus': {
    label: 'Centre on it',
    args: { ...LAYER_ARG, zoom: { kind: 'number', label: 'Zoom at least', default: 2 } },
    isEnabled: (canvas, args) => graphLayer(canvas, args) !== undefined && targetElements(canvas, args).nodeIds.length > 0,
    run: (canvas, args) => {
      const id = targetElements(canvas, args).nodeIds[0];
      if (id) graphLayer(canvas, args)?.focusNode(id, { zoom: arg<number>(args, 'zoom') ?? 2 });
    },
  },
  'graph.selectEnds': {
    label: 'Select its two nodes',
    args: LAYER_ARG,
    isEnabled: (canvas, args) => targetOf(args)?.kind === 'edge' && graphLayer(canvas, args) !== undefined,
    run: (canvas, args) => {
      const id = targetOf(args)?.id;
      const e = id ? graphLayer(canvas, args)?.store.getEdge(id) : undefined;
      if (e) clickSelect(canvas, args)?.selectMultiple([{ id: e.source }, { id: e.target }]);
    },
  },
  'graph.copyId': {
    label: 'Copy id',
    isEnabled: (_canvas, args) => !!targetOf(args)?.id,
    run: (_canvas, args) => {
      const id = targetOf(args)?.id;
      if (id) void globalThis.navigator?.clipboard?.writeText(id);
    },
  },
  'graph.pin': {
    label: 'Pin',
    args: LAYER_ARG,
    isEnabled: (canvas, args) => {
      const layer = graphLayer(canvas, args);
      return layer !== undefined && pinTargets(canvas, args, layer).length > 0;
    },
    isActive: (canvas, args) => {
      const layer = graphLayer(canvas, args);
      const nodeIds = pinTargets(canvas, args, layer);
      if (!layer || nodeIds.length === 0) return false;
      const pinned = pinnedSet(canvas, layer);
      return nodeIds.every((id) => pinned.has(id));
    },
    run: (canvas, args) => {
      const layer = graphLayer(canvas, args);
      if (!layer) return;
      const nodeIds = pinTargets(canvas, args, layer);
      if (nodeIds.length === 0) return;
      const pinned = pinnedSet(canvas, layer);
      const unpin = nodeIds.every((id) => pinned.has(id));
      const names = namesOrCount(nodeIds.map((id) => elementName(layer.store, 'node', id)), 'node');
      canvas.history.group({ title: `${unpin ? 'Unpinned' : 'Pinned'} ${names}` }, () => {
        if (unpin) canvas.store.actions.pinned.unpin(layer.id, nodeIds);
        else canvas.store.actions.pinned.pin(layer.id, nodeIds);
      });
      if (onlyPinnedDimmed.has(layer)) applyOnlyPinned(canvas, layer, true);
    },
  },
  'graph.pinnedCount': {
    label: 'Pinned nodes',
    args: LAYER_ARG,
    value: (canvas, args) => {
      const layer = graphLayer(canvas, args);
      const n = layer ? pinnedNodeIds(canvas, layer).length : 0;
      return n > 0 ? String(n) : null;
    },
    run: () => {},
  },
  'graph.hiddenCount': {
    label: 'Hidden elements',
    args: LAYER_ARG,
    value: (canvas, args) => {
      const layer = graphLayer(canvas, args);
      const n = layer ? hiddenElementCount(layer) : 0;
      return n > 0 ? String(n) : null;
    },
    run: () => {},
  },
  'graph.showAll': {
    label: 'Show all',
    args: LAYER_ARG,
    isEnabled: (canvas, args) => {
      const layer = graphLayer(canvas, args);
      return !!layer && hiddenElementCount(layer) > 0;
    },
    run: (canvas, args) => {
      const store = graphLayer(canvas, args)?.store;
      if (!store) return;
      const nodeIds = [...store.hiddenNodes()];
      const edgeIds = [...store.hiddenEdges()];
      store.batch(
        () => {
          store.showNodes(nodeIds);
          store.setEdgesHidden(edgeIds, false);
        },
        { title: elementsTitle('Showed', store, nodeIds, edgeIds) },
      );
    },
  },
  'graph.collapseAll': {
    label: 'Collapse all groups',
    args: LAYER_ARG,
    isEnabled: (canvas, args) => groupsIn(graphLayer(canvas, args), 'expanded').length > 0,
    run: (canvas, args) => setGroupsCollapsed(canvas, graphLayer(canvas, args), true),
  },
  'graph.expandAll': {
    label: 'Expand all groups',
    args: LAYER_ARG,
    isEnabled: (canvas, args) => groupsIn(graphLayer(canvas, args), 'collapsed').length > 0,
    run: (canvas, args) => setGroupsCollapsed(canvas, graphLayer(canvas, args), false),
  },
  'graph.fitPinned': {
    label: 'Show all pinned',
    args: { ...LAYER_ARG, padding: { kind: 'number', label: 'Padding', default: 80 } },
    isEnabled: (canvas, args) => {
      const layer = graphLayer(canvas, args);
      return !!layer && pinnedNodeIds(canvas, layer).length > 0;
    },
    run: (canvas, args) => {
      const layer = graphLayer(canvas, args);
      const ids = layer ? pinnedNodeIds(canvas, layer) : [];
      if (layer && ids.length > 0) canvas.camera.fitContent(layer.getBounds({ ids }), arg<number>(args, 'padding') ?? 80);
    },
  },
  'graph.filter': {
    label: 'Filter',
    args: {
      ...LAYER_ARG,
      filter: { kind: 'json', label: 'Filter', description: 'The whole filter: { mode, match, rules }' },
      rules: { kind: 'json', label: 'Rules', description: 'Replace the rules: [{ id, type?, field, op, value }]' },
    },
    isEnabled: (canvas, args) => graphLayer(canvas, args) !== undefined,
    run: (canvas, args) => {
      const layer = graphLayer(canvas, args);
      if (!layer) return;
      const whole = arg<GraphFilter>(args, 'filter');
      const base = whole ?? currentFilter(layer);
      const next: GraphFilter = {
        mode: arg<FilterMode>(args, 'mode') ?? base.mode ?? 'dim',
        match: arg<'all' | 'any'>(args, 'match') ?? base.match ?? 'all',
        rules: [...(arg<readonly FilterRule[]>(args, 'rules') ?? base.rules)],
      };
      writeFilter(canvas, layer, next, next.mode !== base.mode && arg(args, 'rules') === undefined && !whole ? 'edit:filter:mode' : 'edit:filter:rules');
    },
  },
  'graph.filterMode': {
    label: 'Filter mode',
    args: {
      ...LAYER_ARG,
      value: {
        kind: 'enum',
        label: 'Mode',
        pick: true,
        options: [
          { value: 'dim', label: 'Dim' },
          { value: 'hide', label: 'Hide' },
        ],
      },
    },
    value: (canvas, args) => {
      const layer = graphLayer(canvas, args);
      return layer ? (layer.filter?.mode ?? 'dim') : null;
    },
    options: () => [
      { value: 'dim', label: 'Dim', description: 'The nodes that do not match are dimmed' },
      { value: 'hide', label: 'Hide', description: 'The nodes that do not match are hidden' },
    ],
    isEnabled: (canvas, args) => graphLayer(canvas, args) !== undefined,
    run: (canvas, args) => {
      const layer = graphLayer(canvas, args);
      const value = arg<FilterMode>(args, 'value');
      if (!layer || (value !== 'dim' && value !== 'hide')) return;
      const cur = currentFilter(layer);
      if ((cur.mode ?? 'dim') === value) return;
      writeFilter(canvas, layer, { ...cur, mode: value }, 'edit:filter:mode');
    },
  },
  'graph.filterCount': {
    label: 'Filter matches',
    args: LAYER_ARG,
    value: (canvas, args) => {
      const result = graphLayer(canvas, args)?.filterResult;
      return result ? `${result.matched.toLocaleString()} of ${result.total.toLocaleString()}` : null;
    },
    run: () => {},
  },
  'graph.filterClear': {
    label: 'Clear filter',
    args: LAYER_ARG,
    isEnabled: (canvas, args) => {
      const layer = graphLayer(canvas, args);
      return !!layer && (layer.filter?.rules.length ?? 0) > 0;
    },
    run: (canvas, args) => {
      const layer = graphLayer(canvas, args);
      if (!layer || (layer.filter?.rules.length ?? 0) === 0) return;
      writeFilter(canvas, layer, { ...currentFilter(layer), rules: [] }, 'edit:filter:clear');
    },
  },
  'graph.onlyPinned': {
    label: 'Only pinned',
    args: LAYER_ARG,
    isEnabled: (canvas, args) => graphLayer(canvas, args) !== undefined,
    isActive: (canvas, args) => {
      const layer = graphLayer(canvas, args);
      return !!layer && onlyPinnedDimmed.has(layer);
    },
    run: (canvas, args) => {
      const layer = graphLayer(canvas, args);
      if (layer) applyOnlyPinned(canvas, layer, !onlyPinnedDimmed.has(layer));
    },
  },
  'select.clear': {
    label: 'Clear selection',
    isEnabled: (canvas, args) => {
      const { nodeIds, edgeIds } = clickSelection(canvas, args);
      return nodeIds.length + edgeIds.length > 0;
    },
    run: (canvas, args) => clickSelect(canvas, args)?.clearSelection(),
  },
  'layout.activate': {
    label: 'Layout',
    args: { value: { kind: 'layout', label: 'Layout', pick: true } },
    value: (canvas) => canvas.store.view.getState().definition.activeLayout,
    options: (canvas) => canvas.layouts.list().map((l) => ({ value: l.id, label: l.id })),
    isEnabled: (canvas) => canvas.layouts.list().length > 0,
    // `GraphCanvas.update` re-wires and runs `activeLayout` itself.
    run: (canvas, args) => {
      const id = arg<string>(args, 'value');
      if (id && canvas.layouts.has(id)) canvas.update({ activeLayout: id });
    },
  },
};

/** Palette / menu metadata per graph command (`CanvasCommand.category` / `.keywords`). */
const GRAPH_META: { [K in keyof GraphCommandMap]: Pick<CanvasCommand<Canvas>, 'category' | 'keywords'> } = {
  'select.mode': { category: 'Selection', keywords: ['brush', 'lasso', 'click'] },
  'graph.edgeType': { category: 'View', keywords: ['routing', 'curved', 'straight', 'orthogonal'] },
  'graph.clear': { category: 'Edit', keywords: ['empty', 'remove all', 'reset'] },
  'graph.redraw': { category: 'View', keywords: ['refresh', 'repaint'] },
  'graph.typeVisible': { category: 'View', keywords: ['hide type', 'show type', 'legend', 'filter'] },
  'graph.erase': { category: 'Edit', keywords: ['delete', 'remove'] },
  'clipboard.cut': { category: 'Edit' },
  'clipboard.copy': { category: 'Edit', keywords: ['duplicate'] },
  'clipboard.paste': { category: 'Edit', keywords: ['insert'] },
  'clipboard.delete': { category: 'Edit', keywords: ['remove', 'erase'] },
  'tool.active': { category: 'Tools', keywords: ['select', 'add', 'connect', 'delete', 'mode'] },
  'tool.nodeKind': { category: 'Tools', keywords: ['shape'] },
  'layout.activate': { category: 'Layout', keywords: ['switch layout'] },
  'layout.preset': { category: 'Layout', keywords: ['network', 'tree', 'flow', 'radial', 'preset'] },
  'layout.presetRun': { category: 'Layout', keywords: ['run again', 'relayout'] },
  'graph.hide': { category: 'View', keywords: ['hide'] },
  'graph.hideType': { category: 'View', keywords: ['hide type', 'filter'] },
  'graph.focus': { category: 'View', keywords: ['centre', 'center', 'zoom to'] },
  'graph.selectEnds': { category: 'Selection', keywords: ['source', 'target', 'endpoints'] },
  'graph.copyId': { category: 'Edit', keywords: ['copy id'] },
  'graph.pin': { category: 'View', keywords: ['pin', 'unpin', 'keep'] },
  'graph.fitPinned': { category: 'Camera', keywords: ['show all pinned', 'frame pinned'] },
  'graph.pinnedCount': { category: 'View', keywords: ['pinned count'] },
  'graph.hiddenCount': { category: 'View', keywords: ['hidden count'] },
  'graph.showAll': { category: 'View', keywords: ['show all', 'unhide', 'reveal hidden'] },
  'graph.onlyPinned': { category: 'View', keywords: ['dim', 'focus on pinned'] },
  'select.clear': { category: 'Selection', keywords: ['deselect', 'none'] },
  'graph.collapseAll': { category: 'View', keywords: ['collapse', 'fold', 'groups', 'frames'] },
  'graph.expandAll': { category: 'View', keywords: ['expand', 'unfold', 'groups', 'frames'] },
  'graph.filter': { category: 'View', keywords: ['filter', 'rule', 'where', 'dim', 'hide'] },
  'graph.filterMode': { category: 'View', keywords: ['filter', 'dim', 'hide'] },
  'graph.filterCount': { category: 'View', keywords: ['filter', 'match count'] },
  'graph.filterClear': { category: 'View', keywords: ['filter', 'clear rules', 'reset filter'] },
};

/**
 * Register every graph command on `registry` (overriding same-named engine
 * built-ins), with the clipboard commands over `access`.
 */
export function registerGraphCommands(
  registry: CommandRegistry<Canvas>,
  access: GraphEditAccess & GraphLayoutPresetAccess,
): void {
  for (const [name, command] of Object.entries(GRAPH_COMMANDS)) {
    registry.register(name, { ...GRAPH_META[name as keyof GraphCommandMap], ...command });
  }
  for (const [name, command] of Object.entries(presetCommands(access))) {
    registry.register(name, { ...GRAPH_META[name as keyof GraphCommandMap], ...command });
  }
  registerGraphEditCommands(registry, access);
}

/**
 * The preset picker's options: one per preset, disabled — with the reason as
 * its `description` — when its layout isn't registered, or the layout's target
 * layer has more nodes than the preset's `maxNodes`.
 */
export function layoutPresetOptions(canvas: Canvas, presets: readonly LayoutPresetSpec[]): CommandOption[] {
  return presets.map((p) => {
    const option: CommandOption = { value: p.id, label: p.label, icon: `layout-${p.id}` };
    const layout = canvas.layouts.get(p.layoutId);
    if (!layout) return { ...option, disabled: true, description: `Needs the \`${p.layoutId}\` layout` };
    const target = layout.targetLayerId ? canvas.layers.get<GraphLayer>(layout.targetLayerId) : undefined;
    const count = target?.store?.nodeCount() ?? 0;
    if (p.maxNodes !== undefined && count > p.maxNodes) {
      return {
        ...option,
        disabled: true,
        description: `Draws up to ${p.maxNodes.toLocaleString()} nodes · this board has ${count.toLocaleString()}`,
      };
    }
    return option;
  });
}

function presetCommands(access: GraphLayoutPresetAccess): Record<PresetCommandName, CanvasCommand<Canvas>> {
  return {
    'layout.preset': {
      label: 'Layout preset',
      args: {
        value: { kind: 'string', label: 'Preset', pick: true },
        overrides: { kind: 'json', label: 'Options', description: 'Option key → value, over the preset\'s defaults' },
      },
      value: (canvas) => canvas.store.view.getState().definition.layoutPreset?.id ?? null,
      options: (canvas) => layoutPresetOptions(canvas, access.layoutPresets()),
      isEnabled: () => access.layoutPresets().length > 0,
      run: (canvas, args) => {
        const id = arg<string>(args, 'value');
        if (!id) return;
        if (layoutPresetOptions(canvas, access.layoutPresets()).find((o) => o.value === id)?.disabled) return;
        access.applyLayoutPreset(id, arg<Record<string, string>>(args, 'overrides') ?? {});
      },
    },
    'layout.presetRun': {
      label: 'Run again',
      isEnabled: (canvas) => canvas.store.view.getState().definition.activeLayout !== null,
      run: () => access.runLayoutPreset(),
    },
  };
}

/** Options for {@link registerGraphEditCommands}. */
export interface RegisterGraphEditCommandsOptions {
  /** The layer a command targets when `args.layerId` is absent (and its described default). Default `'graph'`. */
  layerId?: string;
  /** Register only these (default: all of {@link EditCommandName}). */
  only?: readonly EditCommandName[];
}

/**
 * Register the clipboard commands (`clipboard.*`, `graph.clear`,
 * `graph.erase`) over `access`, with the same args, bodies and palette
 * metadata `GraphCanvas` registers — so an override (canvas-react's
 * `GraphClipboardProvider`) can't drift from the built-ins. Each honours `args.layerId`, falling back to `opts.layerId`; an
 * override covering one layer delegates the others through `access`.
 *
 * Registrations stack over same-named ones. Returns a disposer that removes
 * exactly these, restoring whatever was underneath.
 */
export function registerGraphEditCommands(
  registry: CommandRegistry<Canvas>,
  access: GraphEditAccess,
  opts: RegisterGraphEditCommandsOptions = {},
): () => void {
  const commands = editCommands(access, opts.layerId ?? 'graph');
  const names = opts.only ?? (Object.keys(commands) as EditCommandName[]);
  const offs = names.map((name) => registry.register(name, commands[name] as CanvasCommand<Canvas>));
  return () => {
    for (const off of offs) off();
  };
}
