/**
 * **`<ModellerApp>`'s node tool — the host places the type.** With `addType`,
 * the pill gains the hexagon (N) and the board menu *Node type here*. With the
 * tool in hand (this story opens with it), a click on the canvas hands the
 * point and the frame under it to `onPlace`; the board adds nothing — here the
 * host adds a draft type to `data`, so it appears where it was placed.
 *
 * | Do | What happens |
 * |---|---|
 * | click inside a model's frame | `onPlace(at, frameId)` — a draft type in that model (`throughGroups`) |
 * | click the canvas outside every frame | `onPlace(at, null)` — a loose draft type |
 * | right-click the canvas → *Node type here* | the same, at the pointer |
 * | N | the tool on and off; Esc puts it down |
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo, useState } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import type { GraphCanvas, GraphData } from '@invana/graph';
import { airwaysBoard } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/NodeTool', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const NodeTool: Story = {
  render: function Render() {
    const base = useMemo(airwaysBoard, []);
    const [placed, setPlaced] = useState<GraphData['nodes']>([]);
    const data = useMemo(() => ({ ...base, nodes: [...base.nodes, ...placed] }) as GraphData, [base, placed]);
    const addType = useMemo(
      () => ({
        label: 'Node type (N)',
        onPlace: (at: { x: number; y: number }, frameId: string | null) => {
          setPlaced((list) => [
            ...list,
            {
              id: `draft-${list.length + 1}`,
              type: `Draft${list.length + 1}`,
              position: at,
              ...(frameId ? { parentId: frameId } : {}),
              data: { label: `Draft ${list.length + 1}`, description: frameId ? `Staged in ${frameId}` : 'Staged outside every model', properties: [] },
            },
          ]);
          return null;
        },
      }),
      [],
    );
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      void canvas?.commands.run('tool.active', { value: 'add' });
    }, []);
    return (
      <div className="h-screen">
        <ModellerApp
          data={data}
          summary={{ title: 'Airways · Board' }}
          addType={addType}
          onReady={onReady}
        />
      </div>
    );
  },
};
