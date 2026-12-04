/**
 * **`<LaneMapApp>` with a node selected** — the blocked agent's path lit: its
 * job, what the job reaches, where the agent sends and the cap on it; the rest
 * dimmed. The path is the host's (`pathOf`): here it adds the caps on each
 * destination the selected node sends to, which the default — every node it
 * reaches and every node that reaches it — does not.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useState } from 'react';
import { LaneMapApp } from '@invana/canvas-ui';
import { EDGES, EDGE_TYPES, LANES, LEGEND, NODES } from './data';

const meta: Meta = { title: 'canvas-ui/apps/LaneMapApp/Selected' };
export default meta;
type Story = StoryObj;

export const SelectedStory: Story = {
  name: 'Selected',
  render: function Render() {
    const [selected, setSelected] = useState<string | null>('summariser-agent');
    const pathOf = useCallback((id: string) => {
      const reached = new Set([id]);
      for (let grew = true; grew; ) {
        grew = false;
        for (const e of EDGES) {
          if (reached.has(e.source) && !reached.has(e.target)) {
            reached.add(e.target);
            grew = true;
          }
        }
      }
      for (const e of EDGES) if (e.type === 'cap' && reached.has(e.target)) reached.add(e.source);
      return [...reached];
    }, []);
    return (
      <div className="h-screen">
        <LaneMapApp
          lanes={LANES}
          nodes={NODES}
          edges={EDGES}
          edgeTypes={EDGE_TYPES}
          legend={LEGEND}
          selectedId={selected}
          onSelect={setSelected}
          pathOf={pathOf}
        />
      </div>
    );
  },
};
