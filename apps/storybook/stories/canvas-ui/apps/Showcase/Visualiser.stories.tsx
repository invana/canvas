/**
 * **Visualiser — look at a drawn plan with every tool in reach.** `<VisualiserApp>`
 * framed, read-only, on a project plan: Styling, Legend, Layers, Filter, Pinned
 * and Export on the rail, the hidden chip in the footer.
 *
 * | Open | What it shows |
 * |---|---|
 * | Styling | colour, label and size by type, painted live |
 * | Legend · Layers | show and hide per type; the layer tree |
 * | Filter | rules that dim or hide |
 * | Pinned | *Risk* is pinned; *Show all pinned* fits it, *Only pinned* dims the rest |
 * | Export | image and state |
 *
 * The plan's nodes carry states: *Review* is **staged**, *Risk* shows **drift**,
 * and *Map the affected routes* is hidden, so the footer says `1 hidden · Show all`.
 * Templating is in Modeller (cards) and Designer (editing a type's template).
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { VisualiserApp, type AppSpec } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { PLAN_LEGEND, projectPlan } from '../VisualiserApp/data';
import { whenLoaded } from './whenLoaded';

const meta: Meta = { title: 'canvas-ui/apps/Showcase/Visualiser', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const Visualiser: Story = {
  render: function Render() {
    const data = useMemo(projectPlan, []);
    const overrides = useMemo<AppSpec>(
      () => ({
        defaultPanel: 'pinned',
        panels: [
          { id: 'filter', component: 'filter', title: 'Filter', icon: 'filter', after: 'layers' },
          { id: 'pinned', component: 'pinned', title: 'Pinned', icon: 'pin', after: 'filter', count: 'graph.pinnedCount' },
          { id: 'export', component: 'export', title: 'Export', icon: 'download', after: 'pinned' }
        ],
        regions: { 'footer-right': { items: ['hidden-chip'] } }
      }),
      []
    );
    const onReady = useCallback(
      (canvas: GraphCanvas | null) =>
        whenLoaded(canvas, ({ store }) => {
          canvas?.store.actions.pinned.pin('graph', ['risk']);
          store.setNodeState('review', 'staged');
          store.setNodeState('risk', 'drift');
          store.setNodeHidden('routes', true);
        }),
      []
    );
    return (
      <div className="h-screen">
        <VisualiserApp data={data} legend={PLAN_LEGEND} title="Rollout plan" overrides={overrides} onReady={onReady} />
      </div>
    );
  }
};
