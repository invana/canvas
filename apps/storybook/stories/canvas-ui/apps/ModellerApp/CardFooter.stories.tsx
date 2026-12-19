/**
 * **A card's footer from the data contract alone.** The host passes only what
 * `SchemaTypeData` promises — `properties`, the key one marked `identity: true`
 * — and no `propertyCount` or `identity`. The board derives both before the
 * data reaches the layer, so every card still reads `10 properties · key code`.
 * A host that sets either field keeps its own value.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import { airwaysContractOnly } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/CardFooter', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const CardFooter: Story = {
  render: function Render() {
    const data = useMemo(airwaysContractOnly, []);
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Footers from properties' }} />
      </div>
    );
  },
};
