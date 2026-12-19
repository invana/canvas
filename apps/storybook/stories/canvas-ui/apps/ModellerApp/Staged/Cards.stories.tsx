/**
 * **Staged types on the card level.** The host passes what its draft stages on
 * each type's `data.change` (`airwaysStaged`: AirRoutes' v2 draft); the board
 * marks the card and derives nothing.
 *
 * | Type | `data.change` | Card |
 * |---|---|---|
 * | Terminal | `added` | green `added` chip, dashed green border |
 * | airport | `changed` | amber `changed` chip, amber border |
 * | every other | — | unmarked |
 *
 * Click a type: the selection is an outline in the theme's accent, a hair off
 * the card — not the old yellow ring, and unlike either mark
 * (`story:canvas-ui/apps/ModellerApp/Staged/Selected` opens with one).
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import { airwaysStaged } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/Staged/Cards', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const CardsStory: Story = {
  name: 'Cards',
  render: function Render() {
    const data = useMemo(airwaysStaged, []);
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Global model', facts: 'AirRoutes v2 draft · 2 staged' }} />
      </div>
    );
  },
};
