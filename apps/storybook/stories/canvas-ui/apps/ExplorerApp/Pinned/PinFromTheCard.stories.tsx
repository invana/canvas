/**
 * **Pinned — from the node card.** `<ExplorerApp>` with the Pinned panel open
 * and nothing pinned. The third way in, beside the node menu (*P*) and a
 * selection's *Pin all*: click a node for its card, then *Pin*; or open the
 * rail's Element panel and press the pin toggle beside *Focus*. Either way the
 * node joins the Pinned panel and wears a pin badge, and the card's button
 * turns to *Unpin* — also when the pin is made elsewhere.
 *
 * See `docs/rfcs/feat/2026-12-21-a-node-cannot-be-pinned-from-its-card.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ExplorerApp } from '@invana/canvas-ui';
import { valjeanScenes } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/Pinned/PinFromTheCard' };
export default meta;
type Story = StoryObj;

export const PinFromTheCardStory: Story = {
  name: 'PinFromTheCard',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} defaultPanel="pinned" />
      </div>
    );
  },
};
