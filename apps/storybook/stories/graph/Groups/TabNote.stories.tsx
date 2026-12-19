/**
 * **A frame tab's second run — `group.tabNote`.** A `tabbed-rect` frame's tab
 * holds its title and, after it, a muted note filled from the frame's record
 * (`tabNote: '{data.version}'`). The auto-sized tab widens to hold both.
 *
 * | Frame | `data.version` | Tab reads |
 * |---|---|---|
 * | AirRoutes | `v1 · v2 draft` | **AirRoutes** v1 · v2 draft |
 * | Twitter | `v1` | **Twitter** v1 |
 * | Deals | unset | **Deals** — the note comes out empty, so the title stands alone (the control) |
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import type { CanvasConfig } from '@invana/canvas';
import { GraphLayer } from '@invana/canvas-react';
import { GraphCanvasApp } from '@invana/canvas-ui';
import type { GraphData } from '@invana/graph';

const meta: Meta = { title: 'graph/Groups/TabNote' };
export default meta;
type Story = StoryObj;

const HUE = { bind: 'data.hue', categorical: true };

const CONFIG = {
  fitOnLoad: true,
  layers: {
    graph: {
      nodeStructureTemplates: {
        frame: {
          name: 'frame',
          kind: 'simple',
          shape: { kind: 'tabbed-rect', width: 200, height: 90, tabHeight: 28, cornerRadius: 10, tabCornerRadius: 6 },
          slots: { label: true }
        },
        dot: { name: 'dot', kind: 'simple', shape: { kind: 'circle', radius: 16 }, slots: { label: true } }
      },
      nodeStylingTemplates: {
        frame: {
          name: 'frame',
          fillRole: 'muted',
          fillLookup: HUE,
          fillAlpha: 0.1,
          strokeRole: 'stroke',
          strokeLookup: HUE,
          strokeAlpha: 0.6,
          strokeWidth: 1.5,
          group: { autoFit: true, padding: 28, headerHeight: 28, showToggle: false, tabNote: '{data.version}' },
          label: { fontSize: 12, fontWeight: 700, colorRole: 'heading', placement: 'inside-center' }
        },
        dot: { name: 'dot', fillRole: 'accent', fillLookup: HUE, label: { fontSize: 11, colorRole: 'foreground', placement: 'bottom' } }
      },
      nodeTypes: {
        frame: { structure: 'frame', styling: 'frame', bindings: { label: 'data.name' } },
        dot: { structure: 'dot', styling: 'dot', bindings: { label: 'data.name' } }
      }
    }
  },
} as unknown as CanvasConfig;

export const TabNoteStory: Story = {
  name: 'TabNote',
  render: function Render() {
    const data = useMemo<GraphData>(
      () =>
        ({
          nodes: [
            { id: 'AirRoutes', type: 'frame', data: { name: 'AirRoutes', hue: 1, version: 'v1 · v2 draft' } },
            { id: 'airport', type: 'dot', parentId: 'AirRoutes', data: { name: 'airport', hue: 1 }, position: { x: 0, y: 0 } },
            { id: 'country', type: 'dot', parentId: 'AirRoutes', data: { name: 'country', hue: 1 }, position: { x: 120, y: 0 } },
            { id: 'Twitter', type: 'frame', data: { name: 'Twitter', hue: 3, version: 'v1' } },
            { id: 'tweet', type: 'dot', parentId: 'Twitter', data: { name: 'Tweet', hue: 3 }, position: { x: 480, y: 0 } },
            { id: 'Deals', type: 'frame', data: { name: 'Deals', hue: 4 } },
            { id: 'deal', type: 'dot', parentId: 'Deals', data: { name: 'Deal', hue: 4 }, position: { x: 800, y: 0 } }
          ],
          edges: []
        }) as unknown as GraphData,
      []
    );
    return (
      <GraphCanvasApp data={data} config={CONFIG} bundle={false} theme header={{ title: 'TabNote' }}>
        <GraphLayer id="graph" data={data} />
      </GraphCanvasApp>
    );
  }
};
