/**
 * **The hint strip — the node tool in hand.** The hexagon, *Node type* and the
 * host's `addType.hint`, then *Esc to stop*. This story opens with the node
 * tool in hand (`tool.active` → `add`); a click places nothing here (the host
 * accepts and adds nothing).
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { airwaysBoard } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/ToolHint/NodeType', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const NodeTypeStory: Story = {
  name: 'NodeType',
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      void canvas?.commands.run('tool.active', { value: 'add' });
    }, []);
    return (
      <div className="h-screen">
        <ModellerApp
          data={data}
          summary={{ title: 'AirRoutes · Board', facts: '3 node · 2 edge types' }}
          addType={{ hint: 'Click to place one in AirRoutes', onPlace: () => null }}
          onReady={onReady}
        />
      </div>
    );
  },
};
