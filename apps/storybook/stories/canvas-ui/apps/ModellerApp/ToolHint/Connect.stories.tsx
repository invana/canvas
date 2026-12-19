/**
 * **The hint strip — connect in hand.** Under the tool pill, the `tool-hint`
 * widget says the tool's name and the host's `connect.hint`, then *Esc to
 * stop*. This story opens with Connect in hand (`tool.active` → `connect`);
 * Esc, or the pill's Select, puts it down and the strip goes.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { airwaysSchema } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/ToolHint/Connect', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const ConnectStory: Story = {
  name: 'Connect',
  render: function Render() {
    const data = useMemo(airwaysSchema, []);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      void canvas?.commands.run('tool.active', { value: 'connect' });
    }, []);
    return (
      <div className="h-screen">
        <ModellerApp
          data={data}
          summary={{ title: 'Global model', facts: '3 models' }}
          connect={{
            label: 'Connect (C)',
            hint: 'Drag a type onto a type: inside a model an edge type, across models a stitch',
            onConnect: () => null,
          }}
          onReady={onReady}
        />
      </div>
    );
  },
};
