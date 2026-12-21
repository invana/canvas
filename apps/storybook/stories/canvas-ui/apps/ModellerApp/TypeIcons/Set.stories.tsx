/**
 * **Every icon of the type icon set** (`TYPE_ICONS`), on the board at Detail ▸ Circles:
 * one type per icon, named with it, the models' hues in turn. The last is the hexagon,
 * what a type with none draws (`TYPE_ICON_FALLBACK`). Nothing is fetched.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp, TYPE_ICONS, TYPE_ICON_FALLBACK, typeIconId } from '@invana/canvas-ui';
import type { GraphData } from '@invana/graph';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/TypeIcons/Set', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const SetStory: Story = {
  name: 'Set',
  render: function Render() {
    const data = useMemo(
      () =>
        ({
          nodes: [...TYPE_ICONS, TYPE_ICON_FALLBACK].map((icon, i) => ({
            id: icon.name,
            type: 'type',
            data: { label: icon.name, hue: (i % 8) + 1, icon: typeIconId(icon.name) },
          })),
          edges: [],
        }) as unknown as GraphData,
      [],
    );
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Type icons', facts: `${TYPE_ICONS.length} + the hexagon` }} initialDetail="high" />
      </div>
    );
  },
};
