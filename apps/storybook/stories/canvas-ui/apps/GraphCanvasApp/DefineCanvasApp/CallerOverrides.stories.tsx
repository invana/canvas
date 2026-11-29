/**
 * **The caller's props over the app's defaults.** `layout="framed"` is a
 * shortcut for `overrides.layout`; `overrides` merges by name — Styling
 * removed, Legend renamed *Key*, Zoom in added to the bar after Fit.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { AppSpec } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

import { DemoApp } from './demoApps';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/DefineCanvasApp/CallerOverrides' };
export default meta;
type Story = StoryObj;

const OVERRIDES: AppSpec = {
  regions: { 'top-left': { items: [{ key: 'zoom-in', after: 'fit' }] } },
  panels: [
    { id: 'styling', hidden: true },
    { id: 'legend', title: 'Key' },
  ],
};

export const CallerOverrides: Story = {
  render: () => <DemoApp data={lesMiserables} layout="framed" overrides={OVERRIDES} />,
};
