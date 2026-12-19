/**
 * **`<ModellerApp>`'s *Layout…* — the board's three presets.** The board menu's
 * *Layout…* opens the preset card at the pointer (`app.layoutPresets`); this
 * story opens it once the board is up.
 *
 * | Preset | A model's types | The models |
 * |---|---|---|
 * | Flow → | layered, left to right | packed in a block |
 * | Tree ↓ | layered, top to bottom | packed in a block |
 * | Packed | packed, no flow | packed in a block |
 *
 * All three drive the board's one ELK layout (`MODELLER_LAYOUT_PRESETS`); the
 * Detail level keeps its spacing whichever is picked.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { airwaysBoard } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/LayoutPresets', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const LayoutPresets: Story = {
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      setTimeout(() => void canvas?.commands.run('app.layoutPresets', { x: 520, y: 140 }), 300);
    }, []);
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Layout… · Flow → · Tree ↓ · Packed' }} onReady={onReady} />
      </div>
    );
  },
};
