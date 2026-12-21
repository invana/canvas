/**
 * **A World's lens** (`<ModellerApp variant="lens">`, the `worlds` board). Each
 * type is a circle in its model's hue, larger with more edges, named with the
 * host's in-World count under it. No pill, chip, rail, minimap, menu or
 * frames; pan and the wheel work, a click selects nothing.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import { euLens } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/Lens/Default', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: function Render() {
    const data = useMemo(euLens, []);
    return (
      <div className="h-[440px] w-[900px] border">
        <ModellerApp variant="lens" data={data} />
      </div>
    );
  },
};
