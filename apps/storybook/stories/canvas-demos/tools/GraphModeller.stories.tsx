/**
 * Graph **modeller, dressed in the app shell** — a full drawing tool composed as
 * an *arrangement* of `<GraphCanvasApp>` (`bundle={false}`), the modeller
 * counterpart of `apps/visualiser/GraphVisualiser`. It's the proof the app hosts *any* use
 * case: where the visualiser feeds the batteries bundle a read-only graph, this
 * story turns the bundle off and feeds tool-gated drawing behaviours + a
 * `ModellerToolbar` as `children`, with the chrome in the app's header / footer
 * slots instead of floating `<Panel>`s:
 *
 *   - **Header** — the `ModellerToolbar` (`bare`): a brand on the left, the tool
 *     row (Select · Add · Connect · Delete + the Add-tool shape picker · undo/redo
 *     · erase) in the centre, and the light/dark theme toggle on the right.
 *   - **Main** — the `<Canvas>`, filling the shell's content area, carrying the
 *     tool-gated drawing behaviours.
 *   - **Footer** — a live **status bar** (zoom · pan · pointer world-pos) on the
 *     left, and the **per-tool hint** ("Drag a node to move it…") on the right via
 *     the canvas message channel (replacing the standalone modeller's bottom-centre
 *     hint panel).
 *
 * Clicking a single node / edge (Select tool) opens an `ElementViewPanel`
 * (top-right) showing it read-only; its *Edit* — or *Edit node…* / *Edit relationship…* on the
 * right-click menu, or drawing the element — turns it into the editor for its
 * `type` (mirrored to the drawn label via `typeAsLabel`) + key/value properties;
 * edges add a Reverse-direction button. Apply commits an undoable update and
 * goes back to the view. It's driven by a dedicated `ClickInspectBehaviour`,
 * orthogonal to the `ClickSelectBehaviour` used for drag-selection.
 *
 * ### Why the providers + context are lifted
 *
 * `<GraphCanvasApp>` lays out `header` / `main` / `footer` as siblings, but the
 * `<Canvas>` (engine + its `CanvasContext`) lives inside `main`. The header
 * toolbar and footer therefore sit *outside* the `<Canvas>` subtree. The app
 * already lifts the `CanvasContext` / `GraphCanvasContext` for us (fed by its own
 * ready-bridge), so the footer status bar resolves the live engine for free. The
 * header's `ModellerToolbar` and the in-canvas drawing behaviours additionally
 * need the **same** `GraphToolProvider` (active tool + node shape) — so this
 * story passes the app a `wrap` that adds a `GraphToolProvider` *above* the
 * whole app. Undo / Redo need no wiring: every edit (drawing, context menu,
 * inspector) is recorded by the graph store into `canvas.history`, which the
 * header toolbar's `history.*` controls drive.
 */

import { useCallback, useEffect, useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Circle, Square, Diamond, Sun, Moon } from 'lucide-react';
import { BackgroundLayer, GraphLayer, DragPanBehaviour, WheelZoomBehaviour, DragNodeBehaviour, ClickSelectBehaviour, ClickInspectBehaviour, CreateNodeBehaviour, DrawEdgeBehaviour, EraseBehaviour, ParallelEdgeBehaviour, GraphToolProvider, useGraphCanvas, useGraphCanvasUpdate, useTool, useFitContent, useClearGraph, useEntityEditor } from '@invana/canvas-react';
import { CanvasMessageBar, GraphNodeContextMenu, GraphEdgeContextMenu, GraphBackgroundContextMenu, GraphCanvasApp, ModellerToolbar, Panel, ElementViewPanel, editElement, GraphStatusBar, ToolbarControls } from '@invana/canvas-ui';
import type { CanvasConfig } from '@invana/canvas-react';
import type { GraphCanvasAppControlContext, GraphNodeMenuContext, GraphEdgeMenuContext, GraphBackgroundMenuContext, ToolbarControl } from '@invana/canvas-ui';
import { FloatingPanel, type MenuItem } from '@invana/ui';
import type {
  GraphData,
  GraphEdge,
  NodeShapeOptions
} from '@invana/graph';
import type * as graph from '@invana/graph';
import { modellerSeed } from '@invana/graph-datasets/usecase-demos';
import { ThemeProvider, useTheme } from '@invana/themes';

