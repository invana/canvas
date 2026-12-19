import type { Meta, StoryObj } from '@storybook/react-vite';
import { Canvas, WorldLayer, type IElementRenderer } from '@invana/canvas';
import GUI from 'lil-gui';
import { createContainer, onStoryTeardown } from '../../../div-util';

const meta: Meta = { title: 'canvas/concepts/Camera/FitViewMinZoom' };
export default meta;
type Story = StoryObj;

/**
 * **`canvas.fitView(padding, { minZoom, align: 'start' })`** — a fit with a
 * zoom floor. Five wide panels in a row would fit only at a zoom too small to
 * read; with `minZoom: 0.75` the fit stops there, and `align: 'start'` puts the
 * row's left edge at the padding. The rows' height still fits, so they stay
 * centred top to bottom. The GUI changes the floor and the alignment and fits
 * again; `minZoom: 0` is the plain fit (see `FitView`).
 */
export const FitViewMinZoomStory: Story = {
  name: 'FitViewMinZoom',
  render: () => createContainer({ id: 'cvs-camera-fit-min-zoom' }),

  play: async ({ canvasElement }) => {
    const container = canvasElement.querySelector<HTMLDivElement>('#cvs-camera-fit-min-zoom')!;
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

    const settings = { padding: 60, minZoom: 0.75, align: 'start' as 'start' | 'center' };
    const fit = () => canvas.fitView(settings.padding, { minZoom: settings.minZoom, align: settings.align });
    requestAnimationFrame(fit);

    const gui = new GUI({ title: 'fitView' });
    onStoryTeardown(() => gui.destroy());
    gui.add(settings, 'padding', 0, 200, 10).onChange(fit);
    gui.add(settings, 'minZoom', 0, 1.5, 0.05).onChange(fit);
    gui.add(settings, 'align', ['start', 'center']).onChange(fit);
  }
};
