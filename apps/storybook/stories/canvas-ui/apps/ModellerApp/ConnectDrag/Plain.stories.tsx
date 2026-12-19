/**
 * **A connect drag with no feedback from the host (the control).** Connect is
 * in hand and the host passes only `onConnect`: the drag outlines its two ends
 * in the accent and draws the dashed line — no pill, no tooltip, nothing dims
 * (D10: dimming is the host's `canDrop`, none by default). Every type takes a
 * drop; frames don't.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { airwaysBoard } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/ConnectDrag/Plain', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const PlainStory: Story = {
  name: 'Plain',
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      void canvas?.commands.run('tool.active', { value: 'connect' });
    }, []);
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Global model' }} onReady={onReady} connect={{ label: 'Connect (C)', onConnect: () => null }} />
      </div>
    );
  },
};