// `selfThemed`: this story pins its own `<ThemeProvider storageKey={null}>`, so the
// preview decorator skips it entirely and the Theme/Variant toolbar leaves it alone.
const meta: Meta = { title: 'canvas-demos/tools/GraphModeller', parameters: { selfThemed: true } };
export default meta;
type Story = StoryObj;

// The starting board — engine-ready as shipped. Seed nodes are deliberately
// untyped: the modeller's inspector is what gives a node its `type`.
const SEED: GraphData = modellerSeed;

/** Node shapes the Add tool can drop, keyed by the picker's option key. */
const SHAPES: Record<string, NodeShapeOptions> = {
  circle: { kind: 'circle', radius: 22 },
  rect: { kind: 'rect', width: 52, height: 36, cornerRadius: 6 },
  diamond: { kind: 'regular-polygon', sides: 4, radius: 26 }
};

// Human labels + icons per shape key — shared by the header's Add-tool shape
// picker and the background context menu's "Add node here" submenu.
const SHAPE_LABELS: Record<string, string> = { circle: 'Circle', rect: 'Rectangle', diamond: 'Diamond' };
const SHAPE_ICONS = { circle: Circle, rect: Square, diamond: Diamond } as const;

/**
 * Group by unordered node pair so edges drawn either way fan apart together.
 * Self-loops (source === target) are excluded — they use loop routing, not
 * the parallel-edge bow.
 */
/** The Element panel, floating top-right while a node or edge is clicked. */
function ModellerElement() {
  const canvas = useGraphCanvas();
  const target = useEntityEditor({}, canvas);
  if (!canvas || !target) return null;
  return (
    <Panel position="top-right" orientation="vertical">
      <FloatingPanel
        title="Element"
        className="w-72"
        onClose={() => canvas.behaviours.get<graph.ClickInspectBehaviour>('click-inspect')?.clear()}
      >
        <ElementViewPanel canvas={canvas} editable typeAsLabel />
      </FloatingPanel>
    </Panel>
  );
}

const undirectedPair = (e: GraphEdge): string | null =>
  e.source === e.target ? null : [e.source, e.target].sort().join('::');

// Per-tool hint copy, pushed to the canvas message channel on a tool switch and
// shown (sticky) in the footer's <CanvasMessageBar>. App-owned text — the
// channel just displays it.
const HINTS: Record<string, string> = {
  select:
    'Drag a node to move it · click a node or edge to edit it · click empty canvas to clear',
  add: 'Click empty canvas to add a node · pick its shape in the toolbar · Esc to exit',
  connect: 'Drag node→node to connect · release on the same node for a self-loop · Esc to exit',
  delete: 'Click a node (removes its edges) or an edge to erase it · Esc to exit'
};

// Serialisable settings by id (same shape as the imperative `canvasOptions`).
// The always-on camera behaviours live here; the tool-gated drawing behaviours
// keep their reactive `enabled={tool === …}` on the children below (config
// can't express a value that tracks React state). Theme-driven colours
// (node/edge stroke, background) come from the patches + `<ThemeSync>`.
const MODELLER_OPTIONS: CanvasConfig = {
  layers: {
    // Theme-driven background colours live only in M_LIGHT/M_DARK (pushed by
    // <ThemeSync>) — not here, or the base config would clobber the resolved
    // theme on mount (the <Canvas> applies config after the ThemeSync effect).
    background: { type: 'pattern', patternType: 'grid' },
    graph: {
      node: {
        style: {
          shape: { kind: 'circle', radius: 22 },
          bgFill: 0x3b82f6,
          bgStrokeWidth: 2,
          labelColor: 0xf8fafc,
          labelFontSize: 13,
          labelPlacement: 'center'
        }
      },
      edge: { style: { strokeWidth: 2 } }
    }
  },
  behaviours: { pan: { enabled: true }, wheel: { enabled: true } }
};

const M_LIGHT: CanvasConfig = {
  layers: {
    background: { backgroundColor: '#f8fafc', color: '#94a3b8' },
    graph: { node: { style: { bgStrokeColor: 0xffffff } }, edge: { style: { strokeColor: 0xcbd5e1 } } }
  }
};
const M_DARK: CanvasConfig = {
  layers: {
    background: { backgroundColor: '#0f172a', color: '#334155' },
    graph: { node: { style: { bgStrokeColor: 0x0f172a } }, edge: { style: { strokeColor: 0x475569 } } }
  }
};

