/**
 * **The hint strip — none in Present.** The board opens with Connect in hand,
 * then goes to Present (`app.mode` → `present`): Present puts the tool down and
 * clears the board, the strip with it. *Leave Present* (or Esc) returns to
 * Model with Select in hand — still no strip until a tool is picked up.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useMemo, useState } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { airwaysSchema } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/ToolHint/PresentHidden', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const PresentHiddenStory: Story = {
  name: 'PresentHidden',
  render: function Render() {
    const data = useMemo(airwaysSchema, []);
    const [canvas, setCanvas] = useState<GraphCanvas | null>(null);
    useEffect(() => {
      if (!canvas) return;
      void canvas.commands.run('tool.active', { value: 'connect' });
      // After the board's modes are up.
      const timer = setTimeout(() => void canvas.commands.run('app.mode', { value: 'present' }), 600);
      return () => clearTimeout(timer);
    }, [canvas]);
    return (
      <div className="h-screen">
        <ModellerApp
          data={data}
          summary={{ title: 'Global model', facts: '3 models' }}
          connect={{ label: 'Connect (C)', onConnect: () => null }}
          onReady={setCanvas}
        />
      </div>
    );
  },
};
