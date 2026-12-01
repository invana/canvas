/**
 * `ContextMenuBehaviour` claims the right-click per target, so a canvas menu
 * and a node menu coexist quietly while two node menus still warn.
 *
 * Headless: `Canvas.initWithRenderer` with the shipped `HeadlessRenderer`.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { HeadlessRenderer } from '@invana/canvas';
import { GraphCanvas } from '../../src/canvas/GraphCanvas';
import { GraphLayer } from '../../src/layer/GraphLayer';
import { ContextMenuBehaviour } from '../../src/behaviours/ContextMenuBehaviour';

function canvasWithLayer(): GraphCanvas {
  const canvas = new GraphCanvas();
  canvas.initWithRenderer(new HeadlessRenderer(), 800, 600);
  canvas.layers.add(new GraphLayer({ id: 'g', options: {} }));
  return canvas;
}

const menu = (id: string, target: 'node' | 'edge' | 'canvas') =>
  new ContextMenuBehaviour({ id, targetLayerId: 'g', enabled: true, targets: [target] });

describe('ContextMenuBehaviour gesture', () => {
  afterEach(() => vi.restoreAllMocks());

  it('a canvas menu and a node menu share right-click without a warning', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const canvas = canvasWithLayer();
    canvas.behaviours.register(menu('board-menu', 'canvas'));
    canvas.behaviours.register(menu('board-node-menu', 'node'));
    expect(warn).not.toHaveBeenCalled();
  });

  it('two node menus still warn', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const canvas = canvasWithLayer();
    canvas.behaviours.register(menu('a', 'node'));
    canvas.behaviours.register(menu('b', 'node'));
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('node+rclick'));
  });
});
