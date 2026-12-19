/**
 * **`<ModellerApp>` with no card — the control.** The host passes `card={null}`:
 * nothing floats left of the rail until the info icon is pressed, and then the
 * built-in element panel opens there as it always has — click a type to see it.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import { ModellerApp, type ModellerSelection } from '@invana/canvas-ui';
import { airwaysBoard } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/CardNone', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const CardNoneStory: Story = {
  name: 'CardNone',
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    const [selected, setSelected] = useState<ModellerSelection>(null);
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Global model' }} selected={selected} onSelect={setSelected} card={null} />
      </div>
    );
  },
};
