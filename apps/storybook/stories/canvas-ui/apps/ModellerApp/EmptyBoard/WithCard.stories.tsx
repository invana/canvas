/**
 * **`<ModellerApp>` with no models, and the host's card** (`Main.empty`). The
 * board keeps its chrome — the pill, the rail, the minimap — and draws the
 * host's `empty` card centred over the dotted canvas. The card is the host's:
 * here the kit's `EmptyState` dressed as the board's card, with the board's
 * four ways in. The canvas round it still pans and takes the board menu.
 *
 * | State | What the board draws |
 * |---|---|
 * | `data` holds no node | the chrome, and `empty` centred |
 * | a type arrives | the card goes; the types draw |
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import type { GraphData } from '@invana/graph';
import { Button, EmptyState, Link } from '@invana/ui';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/EmptyBoard/WithCard', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const WithCardStory: Story = {
  name: 'WithCard',
  render: function Render() {
    const data = useMemo<GraphData>(() => ({ nodes: [], edges: [] }), []);
    const empty = (
      <EmptyState
        className="w-[520px] items-start gap-3 rounded-lg border border-border bg-card p-6 text-left text-sm shadow-lg"
        title="No models in airways yet"
        description="A model names the node and edge types the data holds. The database has 22 labels and 18 relationship types that no model declares yet."
        actions={
          <>
            <Button size="sm">Draft from the data</Button>
            <Button size="sm" variant="secondary">From a starter</Button>
            <Button size="sm" variant="secondary">Import a file</Button>
            <Button size="sm" variant="ghost">Blank model</Button>
          </>
        }
        locks={<Link href="#">Bring in what you have: models and data, and the order</Link>}
      />
    );
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Global model', facts: 'no models' }} empty={empty} />
      </div>
    );
  },
};