/**
 * Pushes the matching light/dark engine patch whenever the shared `<ThemeProvider>`
 * scheme flips (OS-follow in `system` mode, or the header toggle). Replaces the
 * old OS-only `useSystemTheme` — the engine now tracks the same theme the shell
 * chrome does. Lives inside `<Canvas>` (so it resolves the live engine) and is
 * needed because `bundle={false}` skips `GraphCanvasApp`'s own theme sync.
 */
function ThemeSync() {
  const { isDark } = useTheme();
  const update = useGraphCanvasUpdate();
  useEffect(() => {
    update(isDark ? M_DARK : M_LIGHT);
  }, [isDark, update]);
  return null;
}

/**
 * The drawing toolbar that fills the shell header. `ModellerToolbar` in `bare`
 * mode renders its `Nav*` only (no `<Panel>`). It self-wires from the lifted
 * `GraphToolProvider` (active tool + node shape) — an ancestor of the whole
 * shell — and the canvas's commands (undo / redo / erase), so it stays in
 * lockstep with the in-canvas drawing behaviours.
 */
function HeaderToolbar() {
  return (
    <ModellerToolbar nodeKinds={SHAPE_LABELS} nodeKindIcons={SHAPE_ICONS} />
  );
}

/**
 * Header-right theme toggle — flips the shared `<ThemeProvider>` via the app's
 * control context. The shell classes follow `themeKind` automatically and the
 * in-canvas `<ThemeSync>` repaints the engine; this button only toggles.
 */
function HeaderThemeToggle({ ctx }: { ctx: GraphCanvasAppControlContext }) {
  const items: ToolbarControl[] = [
    {
      type: 'toggle',
      key: 'theme',
      icon: Sun,
      activeIcon: Moon,
      label: 'Switch to dark theme',
      activeLabel: 'Switch to light theme',
      active: ctx.themeKind === 'dark',
      onToggle: ctx.toggleTheme
    },
  ];
  return <ToolbarControls items={items} orientation="horizontal" />;
}

/**
 * The drawing behaviours + inspector + right-click context menus. Lives inside
 * `<Canvas>` (so the behaviours register on the engine) and inside the lifted
 * providers, so it can read the active tool (`useTool`). Every edit is recorded
 * by the graph store, so each is one undoable step. Each behaviour's `enabled` is gated on
 * the active tool — only one is live at a time. The toolbar itself lives in the
 * header; the per-tool hint is pushed to the footer message channel from here.
 */
