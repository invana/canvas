/**
 * **A dense lens** — eight types, eleven edges and a hidden type in the box Studio gives a World's lens (shaped like `eu-h1-2026`). Every circle's
 * name and every edge's label should be readable, none drawn over another.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import { denseLens } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/Lens/Dense', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const Dense: Story = {
  render: function Render() {
    const data = useMemo(denseLens, []);
    return (
      <div className="h-[395px] w-[908px] border">
        <ModellerApp variant="lens" data={data} />
      </div>
    );
  },
};
