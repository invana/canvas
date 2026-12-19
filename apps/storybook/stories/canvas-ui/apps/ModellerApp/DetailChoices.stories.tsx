/**
 * **The Detail switch, open.** The summary chip's `Detail: Cards ▾` lists the
 * three levels with the line the canvas design gives each — Circles · "A model
 * folds to one node", Cards · "A card per type (the default)", Schema · "Every
 * property with its type and key". The lines come from `SCHEMA_DETAIL.descriptions`
 * through the `modeller.detail` command's options (`ToolbarChoiceOption.description`).
 * The story opens the dropdown once the board is up.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import { airwaysBoard } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/DetailChoices', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const DetailChoices: Story = {
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'AirRoutes · Board', facts: 'v1 → v2 draft' }} />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const find = () => [...canvasElement.querySelectorAll('button')].find((b) => b.textContent?.startsWith('Detail'));
    for (let i = 0; i < 100 && !find(); i++) await new Promise((r) => setTimeout(r, 100));
    // The kit's dropdown opens on pointer-down, as a real press does.
    const trigger = find();
    trigger?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, pointerType: 'mouse' }));
  },
};