function DrawingTools() {
  const canvas = useGraphCanvas();
  const { tool, nodeKind, setTool } = useTool();
  const { fitContent } = useFitContent('graph');
  const { clear } = useClearGraph('graph');

  // Surface the active tool's guidance on the canvas message channel — sticky
  // (no timeout), so the footer always shows the current tool's hint. Replaces
  // the standalone modeller's always-on bottom-centre hint panel.
  useEffect(() => {
    canvas.showMessage(HINTS[tool] ?? '');
  }, [tool, canvas]);

  // The Add tool's createNode factory is captured once by the behaviour; read
  // the live shape + a running counter through refs so it stays current.
  const nodeKindRef = useRef(nodeKind);
  nodeKindRef.current = nodeKind;
  const seqRef = useRef(SEED.nodes.length);
  // Separate counter for context-menu-created nodes/edges (distinct `cm-` prefix
  // so ids never collide with the Add tool's `n-` ids).
  const cmSeqRef = useRef(0);

  // ─── Context-menu item builders ────────────────────────────────────────────
  // One per target, consumed by the `<Graph*ContextMenu>` rendered below. Each
  // action is a single engine call: structural edits (add / delete) are one
  // titled `applyDelta` — the store records it (cascading incident edges), so
  // the toolbar's Undo / Redo reverse it. Lock and reverse are direct store sugar
  // (`setLocked` / `reverseEdge`). The right-clicked `id` and the live `canvas`
  // arrive on each builder's `ctx`.

  // Add a fresh node at `pos`, as one undoable entry. `shapeKey` picks the drawn
  // shape (defaults to the layer's circle); `fromId` links it from an existing
  // node, in the same entry.
  const addNodeAt = useCallback(
    (pos: { x: number; y: number }, opts?: { shapeKey?: string; fromId?: string }): void => {
      const { shapeKey, fromId } = opts ?? {};
      const n = (cmSeqRef.current += 1);
      const stamp = Date.now().toString(36);
      const newId = `cm-n-${n}-${stamp}`;
      const shape = shapeKey ? SHAPES[shapeKey] : undefined;
      canvas.layers.get<graph.GraphLayer>('graph')?.store.applyDelta(
        {
          added: {
            nodes: [{ type: 'node', id: newId, position: pos, style: { labelText: `N${n}`, ...(shape ? { shape } : {}) } }],
            edges: fromId ? [{ type: 'edge', id: `cm-e-${n}-${stamp}`, source: fromId, target: newId }] : []
          }
        },
        { title: 'add node' }
      );
    },
    [canvas],
  );

  const nodeItems = useCallback(
    ({ id, canvas }: GraphNodeMenuContext): MenuItem[] => {
      const layer = canvas.layers.get<graph.GraphLayer>('graph');
      if (!layer) return [];
      const store = layer.store;
      return [
        {
          id: 'edit',
          label: 'Edit node…',
          // arm Select so the inspector + drag are live
          onClick: () => {
            setTool('select');
            editElement(canvas, { kind: 'node', id });
          }
        },
        {
          id: 'lock',
          label: store.isLocked(id) ? 'Unlock position' : 'Lock position',
          onClick: () => store.setLocked(id, !store.isLocked(id))
        },
        {
          id: 'add-connected',
          label: 'Add connected node',
          onClick: () => {
            const origin = store.getNode(id)?.position ?? { x: 0, y: 0 };
            addNodeAt({ x: origin.x + 90, y: origin.y + 70 }, { fromId: id });
          }
        },
        {
          id: 'delete',
          label: 'Delete node',
          shortcut: '⌫',
          onClick: () => store.applyDelta({ removed: { nodeIds: [id] } }, { title: 'delete node' })
        },
      ];
    },
    [setTool, addNodeAt],
  );

  const edgeItems = useCallback(
    ({ id, canvas }: GraphEdgeMenuContext): MenuItem[] => {
      const layer = canvas.layers.get<graph.GraphLayer>('graph');
      if (!layer) return [];
      const store = layer.store;
      return [
        {
          id: 'edit',
          label: 'Edit relationship…',
          // arm Select so the inspector is live
          onClick: () => {
            setTool('select');
            editElement(canvas, { kind: 'edge', id });
          }
        },
        { id: 'reverse', label: 'Reverse direction', onClick: () => store.reverseEdge(id) },
        {
          id: 'delete',
          label: 'Delete edge',
          shortcut: '⌫',
          onClick: () => store.applyDelta({ removed: { edgeIds: [id] } }, { title: 'delete edge' })
        },
      ];
    },
    [setTool],
  );

  const backgroundItems = useCallback(
    ({ world, canvas }: GraphBackgroundMenuContext): MenuItem[] => {
      const layer = canvas.layers.get<graph.GraphLayer>('graph');
      if (!layer) return [];
      return [
        // One "Add <shape>" entry per available shape — selecting one drops that
        // shape at the right-clicked world point. (The design-kit's NestedMenu
        // submenu opens on hover with a slide-in gap and no hover bridge, which
        // collapses unreliably inside this floating overlay — so the shapes live
        // as flat top-level items rather than under a hover submenu.)
        ...Object.keys(SHAPES).map((key) => ({
          id: `add-${key}`,
          type: 'node',
          label: `Add ${SHAPE_LABELS[key]?.toLowerCase() ?? key}`,
          icon: SHAPE_ICONS[key as keyof typeof SHAPE_ICONS],
          onClick: () => addNodeAt({ x: world.x, y: world.y }, { shapeKey: key })
        })),
        { id: 'fit', label: 'Fit to content', onClick: () => fitContent() },
        { id: 'clear', label: 'Clear all', onClick: () => clear() },
      ];
    },
    [addNodeAt, fitContent, clear],
  );

  return (
    <>
      {/* Mode-gated — only `enabled` flips; nothing remounts. */}
      <DragNodeBehaviour targetLayerId="graph" enabled={tool === 'select'} />
      <ClickSelectBehaviour targetLayerId="graph" enabled={tool === 'select'} multiple={false} />
      {/* Click target for the Element panel — a dedicated behaviour so
          the editor follows the last-clicked node/edge regardless of the
          (multi-)selection ClickSelect maintains for dragging. */}
      <ClickInspectBehaviour targetLayerId="graph" enabled={tool === 'select'} />
      <CreateNodeBehaviour
        targetLayerId="graph"
        enabled={tool === 'add'}
        createNode={(world) => {
          const n = (seqRef.current += 1);
          return { type: 'node',
            id: `n-${n}-${Date.now().toString(36)}`,
            position: world,
            style: { shape: SHAPES[nodeKindRef.current] ?? SHAPES.circle, labelText: String(n) }
          };
        }}
        onNodeCreate={(n) => canvas && editElement(canvas, { kind: 'node', id: n.id }, { isNew: true })}
      />
      <DrawEdgeBehaviour
        targetLayerId="graph"
        enabled={tool === 'connect'}
        allowSelfLoop
        onEdgeCreate={(e) => canvas && editElement(canvas, { kind: 'edge', id: e.id }, { isNew: true })}
      />
      <EraseBehaviour targetLayerId="graph" enabled={tool === 'delete'} />
      {/* Fan out edges that share a node pair (drawn either direction). */}
      <ParallelEdgeBehaviour targetLayerId="graph" spacing={18} groupBy={undirectedPair} />

      {/* Click a node/edge (Select tool) → its properties, read-only; *Edit* →
          its `type` (shown as the drawn label in modelling) + key/value
          properties; edges add a reverse-direction button. `typeAsLabel` mirrors
          the type to the label for both. Reads the click-inspect target above. */}
      <ModellerElement />

      {/* Right-click menus — one component per target, each owning its own
          behaviour + overlay + dismissal. Builders defined above (they need the
          tool hook, so they live here rather than in `Modeller`). */}
      <GraphNodeContextMenu items={nodeItems} />
      <GraphEdgeContextMenu items={edgeItems} />
      <GraphBackgroundContextMenu items={backgroundItems} />
    </>
  );
}

