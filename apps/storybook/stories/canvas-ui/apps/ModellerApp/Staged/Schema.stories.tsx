/**
 * **Staged types on the Schema level.** The same `data.change` marks the schema
 * card: *airport* amber with a `changed` chip in its header, *Terminal* dashed
 * green with `added`. Rows stop at five (`+ n more properties`).
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import { airwaysStaged } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/Staged/Schema', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const SchemaStory: Story = {
  name: 'Schema',
  render: function Render() {
    const data = useMemo(airwaysStaged, []);
    return (
      <div className="h-screen">
        <ModellerApp data={data} initialDetail="low" summary={{ title: 'Global model', facts: 'AirRoutes v2 draft · 2 staged' }} />
      </div>
    );
  },
};
