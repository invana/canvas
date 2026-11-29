/**
 * **An app from its defaults.** `defineCanvasApp({ id, app })` returns a
 * component that draws `<GraphCanvasApp>` with those defaults — no logic of its
 * own. Here: floating, a top-left bar, Legend · Styling · History on the rail.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { lesMiserables } from '@invana/graph-datasets';

import { DemoApp } from './demoApps';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/DefineCanvasApp/Defaults' };
export default meta;
type Story = StoryObj;

export const Defaults: Story = {
  render: () => <DemoApp data={lesMiserables} />,
};
