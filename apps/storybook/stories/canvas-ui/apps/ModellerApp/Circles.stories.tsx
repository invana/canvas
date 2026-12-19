/**
 * **`<ModellerApp>` on Detail ▸ Circles** (`Main.circles` in the canvas design).
 * Each type is an icon circle ringed in its frame's hue, its name bold under
 * it. The data here carries no `data.icon`, so every type draws the default
 * hexagon (`SCHEMA_DEFAULT_ICON`) instead of an empty ring. Edge names come in
 * from 50% zoom up.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import { airwaysContractOnly } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/Circles', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const Circles: Story = {
  render: function Render() {
    const data = useMemo(airwaysContractOnly, []);
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Global model', facts: '4 models' }} initialDetail="high" />
      </div>
    );
  },
};