function ModellerApp() {
  // The whole modeller is `<GraphCanvasApp bundle={false}>` + the right `wrap` and
  // children: the app lifts CanvasContext / GraphCanvasContext (fed by its own
  // ready-bridge) for us, so this story only supplies the modeller-specific
  // pieces. `bundle={false}` means MODELLER_OPTIONS is used as-is (no batteries
  // bundle merged) and the graph is composed entirely from these children.
  return (
    // The app reads light/dark from a host `<ThemeProvider>` via `useTheme()` and
    // throws without one. This story deliberately **pins** its own with
    // `storageKey={null}`, so the header's theme toggle owns the mode and the
    // Storybook toolbar doesn't move it — every other story inherits the single
    // provider the toolbar drives (`.storybook/preview.tsx`).
    <ThemeProvider storageKey={null}>
      <GraphCanvasApp
        data={SEED}
        bundle={false}
        config={MODELLER_OPTIONS}
        // Lift the active tool ABOVE the app so the header toolbar (a sibling of
        // <Canvas>) shares it with the in-canvas drawing behaviours.
        // GraphToolProvider owns no engine (pure state). The footer hint rides the
        // engine itself (Canvas.showMessage) — no provider.
        wrap={(app) => <GraphToolProvider>{app}</GraphToolProvider>}
        // Header / footer slots are rendered only once the engine is live, so they
        // need no `canvas ? … : null` gate. `title` fills the default header-left brand.
        header={{
          title: 'Graph Modeller',
          center: <HeaderToolbar />,
          right: (ctx) => <HeaderThemeToggle ctx={ctx} />
        }}
        footer={{
          left: <GraphStatusBar />,
          // Shows the active tool's hint (pushed via Canvas.showMessage from
          // <DrawingTools>); updates as the tool changes.
          right: <CanvasMessageBar />
        }}
      >
        {/* Minimal children register the classes by id; MODELLER_OPTIONS holds all
            settings. Node/edge stroke + background colours track the shared theme
            via <ThemeSync> (theme-agnostic engine). */}
        <BackgroundLayer id="background" />
        <GraphLayer id="graph" data={SEED} />
        {/* Light/dark follow — external colour patches through update(). */}
        <ThemeSync />

        <DragPanBehaviour id="pan" />
        <WheelZoomBehaviour id="wheel" />

        <DrawingTools />
      </GraphCanvasApp>
    </ThemeProvider>
  );
}

export const GraphModellerStory: Story = {
  name: 'GraphModeller',
  render: () => <ModellerApp />
};
