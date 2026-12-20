/**
 * **A World's lens with each type's own icon** (`worlds` board). A host passes a type's
 * icon as `data.icon: 'lucide/<name>'`; *continent* has none and draws the hexagon; the
 * hidden *Source* keeps its icon, muted. Every icon comes from `TYPE_ICON_SET`, with no
 * network.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { MODELLER_LENS_HIDDEN_EDGE, ModellerApp } from '@invana/canvas-ui';
import type { GraphData } from '@invana/graph';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/Lens/Icons', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const IconsStory: Story = {
  name: 'Icons',
  render: function Render() {
    const data = useMemo(
      () =>
        ({
          nodes: [
            { id: 'airport', type: 'type', data: { label: 'airport · 1,204', hue: 1, icon: 'lucide/plane' } },
            { id: 'country', type: 'type', data: { label: 'country · 31', hue: 1, icon: 'lucide/flag' } },
            { id: 'continent', type: 'type', data: { label: 'continent · 1', hue: 1 } },
            { id: 'City', type: 'type', data: { label: 'City · 64', hue: 2, icon: 'lucide/building-2' } },
            { id: 'Country', type: 'type', data: { label: 'Country · 31', hue: 2, icon: 'lucide/globe' } },
            { id: 'Article', type: 'type', data: { label: 'Article · 2,140', hue: 2, icon: 'lucide/newspaper' } },
            { id: 'Source', type: 'type', data: { label: 'Source · hidden', hidden: true, icon: 'lucide/megaphone' } },
          ],
          edges: [
            { id: 'route', source: 'airport', target: 'airport', type: 'edge', data: { label: 'route · 41,250' } },
            { id: 'in-country', source: 'airport', target: 'country', type: 'edge', data: { label: 'IN_COUNTRY' } },
            { id: 'contains', source: 'continent', target: 'airport', type: 'edge', data: { label: 'contains' } },
            { id: 'served-by', source: 'City', target: 'airport', type: 'edge', data: { label: 'SERVED_BY' } },
            { id: 'city-country', source: 'City', target: 'Country', type: 'edge', data: { label: 'IN' } },
            { id: 'about', source: 'Article', target: 'City', type: 'edge', data: { label: 'ABOUT' } },
            { id: 'published-by', source: 'City', target: 'Source', type: MODELLER_LENS_HIDDEN_EDGE, data: { label: 'PUBLISHED_BY' } },
          ],
        }) as unknown as GraphData,
      [],
    );
    return (
      <div className="h-[440px] w-[900px] border">
        <ModellerApp variant="lens" data={data} />
      </div>
    );
  },
};
