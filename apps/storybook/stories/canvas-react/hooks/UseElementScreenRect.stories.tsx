/**
 * **`useElementScreenRect` — a node's box on screen, following the camera.**
 * The hook returns the rect the `hub` node is drawn in, in pixels relative to
 * the canvas host, and draws nothing; this story outlines it with a dashed
 * box and prints the numbers. Drag to pan and wheel to zoom: the box stays on
 * the node. Pan the node off the board and the hook returns `null` (the box
 * goes, the readout says `off screen`).
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  BackgroundLayer,
  Canvas,
  DragPanBehaviour,
  GraphLayer,
  ThemeBehaviour,
  useElementScreenRect,
  WheelZoomBehaviour,
  type GraphLayerProps,
} from '@invana/canvas-react';
import type { Canvas as CanvasEngine } from '@invana/canvas';
import type { GraphData } from '@invana/graph';
import { useMemo, useState } from 'react';

const meta: Meta = { title: 'canvas-react/hooks/UseElementScreenRect' };
export default meta;
type Story = StoryObj;

export const UseElementScreenRectStory: Story = {
  name: 'UseElementScreenRect',
  render: function Render() {
    const data = useMemo<GraphData>(
      () => ({
        nodes: [
          { id: 'hub', type: 'Hub', position: { x: 0, y: 0 } },
          { id: 'a', type: 'Leaf', position: { x: -160, y: -100 } },
          { id: 'b', type: 'Leaf', position: { x: 160, y: 100 } },
        ],
        edges: [
          { id: 'e-a', source: 'hub', target: 'a', type: 'LINK' },
          { id: 'e-b', source: 'hub', target: 'b', type: 'LINK' },
        ],
      }),
      [],
    );
    const node = useMemo<GraphLayerProps['node']>(
      () => ({ style: { shape: { kind: 'circle', radius: 24 }, bgFill: 0x60a5fa, labelText: (n) => n.id, labelPlacement: 'bottom', labelOffsetY: 6 } }),
      [],
    );
    // The engine, from the root's ref, so the hook can be called here with it explicitly.
    const [canvas, setCanvas] = useState<CanvasEngine | null>(null);
    const rect = useElementScreenRect(canvas ? 'hub' : null, { layerId: 'graph' }, canvas);
    return (
      <div className="relative h-screen w-full">
        <Canvas ref={setCanvas} autoResize>
          <BackgroundLayer id="bg" type="pattern" patternType="dots" />
          <ThemeBehaviour id="theme" mode="document" />
          <GraphLayer id="graph" data={data} node={node} />
          <DragPanBehaviour id="pan" />
          <WheelZoomBehaviour id="wheel" />
        </Canvas>
        {/* The story's drawing of the hook's rect — the hook draws nothing. */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {rect ? (
            <div
              className="absolute rounded-md border-2 border-dashed border-primary"
              style={{ left: rect.x - 4, top: rect.y - 4, width: rect.width + 8, height: rect.height + 8 }}
            />
          ) : null}
          <div className="absolute left-3 top-3 rounded-md border bg-background px-3 py-1.5 font-mono text-xs text-foreground">
            {rect
              ? `hub · x ${Math.round(rect.x)} · y ${Math.round(rect.y)} · ${Math.round(rect.width)} × ${Math.round(rect.height)}`
              : 'hub · off screen'}
          </div>
        </div>
      </div>
    );
  },
};
