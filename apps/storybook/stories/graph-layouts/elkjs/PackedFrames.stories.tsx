/**
 * **`ElkLayout` `packGroups` — group frames packed in a block.** By default a
 * compound ELK run is one layered problem: the edges between frames chain them
 * into one long row. With `packGroups` each frame lays its members out on its
 * own (`layered`, along `direction`), and the frames are packed in a block
 * near `packAspectRatio` (default 1.6), in data order — the first frame top-left.
 *
 * | Do | What happens |
 * |---|---|
 * | *One row* | `packGroups: false` — the four frames side by side, as one layered problem |
 * | *Packed* | `packGroups: true` — a 2×2-ish block; edges across frames are drawn end to end |
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import type { CanvasConfig } from '@invana/canvas';
import { useGraphCanvas } from '@invana/canvas-react';
import { ElkLayout } from '@invana/canvas-react/elk';
import { GraphCanvasApp } from '@invana/canvas-ui';
import type { GraphData } from '@invana/graph';
import { Button } from '@invana/ui';

const meta: Meta = { title: 'graph-layouts/elkjs/PackedFrames' };
export default meta;
type Story = StoryObj;

const HUE = { bind: 'data.hue', categorical: true };

const CONFIG = {
  activeLayout: 'elk',
  layers: {
    graph: {
      nodeStructureTemplates: {
        frame: {
          name: 'frame',
          kind: 'simple',
          shape: { kind: 'tabbed-rect', width: 200, height: 90, tabHeight: 28, cornerRadius: 10, tabCornerRadius: 6 },
          slots: { label: true }
        },
        card: { name: 'card', kind: 'simple', shape: { kind: 'rect', width: 140, height: 56, cornerRadius: 8 }, slots: { label: true } }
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
          group: { autoFit: true, padding: 24, headerHeight: 28, showToggle: false },
          label: { fontSize: 12, fontWeight: 700, colorRole: 'heading', placement: 'inside-center' }
        },
        card: { name: 'card', fillRole: 'cardBg', strokeLookup: HUE, label: { fontSize: 12, colorRole: 'foreground', placement: 'inside-center' } }
      },
      nodeTypes: {
        frame: { structure: 'frame', styling: 'frame', bindings: { label: 'data.name' } },
        card: { structure: 'card', styling: 'card', bindings: { label: 'data.name' } }
      }
    }
  },
  layouts: {
    elk: { algorithm: 'layered', direction: 'RIGHT', nodeSpacing: 40, layerSpacing: 80, defaultNodeSize: { width: 140, height: 56 }, packGroups: true }
  }
} as unknown as CanvasConfig;

const DATA = {
  nodes: [
    { id: 'AirRoutes', type: 'frame', data: { name: 'AirRoutes', hue: 1 } },
    { id: 'airport', type: 'card', parentId: 'AirRoutes', data: { name: 'airport', hue: 1 } },
    { id: 'country', type: 'card', parentId: 'AirRoutes', data: { name: 'country', hue: 1 } },
    { id: 'continent', type: 'card', parentId: 'AirRoutes', data: { name: 'continent', hue: 1 } },
    { id: 'NewsArticles', type: 'frame', data: { name: 'NewsArticles', hue: 2 } },
    { id: 'article', type: 'card', parentId: 'NewsArticles', data: { name: 'Article', hue: 2 } },
    { id: 'publisher', type: 'card', parentId: 'NewsArticles', data: { name: 'Publisher', hue: 2 } },
    { id: 'city', type: 'card', parentId: 'NewsArticles', data: { name: 'City', hue: 2 } },
    { id: 'Twitter', type: 'frame', data: { name: 'Twitter', hue: 3 } },
    { id: 'account', type: 'card', parentId: 'Twitter', data: { name: 'Account', hue: 3 } },
    { id: 'tweet', type: 'card', parentId: 'Twitter', data: { name: 'Tweet', hue: 3 } },
    { id: 'hashtag', type: 'card', parentId: 'Twitter', data: { name: 'Hashtag', hue: 3 } },
    { id: 'Deals', type: 'frame', data: { name: 'Deals', hue: 4 } },
    { id: 'deal', type: 'card', parentId: 'Deals', data: { name: 'Deal', hue: 4 } },
    { id: 'sponsor', type: 'card', parentId: 'Deals', data: { name: 'Sponsor', hue: 4 } }
  ],
  edges: [
    { id: 'in-country', source: 'airport', target: 'country' },
    { id: 'contains', source: 'continent', target: 'country' },
    { id: 'published-by', source: 'article', target: 'publisher' },
    { id: 'mentions', source: 'article', target: 'city' },
    { id: 'posted', source: 'account', target: 'tweet' },
    { id: 'tagged', source: 'tweet', target: 'hashtag' },
    { id: 'sponsored-by', source: 'deal', target: 'sponsor' },
    { id: 'served-by', source: 'city', target: 'airport' },
    { id: 'posted-near', source: 'tweet', target: 'airport' },
    { id: 'for-carrier', source: 'deal', target: 'publisher' }
  ]
} as unknown as GraphData;

function Toggle() {
  const canvas = useGraphCanvas();
  const [packed, setPacked] = useState(true);
  return (
    <div className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2">
      <Button
        onClick={() => {
          const next = !packed;
          setPacked(next);
          canvas.update({ layouts: { elk: { packGroups: next } } });
          void canvas.runLayout('elk', { fitCamera: { padding: 60 } });
        }}
      >
        {packed ? 'One row' : 'Packed'}
      </Button>
    </div>
  );
}

export const PackedFramesStory: Story = {
  name: 'PackedFrames',
  render: function Render() {
    const data = useMemo(() => DATA, []);
    return (
      <GraphCanvasApp data={data} config={CONFIG} header={{ title: 'ELK packGroups' }}>
        <ElkLayout id="elk" targetLayerId="graph" fitPadding={60} />
        <Toggle />
      </GraphCanvasApp>
    );
  }
};
