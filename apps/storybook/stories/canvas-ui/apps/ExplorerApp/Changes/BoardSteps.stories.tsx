/**
 * **Changes while exploring — the board's steps.** A viewer hid Dubai, pinned
 * Dublin Airport and filtered the airports to three; Changes lists the three
 * steps, newest first, each with its time and *Revert*. Hide, pin, filter or
 * expand more and each joins the list.
 *
 * See `docs/rfcs/feat/2026-12-21-a-viewer-cannot-see-or-take-back-what-they-changed-on-a-board.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ExplorerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { airports } from '../../../view-panels/FindInCanvasViewPanel/airports';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/Changes/BoardSteps' };
export default meta;
type Story = StoryObj;

export const BoardStepsStory: Story = {
  name: 'BoardSteps',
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
      }, 400);
    }, []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} defaultPanel="board-changes" onReady={onReady} />
      </div>
    );
  },
};
