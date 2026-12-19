/**
 * **`<ModellerApp>` in Present** — the board's view mode. The pill, the
 * summary chip, the rail, the minimap and its bar all step aside; the open
 * panel closes. One control stays: *Leave Present*. Esc or ⌘\ return to
 * Model, the minimap as it was.
 *
 * This story opens in Present (`app.mode` → `present` once the board is up).
 * The pill's last icon and the board menu's *Present* row are the ways in.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { airwaysBoard } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/Present', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const Present: Story = {
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      void canvas?.commands.run('app.mode', { value: 'present' });
    }, []);
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Global model', facts: '4 models' }} onReady={onReady} />
      </div>
    );
  },
};
