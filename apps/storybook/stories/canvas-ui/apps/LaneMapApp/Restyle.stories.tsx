/**
 * **`<LaneMapApp>` restyled in place** — a host that reads its edge colours off
 * its theme passes a new `edgeTypes` on a theme change; the board restyles the
 * edges and the legend without a reload or a re-layout.
 *
 * | Do | What happens |
 * |---|---|
 * | *Swap the palette* | every edge type takes the other palette; cards and lanes keep their places |
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { LaneMapApp } from '@invana/canvas-ui';
import type { EdgeStyle } from '@invana/graph';
import { Button } from '@invana/ui';
import { EDGES, EDGE_TYPES, LANES, LEGEND, NODES } from './data';

const meta: Meta = { title: 'canvas-ui/apps/LaneMapApp/Restyle' };
export default meta;
type Story = StoryObj;

const MUTED: Record<string, Partial<EdgeStyle>> = {
  job: { strokeColor: 0x64748b, strokeWidth: 1.25 },
  model: { strokeColor: 0x64748b, strokeWidth: 1.25 },
  read: { strokeColor: 0x64748b, strokeWidth: 1.25 },
  read_write: { strokeColor: 0x334155, strokeWidth: 2 },
  none: { strokeColor: 0xb91c1c, strokeWidth: 2, strokeDashArray: [5, 4] },
  tool: { strokeColor: 0x64748b, strokeWidth: 1.25 },
  sends: { strokeColor: 0x94a3b8, strokeWidth: 1, strokeDashArray: [2, 4] },
  sends_blocked: { strokeColor: 0xb91c1c, strokeWidth: 2, strokeDashArray: [2, 4] },
  cap: { strokeColor: 0x64748b, strokeWidth: 1.25 },
};

export const RestyleStory: Story = {
  name: 'Restyle',
  render: function Render() {
    const [muted, setMuted] = useState(false);
    return (
      <div className="flex h-screen flex-col gap-2">
        <div className="min-h-0 flex-1">
          <LaneMapApp lanes={LANES} nodes={NODES} edges={EDGES} edgeTypes={muted ? MUTED : EDGE_TYPES} legend={LEGEND} />
        </div>
        <div className="flex justify-center pb-2">
          <Button onClick={() => setMuted((m) => !m)}>Swap the palette</Button>
        </div>
      </div>
    );
  },
};
