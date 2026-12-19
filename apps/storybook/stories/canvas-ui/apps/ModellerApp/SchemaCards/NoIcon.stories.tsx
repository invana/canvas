/**
 * **Schema level, types with no `data.icon`.** Every type here carries only what
 * `SchemaTypeData` promises — no icon — so each Schema card draws the default
 * hexagon in its hue (`SCHEMA_DEFAULT_ICON`), as the Cards level does. Before,
 * a Schema card without an icon had an empty glyph slot.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import { airwaysContractOnly } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/SchemaCards/NoIcon', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const NoIconStory: Story = {
  name: 'NoIcon',
  render: function Render() {
    const data = useMemo(airwaysContractOnly, []);
    return (
      <div className="h-screen">
        <ModellerApp data={data} initialDetail="low" summary={{ title: 'Global model', facts: 'Schema — no icons passed' }} />
      </div>
    );
  },
};
