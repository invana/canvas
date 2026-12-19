import type { Meta, StoryObj } from '@storybook/react-vite';
import { DragPanBehaviour, WheelZoomBehaviour } from '@invana/canvas';
import { DrawEdgeBehaviour, GraphCanvas, GraphLayer, type GraphNode } from '@invana/graph';
import GUI from 'lil-gui';
import { createContainer, onStoryTeardown } from '../../../div-util';

const meta: Meta = { title: 'graph/Behaviours/DrawEdge/Pending' };
export default meta;
type Story = StoryObj;

/**
 * **A pending line.** `setPending({ source, target, label })` keeps a dashed
 * line between two nodes after the drop — its pill, both ends outlined — until
 * `setPending(null)`: what a host's form is about while it is open. Here a drop
 * makes no edge; it keeps the line instead, and *Clear* (the panel) removes it,
 * as a form's Cancel or Save would. It opens with `a → c` pending.
 */
export const PendingStory: Story = {
  name: 'Pending',
  render: () => createContainer({ id: 'graph-draw-edge-pending' }),

  play: async ({ canvasElement }) => {
    const seed: GraphNode[] = [
      { type: 'node', id: 'a', position: { x: -160, y: -70 }, style: { labelText: 'A' } },
      { type: 'node', id: 'b', position: { x: -160, y: 70 }, style: { labelText: 'B' } },
      { type: 'node', id: 'c', position: { x: 160, y: -70 }, style: { labelText: 'C' } },
      { type: 'node', id: 'd', position: { x: 160, y: 70 }, style: { labelText: 'D' } }
    ];
    const container = canvasElement.querySelector<HTMLDivElement>('#graph-draw-edge-pending')!;
    const canvas = new GraphCanvas();
    onStoryTeardown(() => canvas.destroy());

    const graph = new GraphLayer({ id: 'graph', options: { initData: { nodes: seed, edges: [] } } });
    canvas.layers.add(graph);
    canvas.behaviours.register(new DragPanBehaviour({ id: 'pan' }));
    canvas.behaviours.register(new WheelZoomBehaviour({ id: 'zoom' }));

    const draw: DrawEdgeBehaviour = new DrawEdgeBehaviour({
      id: 'draw-edge',
      targetLayerId: 'graph',
      sourceState: 'outlined',
      targetState: 'outlined',
      draftLabel: (source, target) => `≡ ${source} = ${target}`,
      draftStyle: { colorRole: 'accent', width: 2 },
      // The drop makes no edge: it keeps the line, as a host whose form opens would.
      createEdge: (source, target) => {
        queueMicrotask(() => draw.setPending({ source, target }));
        return null;
      }
    });
    canvas.behaviours.register(draw);

    await canvas.init({
      container,
      autoResize: true,
      config: {
        layers: {
          graph: {
            node: {
              style: { shape: { kind: 'circle', radius: 26 }, bgFill: 0x334155, bgStrokeColor: 0x94a3b8, bgStrokeWidth: 1.5, labelColor: 0xffffff, labelPlacement: 'center' },
              state: { outlined: { decorations: [{ kind: 'ring', id: 'outline', colorRole: 'accent', color: 0x22c55e, width: 2, gap: 3 }] } }
            }
          }
        },
        behaviours: { pan: { enabled: true }, zoom: { enabled: true }, 'draw-edge': { enabled: true } }
      } as never
    });
    canvas.camera.fitContent(graph.getBounds(), 140);
    requestAnimationFrame(() => draw.setPending({ source: 'a', target: 'c' }));

    const gui = new GUI({ title: 'Pending line' });
    onStoryTeardown(() => gui.destroy());
    gui.add({ clear: () => draw.setPending(null) }, 'clear').name('Clear');
  }
};
