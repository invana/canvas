import type { LayerData, NodeRecord, EdgeRecord, GroupRecord, AnnotationRecord } from '../data/LayerData';
import type { CanvasEventBus } from '../events/CanvasEventBus';
import type { ReactiveStore } from '../port/types';
import type { CanvasSceneOptions, CanvasView } from './CanvasView';
import type { ToolbarSpec } from './toolbars';
import type { CameraIntent } from '../log/types';

/** Loose option/patch bag for the view's per-instance config. */
type Bag = Record<string, unknown>;
/** Partial camera transform. */
type CameraInput = Partial<{ x: number; y: number; zoom: number }>;

/**
 * `createActions` — the **named, action-typed command API** over the kernel.
 *
 * Every mutation is a discoverable method (not a raw `view.update(recipe, …)`),
 * and each **bakes in its action label** (`'view:layer:setStyle'`, `'view:camera:zoom'`, …),
 * so telemetry, history, and the CRDT op-log all read as intent. View commands go
 * through the one `view.update(recipe, action)` seam; data commands proxy to the
 * target {@link LayerData}.
 *
 * Group by concern: `node / edge / group / annotation / positions` (data) and
 * `layers / behaviours / layouts / camera / selection / hover / viewMode / templates /
 * theme / toolbars` (view).
 *
 * ⚠ **Data actions target the default {@link LayerData} store only.** The
 * injected `layer(id)` accessor (see `createCanvasStore`) **throws** for any id
 * where a *custom* {@link DataSource} was registered via `setSource` — e.g.
 * `@invana/graph`'s `GraphStore`. For those, mutate through the domain store's
 * own API (`store.source(id)` / the layer's methods) instead. Unifying the data
 * actions over the `DataSource` interface is future work — audited and
 * deliberately deferred 2026-08-13 (the contract would need write methods it
 * doesn't carry today).
 */
