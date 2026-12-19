/**
 * **`<ModellerApp>`'s rail with the host's slots — the Changes panel open.**
 * The rail is Type (info) · Find (list), then the host's Lens (globe) and
 * Changes (±) when it passes `lens` / `changes`, then Export apart. The badge
 * on ± is `changes.staged`, the host's count; `0` draws none.
 *
 * | Prop | Rail |
 * |---|---|
 * | neither | info · list │ download (see `ModellerApp`) |
 * | `lens` | adds the globe after the list |
 * | `changes` | adds ± with the staged badge after the globe |
 *
 * This story opens with the Changes panel open (`defaultPanel`).
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp, type AppSpec, type PanelComponentProps } from '@invana/canvas-ui';
import { Eyebrow, PanelBox } from '@invana/ui';
import { airwaysBoard } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/RailSlots', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

function LensPanel(_: PanelComponentProps) {
  return (
    <PanelBox title="See the board as a World sees it">
      <Eyebrow>EU · H1 2026 — AirRoutes, NewsArticles</Eyebrow>
    </PanelBox>
  );
}

function ChangesPanel(_: PanelComponentProps) {
  return (
    <PanelBox title="AirRoutes v2 draft · 3 staged">
      <Eyebrow>+ airport.timezone</Eyebrow>
      <Eyebrow>~ route.distance</Eyebrow>
      <Eyebrow>+ Hashtag ≡ tag = code</Eyebrow>
    </PanelBox>
  );
}

export const RailSlots: Story = {
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    const lens = useMemo(() => ({ component: LensPanel }), []);
    const changes = useMemo(() => ({ component: ChangesPanel, staged: 3, title: 'Staged changes' }), []);
    const overrides = useMemo<AppSpec>(() => ({ defaultPanel: 'modeller.changes' }), []);
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Global model' }} lens={lens} changes={changes} overrides={overrides} />
      </div>
    );
  },
};
