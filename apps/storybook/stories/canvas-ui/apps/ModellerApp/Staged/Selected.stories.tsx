/**
 * **A selected type beside staged ones.** *country* opens selected: an outline
 * in the theme's accent with a gap to the card. *airport* (`changed`, amber)
 * and *Terminal* (`added`, green dashed) keep their marks, so staged and
 * selected no longer look alike. Selecting a staged type draws both: its mark
 * and the accent outline round it.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import { ModellerApp, type ModellerSelection } from '@invana/canvas-ui';
import { airwaysStaged } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/Staged/Selected', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const SelectedStory: Story = {
  name: 'Selected',
  render: function Render() {
    const data = useMemo(airwaysStaged, []);
    const [selected, setSelected] = useState<ModellerSelection>({ kind: 'node', id: 'AirRoutes.country' });
    return (
      <div className="h-screen">
        <ModellerApp data={data} selected={selected} onSelect={setSelected} summary={{ title: 'Global model', facts: 'country selected' }} />
      </div>
    );
  },
};