export function createActions(
  view: ReactiveStore<CanvasView>,
  layer: (id: string) => LayerData,
  events: CanvasEventBus,
) {
  // ── view helper: every command names its action ─────────────────────────────
  const v = (action: string, recipe: (s: CanvasView) => void): void => view.update(recipe, action);
  const mergeInto = (bag: Bag | undefined, patch: Bag): Bag => ({ ...(bag ?? {}), ...patch });
  // ── data helper: emit the GRANULAR taxonomy event (e.g. 'data:node:add') on the
  //    tap — one per action (the per-frame 'data:flush' delta is separate). ─────
  const di = (type: string, layerId: string, ids: readonly string[]): void =>
    events.publish(type, { action: type, layerId, ids }, { kind: 'data', id: layerId });

  return {
    // ── DATA (proxy to the layer's bulk store + an intent record) ─────────────
    node: {
      add: (l: string, n: NodeRecord) => {
        layer(l).addNode(n);
        di('data:node:add', l, [n.id]);
      },
      update: (l: string, id: string, patch: Partial<NodeRecord>) => {
        layer(l).updateNode(id, patch);
        di('data:node:update', l, [id]);
      },
      remove: (l: string, id: string) => {
        layer(l).removeNode(id);
        di('data:node:remove', l, [id]);
      },
      moveTo: (l: string, id: string, x: number, y: number) => {
        layer(l).updateNode(id, { x, y });
        di('data:node:move', l, [id]);
      },
    },
    edge: {
      add: (l: string, e: EdgeRecord) => {
        layer(l).addEdge(e);
        di('data:edge:add', l, [e.id]);
      },
      update: (l: string, id: string, patch: Partial<EdgeRecord>) => {
        layer(l).updateEdge(id, patch);
        di('data:edge:update', l, [id]);
      },
      remove: (l: string, id: string) => {
        layer(l).removeEdge(id);
        di('data:edge:remove', l, [id]);
      },
    },
    group: {
      add: (l: string, g: GroupRecord) => {
        layer(l).addGroup(g);
        di('data:group:add', l, [g.id]);
      },
      update: (l: string, id: string, patch: Partial<GroupRecord>) => {
        layer(l).updateGroup(id, patch);
        di('data:group:update', l, [id]);
      },
      remove: (l: string, id: string) => {
        layer(l).removeGroup(id);
        di('data:group:remove', l, [id]);
      },
    },
    annotation: {
      add: (l: string, a: AnnotationRecord) => {
        layer(l).addAnnotation(a);
        di('data:annotation:add', l, [a.id]);
      },
      update: (l: string, id: string, patch: Partial<AnnotationRecord>) => {
        layer(l).updateAnnotation(id, patch);
        di('data:annotation:update', l, [id]);
      },
      remove: (l: string, id: string) => {
        layer(l).removeAnnotation(id);
        di('data:annotation:remove', l, [id]);
      },
    },
    /** Bulk layout output → node positions (transform-only re-render). */
    positions: {
      apply: (l: string, positions: Iterable<{ id: string; x: number; y: number }>) => {
        const arr = [...positions];
        layer(l).applyPositions(arr);
        di('data:position:apply', l, arr.map((p) => p.id));
      },
    },

    // ── VIEW · layers ─────────────────────────────────────────────────────────
    layers: {
      add: (id: string, opts: Bag) => v('view:layer:add', (s) => void (s.definition.layers[id] = opts)),
      update: (id: string, patch: Bag) =>
        v('view:layer:update', (s) => void (s.definition.layers[id] = mergeInto(s.definition.layers[id], patch))),
      setStyle: (id: string, style: Bag) =>
        v('view:layer:setStyle', (s) => void (s.definition.layers[id] = mergeInto(s.definition.layers[id], { style }))),
      setVisible: (id: string, visible: boolean) =>
        v('view:layer:setVisible', (s) => void (s.definition.layers[id] = mergeInto(s.definition.layers[id], { visible }))),
      remove: (id: string) => v('view:layer:remove', (s) => void delete s.definition.layers[id]),
    },

    // ── VIEW · behaviours ─────────────────────────────────────────────────────
    behaviours: {
      add: (id: string, opts: Bag) => v('view:behaviour:add', (s) => void (s.definition.behaviours[id] = opts)),
      update: (id: string, patch: Bag) =>
        v('view:behaviour:update', (s) => void (s.definition.behaviours[id] = mergeInto(s.definition.behaviours[id], patch))),
      enable: (id: string) =>
        v('view:behaviour:enable', (s) => void (s.definition.behaviours[id] = mergeInto(s.definition.behaviours[id], { enabled: true }))),
      disable: (id: string) =>
        v('view:behaviour:disable', (s) => void (s.definition.behaviours[id] = mergeInto(s.definition.behaviours[id], { enabled: false }))),
      remove: (id: string) => v('view:behaviour:remove', (s) => void delete s.definition.behaviours[id]),
    },

    // ── VIEW · layouts ────────────────────────────────────────────────────────
    layouts: {
      set: (id: string, opts: Bag) => v('view:layout:set', (s) => void (s.definition.layouts[id] = opts)),
      tune: (id: string, patch: Bag) =>
        v('view:layout:tune', (s) => void (s.definition.layouts[id] = mergeInto(s.definition.layouts[id], patch))),
      run: (id: string) => v('view:layout:run', (s) => void (s.definition.activeLayout = id)),
      remove: (id: string) =>
        v('view:layout:remove', (s) => {
          delete s.definition.layouts[id];
          if (s.definition.activeLayout === id) s.definition.activeLayout = null;
        }),
    },

    // ── VIEW · camera (interaction; abstract transform) ───────────────────────
    camera: {
      set: (c: CameraInput) => v('view:camera:set', (s) => void (s.interaction.camera = { ...s.interaction.camera, ...c })),
      pan: (dx: number, dy: number) =>
        v('view:camera:pan', (s) => {
          s.interaction.camera = {
            ...s.interaction.camera,
            x: s.interaction.camera.x + dx,
            y: s.interaction.camera.y + dy,
          };
        }),
      zoom: (factor: number) =>
        v('view:camera:zoom', (s) => void (s.interaction.camera = { ...s.interaction.camera, zoom: s.interaction.camera.zoom * factor })),
      zoomTo: (zoom: number) =>
        v('view:camera:zoomTo', (s) => void (s.interaction.camera = { ...s.interaction.camera, zoom })),
      reset: () => v('view:camera:reset', (s) => void (s.interaction.camera = { x: 0, y: 0, zoom: 1 })),
    },

    // ── VIEW · selection / hover (interaction) ────────────────────────────────
    selection: {
      set: (ids: Iterable<string>) => v('view:selection:set', (s) => void (s.interaction.selection = new Set(ids))),
      add: (ids: Iterable<string>) =>
        v('view:selection:add', (s) => void (s.interaction.selection = new Set([...s.interaction.selection, ...ids]))),
      toggle: (id: string) =>
        v('view:selection:toggle', (s) => {
          const next = new Set(s.interaction.selection);
          if (next.has(id)) next.delete(id);
          else next.add(id);
          s.interaction.selection = next;
        }),
      clear: () => v('view:selection:clear', (s) => void (s.interaction.selection = new Set())),
    },
    hover: {
      set: (id: string) => v('view:hover:set', (s) => void (s.interaction.hover = id)),
      clear: () => v('view:hover:clear', (s) => void (s.interaction.hover = null)),
    },
    /**
     * Paint-order lift, per source. `source` is the id of whatever is asking
     * (a behaviour id) — each owns its own set, so a hover lift and a selection
     * lift coexist and either can be dropped without disturbing the other.
     * The renderer projects the union; see `CanvasView.interaction.raised`.
     */
    raise: {
      set: (source: string, ids: Iterable<string>) =>
        v('view:raise:set', (s) => void (s.interaction.raised = { ...s.interaction.raised, [source]: new Set(ids) })),
      clear: (source: string) =>
        v('view:raise:clear', (s) => {
          if (!(source in s.interaction.raised)) return;
          const next = { ...s.interaction.raised };
          delete next[source];
          s.interaction.raised = next;
        }),
    },

    // ── VIEW · interaction mode (the modeller "tool") ─────────────────────────
    viewMode: {
      /**
       * Switch the active mode. `args`, when given, **replaces** the mode's
       * parameters; omit it to keep the current ones (a tool's node kind
       * survives a trip through Select).
       */
      set: (mode: string, args?: Readonly<Record<string, string>>) =>
        v('view:viewMode:set', (s) => {
          s.interaction.viewMode = mode;
          if (args !== undefined) s.interaction.viewModeArgs = { ...args };
        }),
      /** Shallow-merge `patch` into the mode parameters. */
      setArgs: (patch: Readonly<Record<string, string>>) =>
        v('view:viewMode:setArgs', (s) => void (s.interaction.viewModeArgs = { ...s.interaction.viewModeArgs, ...patch })),
    },

    // ── VIEW · templates (e.g. node templates) ────────────────────────────────
    templates: {
      create: (template: unknown) =>
        v('view:template:create', (s) => void (s.definition.templates = [...s.definition.templates, template])),
      update: (id: string, patch: Bag) =>
        v('view:template:update', (s) => {
          s.definition.templates = s.definition.templates.map((t) =>
            (t as { id?: string }).id === id ? { ...(t as object), ...patch } : t,
          );
        }),
      remove: (id: string) =>
        v('view:template:remove', (s) => void (s.definition.templates = s.definition.templates.filter((t) => (t as { id?: string }).id !== id))),
    },

    // ── VIEW · toolbars (floating chrome over the canvas) ───────────────
    toolbars: {
      /** Add (or replace) the panel `id`. */
      add: (id: string, spec: ToolbarSpec) =>
        v('view:toolbar:add', (s) => void (s.definition.toolbars[id] = spec)),
      /** Shallow-merge `patch` into panel `id` (`items` replaces). No-op when absent. */
      update: (id: string, patch: Partial<ToolbarSpec>) =>
        v('view:toolbar:update', (s) => {
          const cur = s.definition.toolbars[id];
          if (cur) s.definition.toolbars[id] = { ...cur, ...patch };
        }),
      show: (id: string) =>
        v('view:toolbar:show', (s) => {
          const cur = s.definition.toolbars[id];
          if (cur) s.definition.toolbars[id] = { ...cur, visible: true };
        }),
      hide: (id: string) =>
        v('view:toolbar:hide', (s) => {
          const cur = s.definition.toolbars[id];
          if (cur) s.definition.toolbars[id] = { ...cur, visible: false };
        }),
      remove: (id: string) => v('view:toolbar:remove', (s) => void delete s.definition.toolbars[id]),
    },

    // ── VIEW · the pinned set (saved with the board; never moves a node) ─────
    // `edit:*` actions: a person's pin is an undoable step in `Canvas.history`.
    pinned: {
      /** Add `ids` to layer `layerId`'s pinned set. One named step; already-pinned ids are skipped. */
      pin: (layerId: string, ids: readonly string[]) =>
        v('edit:pinned:pin', (s) => {
          const cur = s.definition.pinned[layerId] ?? [];
          const add = ids.filter((id) => !cur.includes(id));
          if (add.length > 0) s.definition.pinned[layerId] = [...cur, ...add];
        }),
      /** Remove `ids` from layer `layerId`'s pinned set. One named step. */
      unpin: (layerId: string, ids: readonly string[]) =>
        v('edit:pinned:unpin', (s) => {
          const cur = s.definition.pinned[layerId];
          if (!cur) return;
          const next = cur.filter((id) => !ids.includes(id));
          if (next.length === cur.length) return;
          if (next.length > 0) s.definition.pinned[layerId] = next;
          else delete s.definition.pinned[layerId];
        }),
      /** Replace layer `layerId`'s pinned set (empty clears it). */
      set: (layerId: string, ids: readonly string[]) =>
        v('edit:pinned:set', (s) => {
          if (ids.length > 0) s.definition.pinned[layerId] = [...new Set(ids)];
          else delete s.definition.pinned[layerId];
        }),
    },

    // ── VIEW · theme ──────────────────────────────────────────────────────────
    theme: {
      set: (patch: Bag) => v('view:theme:set', (s) => void (s.definition.theme = { ...s.definition.theme, ...patch })),
    },

    // ── VIEW · scene (canvas-level definition) ────────────────────────────────
    scene: {
      set: (patch: Partial<CanvasSceneOptions>) =>
        v('view:scene:set', (s) => void (s.definition.canvas = { ...s.definition.canvas, ...patch })),
      setBackground: (backgroundColor: number) =>
        v('view:scene:setBackground', (s) => void (s.definition.canvas = { ...s.definition.canvas, backgroundColor })),
      setZoomLimits: (min: number, max: number) =>
        v('view:scene:setZoomLimits', (s) => void (s.definition.canvas = { ...s.definition.canvas, zoom: { min, max } })),
    },

    // ── RUNTIME · layout run status (observable, NOT synced) ───────────────────
    layoutStatus: {
      begin: (id: string, animate = false) =>
        v('view:layout:status:begin', (s) => void (s.runtime.layout = { running: true, activeId: id, animate, progress: animate ? 0 : null })),
      progress: (progress: number) =>
        v('view:layout:status:progress', (s) => void (s.runtime.layout = { ...s.runtime.layout, progress })),
      end: () =>
        v('view:layout:status:end', (s) => void (s.runtime.layout = { ...s.runtime.layout, running: false, progress: null })),
    },

    // ── RUNTIME · transient overlay message ───────────────────────────────────
    message: {
      show: (text: string) => v('view:message:show', (s) => void (s.runtime.message = text)),
      clear: () => v('view:message:clear', (s) => void (s.runtime.message = null)),
    },

    // ── VIEW · focus (highlight-neighbourhood; O(1) set + mode — §7.1B) ────────
    focus: {
      set: (ids: Iterable<string>, dim = true) =>
        v('view:focus:set', (s) => void (s.interaction.focus = { ids: new Set(ids), dim })),
      clear: () => v('view:focus:clear', (s) => void (s.interaction.focus = null)),
    },

    // ── VIEW · inspect (whose properties are open) ────────────────────────────
    inspect: {
      set: (id: string) => v('view:inspect:set', (s) => void (s.interaction.inspect = id)),
      clear: () => v('view:inspect:clear', (s) => void (s.interaction.inspect = null)),
    },

    // ── VIEW · camera intent (frame the focus / the visible / everything) ─────
    cameraIntent: {
      /** Ask for a framing; the owner performs it once the canvas settles. */
      request: (intent: CameraIntent) =>
        v(
          'view:cameraIntent:request',
          (s) => void (s.interaction.cameraIntent = { intent, seq: (s.interaction.cameraIntent?.seq ?? 0) + 1 }),
        ),
    },

    // ── VIEW · transient pins (drag/resize gesture locks; NOT data `locked`) ───
    transientPins: {
      add: (ids: Iterable<string>) =>
        v('view:transientPins:add', (s) => void (s.interaction.transientPins = new Set([...s.interaction.transientPins, ...ids]))),
      remove: (ids: Iterable<string>) =>
        v('view:transientPins:remove', (s) => {
          const next = new Set(s.interaction.transientPins);
          for (const id of ids) next.delete(id);
          s.interaction.transientPins = next;
        }),
      clear: () => v('view:transientPins:clear', (s) => void (s.interaction.transientPins = new Set())),
    },
  };
}

/** The named, action-typed command API (see {@link createActions}). */
export type CanvasActions = ReturnType<typeof createActions>;
