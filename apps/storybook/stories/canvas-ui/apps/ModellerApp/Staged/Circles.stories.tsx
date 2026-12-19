/**
 * **Staged types on the Circles level.** A circle carries no chip; its ring
 * takes the mark — *Terminal* dashed green, *airport* amber — over its hue.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import { airwaysStaged } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/Staged/Circles', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const CirclesStory: Story = {
  name: 'Circles',
  render: function Render() {
    const data = useMemo(airwaysStaged, []);
    return (
      <div className="h-screen">
        <ModellerApp data={data} initialDetail="high" summary={{ title: 'Global model', facts: 'AirRoutes v2 draft · 2 staged' }} />
      </div>
    );
  },
};
