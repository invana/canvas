import type { Meta, StoryObj } from '@storybook/react-vite';
import { DragPanBehaviour, WheelZoomBehaviour } from '@invana/canvas';
import { DrawEdgeBehaviour, GraphCanvas, GraphLayer, type GraphNode } from '@invana/graph';
import { createContainer, onStoryTeardown } from '../../../div-util';

const meta: Meta = { title: 'graph/Behaviours/DrawEdge/Feedback' };
export default meta;
type Story = StoryObj;

/**
 * **Drag feedback.** Drag from a node onto another: the source and the node
 * under the cursor wear `outlined` (`sourceState` / `targetState`), the line
 * carries a pill naming the edge (`draftLabel`), a tooltip by the cursor says
 * what releasing does (`describeDrop`), and the nodes in the source's own
 * group dim for the whole drag — `canDrop` refuses them, so releasing there
 * cancels.
 *
 * | Option | Here |
 * |---|---|
 * | `sourceState` / `targetState` | `outlined` — a ring in the theme's accent |
 * | `canDrop` | refuses the source's own group (`left` / `right`) |
 * | `draftLabel` | `A → C` |
 * | `describeDrop` | title `C` over `Release to link A to C.` |
 * | `draftStyle.colorRole` | `accent` |
 */
export const FeedbackStory: Story = {
  name: 'Feedback',
  render: () => createContainer({ id: 'graph-draw-edge-feedback' }),

  play: async ({ canvasElement }) => {
    const seed: GraphNode[] = [
      { type: 'node', id: 'a', position: { x: -160, y: -70 }, data: { group: 'left' }, style: { labelText: 'A' } },
      { type: 'node', id: 'b', position: { x: -160, y: 70 }, data: { group: 'left' }, style: { labelText: 'B' } },
      { type: 'node', id: 'c', position: { x: 160, y: -70 }, data: { group: 'right' }, style: { labelText: 'C' } },
      { type: 'node', id: 'd', position: { x: 160, y: 70 }, data: { group: 'right' }, style: { labelText: 'D' } }
    ];
    const container = canvasElement.querySelector<HTMLDivElement>('#graph-draw-edge-feedback')!;
    const canvas = new GraphCanvas();
    onStoryTeardown(() => canvas.destroy());

    const graph = new GraphLayer({ id: 'graph', options: { initData: { nodes: seed, edges: [] } } });
    canvas.layers.add(graph);
    canvas.behaviours.register(new DragPanBehaviour({ id: 'pan' }));
    canvas.behaviours.register(new WheelZoomBehaviour({ id: 'zoom' }));

    const groupOf = (id: string) => (graph.store.getNode(id)?.data as { group?: string } | undefined)?.group;
    let e = 0;
    canvas.behaviours.register(
      new DrawEdgeBehaviour({
        id: 'draw-edge',
        targetLayerId: 'graph',
        sourceState: 'outlined',
        targetState: 'outlined',
        canDrop: (source, target) => groupOf(source) !== groupOf(target),
        draftLabel: (source, target) => `${source.toUpperCase()} → ${target.toUpperCase()}`,
        describeDrop: (source, target) => ({ title: target.toUpperCase(), text: `Release to link ${source.toUpperCase()} to ${target.toUpperCase()}.` }),
        draftStyle: { colorRole: 'accent', width: 2 },
        createEdge: (source, target) => ({ type: 'edge', id: `e${++e}`, source, target })
      })
    );

    await canvas.init({
      container,
      autoResize: true,
      config: {
        layers: {
          graph: {
            node: {
              style: { shape: { kind: 'circle', radius: 26 }, bgFill: 0x334155, bgStrokeColor: 0x94a3b8, bgStrokeWidth: 1.5, labelColor: 0xffffff, labelPlacement: 'center' },
              state: { outlined: { decorations: [{ kind: 'ring', id: 'outline', colorRole: 'accent', color: 0x22c55e, width: 2, gap: 3 }] } }
            },
            edge: { style: { strokeColor: 0x94a3b8, strokeWidth: 2 } }
          }
        },
        behaviours: { pan: { enabled: true }, zoom: { enabled: true }, 'draw-edge': { enabled: true } }
      } as never
    });
    canvas.camera.fitContent(graph.getBounds(), 140);
  }
};
