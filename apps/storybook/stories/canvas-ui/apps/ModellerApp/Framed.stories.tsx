/**
 * **`<ModellerApp>` framed — the control.** `overrides={{ layout: 'framed' }}`
 * brings back the header and footer the board wore before the board chrome
 * became the default: zoom · fit · lock (and connect) in the header's centre,
 * the Detail switch and the settings toggle on its right, the graph status and
 * the message line in the footer. No pill, no chip, no rail, no minimap.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp, type AppSpec } from '@invana/canvas-ui';
import { airwaysBoard } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/Framed', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const Framed: Story = {
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    const overrides = useMemo<AppSpec>(() => ({ layout: 'framed' }), []);
    return (
      <div className="h-screen">
        <ModellerApp data={data} title="Airways — framed" overrides={overrides} />
      </div>
    );
  },
};
