/**
 * `DragNodeBehaviour` — drag a graph node and (optionally) lock it on release.
 *
 * The lil-gui panel surfaces every constructor option:
 *
 *   - `enabled` toggles the behaviour at runtime via `BehaviourRegistry.setEnabled`.
 *   - `lockOnRelease` flips the post-drag lock. When `true`, the released node
 *     gets `GraphNode.locked = true` and `D3ForceLayout` holds it via `fx/fy`
 *     across future ticks; when `false`, the sim is free to nudge it again.
 *   - `dragCursor` is read at drag-start; changing it remounts the behaviour
 *     so the next gesture picks the new cursor.
 *   - `groupAware` matters only when the dragged node is itself a compound
 *     group. The lesMiserables dataset has no groups — left here for parity.
 *   - `filter` is demoed via a `filterMode` dropdown that maps to a real
 *     predicate (`'all' | 'even-only' | 'odd-only'`); odd-only means only
 *     nodes at odd indices can be grabbed.
 *
 * Locked nodes are visualised through a layer-level `'is-locked'` state
 * (orange stroke + outer halo) toggled in lockstep with the store's
 * `locked` field. A `locked` count + "Unlock all" button live next to the
 * options.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { DragPanBehaviour, WheelZoomBehaviour } from '@invana/canvas';
import {
  DragNodeBehaviour,
  GraphCanvas,
  ColorByBehaviour,
  GraphLayer,
  type DragNodeBehaviourOptions,
  type GraphNode
} from '@invana/graph';
import { D3ForceLayout } from '@invana/graph-layout-d3-force';
import { lesMiserables } from '@invana/graph-datasets';
import GUI from 'lil-gui';
import { createContainer, onStoryTeardown } from '../../div-util';

const meta: Meta = { title: 'graph/Behaviours/DragNode' };
export default meta;
type Story = StoryObj;

export const DragNodeStory: Story = {
  name: 'DragNode',
  render: () => createContainer({ id: 'graph-drag-node' }),

  play: async ({ canvasElement }) => {

    const nodes: GraphNode[] = lesMiserables.nodes.map((n, index) => ({ type: `group-${n.data.group}`,
      id: n.id,
      data: { group: n.data.group, index },
      style: {
        shape: { kind: 'circle', radius: 8 },
        bgStrokeColor: 0xffffff,
        bgStrokeWidth: 1
      }
    }));

    const container = canvasElement.querySelector<HTMLDivElement>('#graph-drag-node')!;
    const canvas = new GraphCanvas();
    onStoryTeardown(() => canvas.destroy());

    const graph = new GraphLayer({
      id: 'graph',
      options: {
        initData: { nodes, edges: lesMiserables.edges },
        node: {
          // Custom layer-level state so a locked node is unmistakable from
          // an unlocked one. The state is toggled in the `node:update`
          // subscriber below whenever `patch.locked` flips.
          state: {
            'is-locked': {
              bgStrokeColor: 0xf97316,
              bgStrokeWidth: 3
            }
          }
        }
      }
    });
    canvas.layers.add(graph);

    canvas.behaviours.register(new DragPanBehaviour({ id: 'pan' }));
    canvas.behaviours.register(new WheelZoomBehaviour({ id: 'zoom' }));

    const forceLayout = new D3ForceLayout({ id: 'force', targetLayerId: 'graph' });
    canvas.layouts.add(forceLayout);

    const canvasOptions = {
      layers: {
        graph: {
          edge: { style: { strokeColor: 0xcbd5e1, strokeWidth: 0.8 } }
        }
      },
      behaviours: {
        pan: { enabled: true },
        zoom: { enabled: true }
      },
      layouts: {
        force: {
          charge: { strength: -150 },
          link: { distance: 55 },
          collide: { radius: 14 },
          center: { x: 0, y: 0 }
        }
      },
      activeLayout: 'force'
    };
    await canvas.init({ container, autoResize: true, config: canvasOptions });

    // Mirror the store's `locked` flag onto the layer's `is-locked` state so
    // a lock gets an orange stroke (and unlock removes it).
    graph.store.events.on('node:update', ({ nodeId, patch }) => {
      if (!('locked' in patch)) return;
      graph.store.setNodeState(nodeId, 'is-locked', patch.locked === true);
    });

    // ─── Behaviour wiring ─────────────────────────────────────────────────
    // The behaviour is rebuilt whenever an option that isn't `enabled` flips,
    // since `DragNodeBehaviourOptions` are read once in the constructor.
    // `enabled` itself routes through `setEnabled` so no remount is needed.
    const settings = {
      enabled: true,
      lockOnRelease: false,
      dragCursor: 'grabbing' as 'grabbing' | 'grab' | 'move' | 'crosshair' | 'none',
      groupAware: true,
      filterMode: 'all' as 'all' | 'even-only' | 'odd-only',
      lockedCount: 0,
      unlockAll: () => {
        for (const n of graph.store.nodes()) {
          if (n.locked) graph.store.setLocked(n.id, false);
        }
      }
    };

    const buildOptions = (): DragNodeBehaviourOptions => {
      const opts: DragNodeBehaviourOptions = {
        id: 'drag-node',
        targetLayerId: 'graph',
        enabled: settings.enabled,
        lockOnRelease: settings.lockOnRelease,
        dragCursor: settings.dragCursor,
        groupAware: settings.groupAware
      };
      if (settings.filterMode === 'even-only') {
        opts.filter = (id: string): boolean => {
          const n = graph.store.getNode(id);
          return ((n?.data as { index?: number } | undefined)?.index ?? 0) % 2 === 0;
        };
      } else if (settings.filterMode === 'odd-only') {
        opts.filter = (id: string): boolean => {
          const n = graph.store.getNode(id);
          return ((n?.data as { index?: number } | undefined)?.index ?? 0) % 2 === 1;
        };
      }
      return opts;
    };

    const remount = (): void => {
      if (canvas.behaviours.has('drag-node')) canvas.behaviours.unregister('drag-node');
      canvas.behaviours.register(new DragNodeBehaviour(buildOptions()));
      // Colour by the community on `data.group` — the dataset carries it, so
      // the story needs no palette of its own.
      canvas.behaviours.register(
        new ColorByBehaviour({ id: 'color', targetLayerId: 'graph', enabled: true, nodeValueKey: 'data.group', colorEdges: false }),
      );
    };
    remount();

    // Keep the `locked` counter in the GUI live.
    graph.store.events.on('node:update', ({ patch }) => {
      if (!('locked' in patch)) return;
      let count = 0;
      for (const n of graph.store.nodes()) if (n.locked) count++;
      settings.lockedCount = count;
      gui.controllersRecursive().forEach((c) => c.updateDisplay());
    });

    // ─── lil-gui ──────────────────────────────────────────────────────────
    const gui = new GUI({ title: 'DragNodeBehaviour' });
    onStoryTeardown(() => gui.destroy());

    gui
      .add(settings, 'enabled')
      .onChange((v: boolean) => canvas.behaviours.setEnabled('drag-node', v));
    gui.add(settings, 'lockOnRelease').onChange(remount);
    gui
      .add(settings, 'dragCursor', ['grabbing', 'grab', 'move', 'crosshair', 'none'])
      .onChange(remount);
    gui.add(settings, 'groupAware').onChange(remount);
    gui
      .add(settings, 'filterMode', ['all', 'even-only', 'odd-only'])
      .onChange(remount);
    gui.add(settings, 'lockedCount').name('locked (count)').disable();
    gui.add(settings, 'unlockAll').name('Unlock all');
  }
};
