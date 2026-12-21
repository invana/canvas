/**
 * **A lens with a hidden type.** `Source` is passed with `data.hidden` and no
 * hue: a muted ring, dashed; its edge is `lens.hidden`, dashed and faint. Every
 * other type is drawn as in `Lens/Default` (the control).
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import { euLensWithHidden } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/Lens/HiddenTypes', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const HiddenTypes: Story = {
  render: function Render() {
    const data = useMemo(euLensWithHidden, []);
    return (
      <div className="h-[440px] w-[900px] border">
        <ModellerApp variant="lens" data={data} />
      </div>
    );
  },
};
