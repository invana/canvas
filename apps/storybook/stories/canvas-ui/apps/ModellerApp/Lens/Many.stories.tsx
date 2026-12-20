/**
 * **A lens of the whole Graph** — 13 types in five models in the box Studio gives a World's lens. The fit stops
 * at the lens's zoom floor, so every name and label is readable and the rest is a pan away.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import { manyLens } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/Lens/Many', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const Many: Story = {
  render: function Render() {
    const data = useMemo(manyLens, []);
    return (
      <div className="h-[395px] w-[908px] border">
        <ModellerApp variant="lens" data={data} />
      </div>
    );
  },
};
