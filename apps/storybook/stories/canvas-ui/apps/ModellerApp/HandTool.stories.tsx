/**
 * **`<ModellerApp>` with Hand in hand.** The pointer tools are `tool.active`:
 * Select ▾ (click · lasso · box) and Hand. In Hand a drag only pans — over a
 * type too — nothing is selected or moved, and the cursor is the open hand.
 * Holding Space borrows Hand from any tool; Esc puts it down.
 *
 * This story opens with Hand in hand (`tool.active` → `hand`).
 *
 * | Do | What happens |
 * |---|---|
 * | drag a type | the board pans; the type stays |
 * | Select ▾ → Lasso, drag round types | they are selected |
 * | Esc | back to Select |
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { airwaysBoard } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/HandTool', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const HandTool: Story = {
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      void canvas?.commands.run('tool.active', { value: 'hand' });
    }, []);
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Hand · drag to pan · Esc for Select' }} onReady={onReady} />
      </div>
    );
  },
};
