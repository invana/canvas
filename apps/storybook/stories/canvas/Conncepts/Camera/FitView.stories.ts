import type { Meta, StoryObj } from '@storybook/react-vite';
import { Canvas, WorldLayer, type IElementRenderer } from '@invana/canvas';
import { createContainer, onStoryTeardown } from '../../../div-util';

const meta: Meta = { title: 'canvas/concepts/Camera/FitView' };
export default meta;
type Story = StoryObj;

/**
 * **`canvas.fitView(padding)` — the plain fit, the control for `FitViewMinZoom`.**
 * The same five wide panels, fitted with no floor: the whole row is in view,
 * centred, at whatever zoom that takes — small on a narrow viewport.
 */
export const FitViewStory: Story = {
  name: 'FitView',
  render: () => createContainer({ id: 'cvs-camera-fit-view' }),

  play: async ({ canvasElement }) => {
    const container = canvasElement.querySelector<HTMLDivElement>('#cvs-camera-fit-view')!;
    const canvas = new Canvas();
    onStoryTeardown(() => canvas.destroy());
    await canvas.init({ container, autoResize: true });

    class RenderLayer extends WorldLayer {
      renderer!: IElementRenderer;
      protected createState() {
        return {};
      }
      protected onMount() {
        this.renderer = this.surface.primitives;
      }
      hitTest() {
        return null;
      }
      /** The extent `fitView` frames: the five panels drawn below (raw primitives publish no bounds of their own). */
      getBounds() {
        return { x: 240, y: 140, width: 4 * 560 + 480, height: 280 };
      }
    }
    const layer = new RenderLayer({ id: 'content', options: {} });
    canvas.layers.add(layer);

    const colours = [0x3b82f6, 0xf97316, 0x8b5cf6, 0xeab308, 0x10b981];
    colours.forEach((color, i) =>
      layer.renderer.addShape(`panel-${i}`, {
        kind: 'rect',
        x: i * 560 + 240,
        y: 140,
        width: 480,
        height: 280,
        cornerRadius: 10,
        fill: { kind: 'solid', color, alpha: 0.25 },
        stroke: { color, width: 2 }
      })
    );
    requestAnimationFrame(() => canvas.fitView(60));
  }
};
