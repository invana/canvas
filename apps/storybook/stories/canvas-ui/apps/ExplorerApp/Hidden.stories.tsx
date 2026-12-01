/**
 * **Hide · Show all · Undo** — what was hidden one by one stays findable. After
 * Hide (H) or *Hide every <type>* from a right-click, a line at the board's
 * bottom-left says how many are hidden, with **Show all** (everything back, one
 * undo step) and **Undo** (the last hide, while it is still the newest step).
 * The line goes when nothing is hidden.
 *
 * Right-click an airport and pick *Hide every airport*: one undo step hides them
 * all, and Undo or Show all brings them back.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ExplorerApp } from '@invana/canvas-ui';

import { airways } from './airways';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/Hidden', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

/** Right-click a node: Hide, or Hide every airport — then Show all or Undo on the line at the bottom-left. */
export const HideShowAllUndo: Story = {
  render: function Render() {
    const data = useMemo(airways, []);
    return (
      <div style={{ height: '100vh' }}>
        <ExplorerApp data={data} defaultPanel={null} />
      </div>
    );
  },
};
