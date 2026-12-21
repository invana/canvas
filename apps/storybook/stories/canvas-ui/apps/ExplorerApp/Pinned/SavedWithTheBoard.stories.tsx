/**
 * **Saved with the board.** Valjean and Javert are pinned, then the board is
 * saved (`exportCanvasState`). *Clear pins* empties the set; *Restore saved
 * board* imports the snapshot (`importCanvasState`) and the pins, badges and
 * Pinned panel come back. The set lives in `view.definition.pinned`, so it
 * travels with the board's definition — a host that saves the board keeps it.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo, useRef } from 'react';
import { exportCanvasState, importCanvasState, type CanvasStateSnapshot } from '@invana/canvas';
import { ExplorerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { Button } from '@invana/ui';
import { valjeanScenes } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/Pinned/SavedWithTheBoard' };
export default meta;
type Story = StoryObj;

export const SavedWithTheBoardStory: Story = {
  name: 'SavedWithTheBoard',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    const canvasRef = useRef<GraphCanvas | null>(null);
    const savedRef = useRef<CanvasStateSnapshot | null>(null);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      canvasRef.current = canvas;
      if (!canvas) return;
      canvas.store.actions.pinned.pin('graph', ['Valjean', 'Javert']);
      savedRef.current = exportCanvasState(canvas);
    }, []);
    return (
      <div className="flex h-screen flex-col">
        <div className="flex gap-2 border-b p-2">
          <Button variant="outline" size="sm" onClick={() => canvasRef.current?.store.actions.pinned.set('graph', [])}>
            Clear pins
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (canvasRef.current && savedRef.current) importCanvasState(canvasRef.current, savedRef.current);
            }}
          >
            Restore saved board
          </Button>
        </div>
        <div className="min-h-0 flex-1">
          <ExplorerApp data={data} defaultPanel="pinned" onReady={onReady} />
        </div>
      </div>
    );
  },
};
