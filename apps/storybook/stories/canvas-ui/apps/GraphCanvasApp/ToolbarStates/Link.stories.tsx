/**
 * Toolbar state: **link**. A `link` item opens its `href`. One with
 * `target: '_blank'` is external: a small arrow on its corner, and
 * "opens in a new tab" in its name. A disabled link keeps no `href`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toolbar } from '@invana/canvas-react';
import { GraphCanvasApp } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/ToolbarStates/Link' };
export default meta;
type Story = StoryObj;

export const Link: Story = {
  render: () => (
    <GraphCanvasApp data={lesMiserables} showHeader={false}>
      <Toolbar
        id="states"
        position="top"
        items={[
          { type: 'link', key: 'here', href: '#', icon: 'info', label: 'About this graph' },
          { type: 'link', key: 'docs', href: 'https://example.com/docs', target: '_blank', icon: 'info', label: 'Docs', text: 'Docs' },
          { type: 'link', key: 'report', href: '#', icon: 'download', label: 'Report', disabled: true, disabledReason: 'Run the analysis first' },
        ]}
      />
    </GraphCanvasApp>
  ),
};
