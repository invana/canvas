/**
 * **Schema level: a long type stays a card.** Each schema card draws its first
 * five properties, then `+ n more properties` — *airport* (10 properties)
 * reads `+ 5 more properties`; a type with five or fewer ends `n properties`.
 * The cap is the board's default (`maxRows: 5`); a host's `schemaCard` may set
 * its own (`story:canvas-ui/apps/ModellerApp/SchemaCards/AllRows`).
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import { airwaysBoard } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/SchemaCards/MoreRows', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const MoreRowsStory: Story = {
  name: 'MoreRows',
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    return (
      <div className="h-screen">
        <ModellerApp data={data} initialDetail="low" summary={{ title: 'Global model', facts: 'Schema — five rows a card' }} />
      </div>
    );
  },
};
