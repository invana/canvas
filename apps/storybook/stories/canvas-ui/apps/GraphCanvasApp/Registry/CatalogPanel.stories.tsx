/**
 * A **catalog panel by name**. The panel is pure JSON — a `PanelSpec` whose
 * `component: 'legend'` names the Legend in the panel catalog — and
 * `<AppPanel>` draws it from the app's registry: title, body, and `actions`
 * items in its bar (Fit, from the item catalog). The app's rail opens panels
 * like this one; here it is docked in the right region.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PanelSpec } from '@invana/canvas';
import { AppPanel, GraphCanvasApp, catalogItems } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/Registry/CatalogPanel' };
export default meta;
type Story = StoryObj;

const LEGEND: PanelSpec = {
  id: 'legend',
  component: 'legend',
  title: 'Legend',
  icon: 'legend',
  actions: catalogItems(['fit']),
};

export const CatalogPanel: Story = {
  render: () => (
    <GraphCanvasApp
      data={lesMiserables}
      showHeader={false}
      right={{
        defaultSize: 28,
        content: (ctx) => (ctx.canvas ? <AppPanel spec={LEGEND} canvas={ctx.canvas} onClose={() => {}} className="h-full" /> : null),
      }}
    />
  ),
};
