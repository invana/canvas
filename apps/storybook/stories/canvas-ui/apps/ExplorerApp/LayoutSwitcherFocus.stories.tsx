/**
 * **`<ExplorerApp>` in Focus — no layout switcher.** The row that carries
 * *Layout ▾* shows only in the work modes (Explore · Edit · Annotate); Focus
 * and Present yield the board to the drawing, so the switcher goes with the
 * rest of the row. Right-click → *Layout…* still opens the preset cards.
 * Esc returns to Explore, and the switcher with it.
 *
 * rfc:feat-2026-11-25-the-board-hides-its-layout-switcher
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ExplorerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { valjeanScenes } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/LayoutSwitcherFocus' };
export default meta;
type Story = StoryObj;

export const LayoutSwitcherFocusStory: Story = {
  name: 'LayoutSwitcherFocus',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    // The mode command registers with the board's chrome; switch once it has.
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      if (canvas) setTimeout(() => void canvas.commands.run('app.mode', { value: 'focus' }), 50);
    }, []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} onReady={onReady} />
      </div>
    );
  }
};
