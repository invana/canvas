/**
 * **Pinned, empty.** `<ExplorerApp>` with the Pinned panel open and nothing
 * pinned: the panel says how to pin (right-click → *Pin*, or *P*), *Show all
 * pinned* is disabled, the rail's Pinned icon carries no count, and no node
 * wears a pin badge.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ExplorerApp } from '@invana/canvas-ui';
import { valjeanScenes } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/Pinned/Empty' };
export default meta;
type Story = StoryObj;

export const EmptyStory: Story = {
  name: 'Empty',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} defaultPanel="pinned" />
      </div>
    );
  },
};
