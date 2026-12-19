/**
 * **The hint strip — none with Select.** The board opens with Select in hand:
 * Select and Hand have no line, so no strip is drawn under the pill. Pick the
 * node tool (N) or Connect (C) and it appears; Esc takes it away.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import { airwaysSchema } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/ToolHint/SelectHidden', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const SelectHiddenStory: Story = {
  name: 'SelectHidden',
  render: function Render() {
    const data = useMemo(airwaysSchema, []);
    return (
      <div className="h-screen">
        <ModellerApp
          data={data}
          summary={{ title: 'Global model', facts: '3 models' }}
          connect={{ label: 'Connect (C)', onConnect: () => null }}
          addType={{ onPlace: () => null }}
        />
      </div>
    );
  },
};
