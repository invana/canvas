/**
 * **An app that extends another.** `TriageApp` is `extends: DemoApp` plus its
 * own JSON, merged by name over DemoApp's: framed, History removed
 * (`hidden: true`), Export added before Styling. One level deep only.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { lesMiserables } from '@invana/graph-datasets';

import { TriageApp } from './demoApps';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/DefineCanvasApp/Extends' };
export default meta;
type Story = StoryObj;

export const Extends: Story = {
  render: () => <TriageApp data={lesMiserables} />,
};
