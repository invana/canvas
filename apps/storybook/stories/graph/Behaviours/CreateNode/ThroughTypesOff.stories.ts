import type { Meta, StoryObj } from '@storybook/react-vite';
import { BackgroundLayer, DragPanBehaviour, WheelZoomBehaviour } from '@invana/canvas';
import { CreateNodeBehaviour, GraphCanvas, GraphLayer, ThemeBehaviour, type GraphNode } from '@invana/graph';
import GUI from 'lil-gui';
import { createContainer, onStoryTeardown } from '../../../div-util';

const meta: Meta = { title: 'graph/Behaviours/CreateNode/ThroughTypesOff' };
export default meta;
type Story = StoryObj;

/**
 * `throughTypes: []` (the default) — *Empty*, a frame drawn as an ordinary
 * sized node (`frame.empty`), takes the click like any other node, so a click
 * on it places nothing; *Sales* (a group, `throughGroups` on) and the empty
 * canvas still place. Tick *through frame.empty* to compare with
 * `ThroughTypes`.
 */
export const ThroughTypesOffStory: Story = {
  name: 'ThroughTypesOff',
  render: () => createContainer({ id: 'graph-create-node-through-types-off' }),

  play: async ({ canvasElement }) => {
    const nodes: GraphNode[] = [
      { type: 'frame', id: 'sales', position: { x: 0, y: 0 }, style: { labelText: 'Sales', labelPlacement: 'inside-top-left', bgStrokeWidth: 1, group: { autoFit: true, padding: 40 } } },
      { type: 'node', id: 'order', parentId: 'sales', position: { x: -60, y: 0 }, style: { labelText: 'Order' } },
      { type: 'node', id: 'invoice', parentId: 'sales', position: { x: 60, y: 0 }, style: { labelText: 'Invoice' } },
      { type: 'frame.empty', id: 'empty', position: { x: 360, y: 0 }, style: { shape: { kind: 'rect', width: 240, height: 140, cornerRadius: 8 }, bgFill: 0x1e293b, bgAlpha: 0.4, bgStrokeWidth: 1, bgStrokeDashArray: [6, 4], labelText: 'Empty', labelPlacement: 'inside-top-left' } },
    ];

    const container = canvasElement.querySelector<HTMLDivElement>('#graph-create-node-through-types-off')!;
    const canvas = new GraphCanvas();
    onStoryTeardown(() => canvas.destroy());

    const graph = new GraphLayer({ id: 'graph', options: { initData: { nodes, edges: [] } } });
    canvas.layers.add(new BackgroundLayer({ id: 'bg', options: {} }));
    canvas.layers.add(graph);

    canvas.behaviours.register(new DragPanBehaviour({ id: 'pan' }));
    canvas.behaviours.register(new WheelZoomBehaviour({ id: 'zoom' }));
    canvas.behaviours.register(new ThemeBehaviour({ id: 'theme' }));

    const readout = { placedIn: '—' };
    let n = 0;
    // createNode (a function) stays in the constructor; throughTypes / throughGroups / enabled → config.
    canvas.behaviours.register(
      new CreateNodeBehaviour({
        id: 'create-node',
        targetLayerId: 'graph',
        createNode: (world, { parentId }) => {
          readout.placedIn = parentId ?? 'no frame';
          gui.controllersRecursive().forEach((c) => c.updateDisplay());
          return { type: 'node', id: `new${++n}`, position: world, ...(parentId ? { parentId } : {}), style: { labelText: `new ${n}` } };
        },
      }),
    );

    // Every option from CreateNodeBehaviourOptions that is data is exposed here.
    const canvasOptions = {
      layers: {
        graph: {
          node: {
            style: {
              shape: { kind: 'rect', width: 96, height: 40, cornerRadius: 8 },
              bgFill: 0x3b82f6,
              labelPlacement: 'center',
            },
          },
        },
      },
      behaviours: {
        pan: { enabled: true },
        zoom: { enabled: true },
        theme: { enabled: true, mode: 'document' },
        'create-node': { enabled: true, throughGroups: true, throughTypes: [] as string[] },
      },
    };
    await canvas.init({ container, autoResize: true, config: canvasOptions });
    canvas.camera.fitContent(graph.getBounds(), 160);

    const gui = new GUI({ title: 'Create Node — through types (off)' });
    onStoryTeardown(() => gui.destroy());
    const cn = canvasOptions.behaviours['create-node'];
    const push = (patch: Record<string, unknown>): void => canvas.update({ behaviours: { 'create-node': patch } });
    gui.add(cn, 'enabled').onChange((v: boolean) => push({ enabled: v }));
    gui.add(cn, 'throughGroups').onChange((v: boolean) => push({ throughGroups: v }));
    const toggles = { frameEmpty: cn.throughTypes.includes('frame.empty') };
    gui.add(toggles, 'frameEmpty').name('through frame.empty').onChange((v: boolean) => push({ throughTypes: v ? ['frame.empty'] : [] }));
    gui.add(readout, 'placedIn').name('placed in').disable();
  },
};
