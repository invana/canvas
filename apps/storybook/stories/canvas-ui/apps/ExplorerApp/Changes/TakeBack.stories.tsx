/**
 * **Changes — take one step back.** The same three steps, then the oldest —
 * *Hid Dubai* — taken back on its own: Dubai is drawn again, the pin and the
 * filter stay, *Hid Dubai* is struck ("taken back") and *Took back: Hid Dubai*
 * heads the list. ⌘Z undoes the take-back.
 *
 * See `docs/rfcs/feat/2026-12-21-a-viewer-cannot-see-or-take-back-what-they-changed-on-a-board.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { boardSteps } from '@invana/canvas';
import { ExplorerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { airports } from '../../../view-panels/FindInCanvasViewPanel/airports';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/Changes/TakeBack' };
export default meta;
type Story = StoryObj;

export const TakeBackStory: Story = {
  name: 'TakeBack',
  render: function Render() {
    const data = useMemo(() => airports(), []);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      if (!canvas) return;
      // Once the board has drawn, do what a viewer would.
      setTimeout(() => {
        const c = canvas.commands;
        c.run('graph.hide', { target: { kind: 'node', id: 'DXB' } });
        c.run('graph.pin', { target: { kind: 'node', id: 'DUB' } });
        c.run('graph.filter', { rules: [{ id: 'r1', type: 'airport', field: 'code', op: 'in', value: ['DUB', 'LHR', 'CDG'] }] });
        const hid = boardSteps(canvas.history).find((s) => s.title === 'Hid Dubai');
        if (hid) canvas.history.takeBack(hid.id);
      }, 400);
    }, []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} defaultPanel="board-changes" onReady={onReady} />
      </div>
    );
  },
};
