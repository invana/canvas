/**
 * **Detail ▸ Circles with each type's own icon** (`Main` in the canvas design). A host passes
 * a type's icon as `data.icon: 'lucide/<name>'` (a name of `TYPE_ICONS`); a type with none
 * draws the hexagon (*continent* here). The icons come from `TYPE_ICON_SET`, which the
 * board's layer carries, so nothing is fetched.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import type { GraphData } from '@invana/graph';
import { airwaysBoard } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/TypeIcons/Circles', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const CirclesStory: Story = {
  name: 'Circles',
  render: function Render() {
    const data = useMemo(() => {
      // Each type's icon, as a host passes it; continent has none.
      const icon: Record<string, string> = {
        airport: 'plane', country: 'flag', City: 'building-2', Country: 'globe', Article: 'newspaper',
        Publisher: 'megaphone', Airline: 'briefcase', Route: 'route', Account: 'user', Tweet: 'message-square',
        Hashtag: 'hash', Deal: 'handshake', Sponsor: 'badge-dollar-sign',
      };
      const all = airwaysBoard();
      const nodes = all.nodes.map((n) => {
        const name = icon[n.id.split('.').pop() ?? ''];
        const { icon: _old, ...rest } = n.data as Record<string, unknown>;
        return { ...n, data: name ? { ...rest, icon: `lucide/${name}` } : rest };
      });
      return { ...all, nodes } as GraphData;
    }, []);
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Global model', facts: '4 models' }} initialDetail="high" />
      </div>
    );
  },
};
