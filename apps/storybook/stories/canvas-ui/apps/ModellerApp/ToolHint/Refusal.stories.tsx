/**
 * **The hint strip — a refusal.** When the host's `onConnect` or `onPlace`
 * returns a refusal, the strip says it in the error tone for four seconds (a
 * polite live region), then goes back to the tool's line. This story's host
 * refuses everything and says so once the board is up, through *Node type
 * here*; drag with Connect (C), or right-click → *Node type here*, to see it again.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useMemo, useState } from 'react';
import { MODELLER_ADD_TYPE_COMMAND, ModellerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { airwaysSchema } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/ToolHint/Refusal', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const RefusalStory: Story = {
  name: 'Refusal',
  render: function Render() {
    const data = useMemo(airwaysSchema, []);
    const [canvas, setCanvas] = useState<GraphCanvas | null>(null);
    useEffect(() => {
      if (!canvas) return;
      // After the board's own commands are up: refuse a type at the origin.
      const timer = setTimeout(() => void canvas.commands.run(MODELLER_ADD_TYPE_COMMAND, { target: { world: { x: 0, y: 0 } } }), 600);
      return () => clearTimeout(timer);
    }, [canvas]);
    return (
      <div className="h-screen">
        <ModellerApp
          data={data}
          summary={{ title: 'Global model', facts: '3 models' }}
          connect={{ label: 'Connect (C)', onConnect: (a, b) => `${b} and ${a} are already stitched` }}
          addType={{ onPlace: () => 'The draft is locked — publish or discard it first' }}
          onReady={setCanvas}
        />
      </div>
    );
  },
};
