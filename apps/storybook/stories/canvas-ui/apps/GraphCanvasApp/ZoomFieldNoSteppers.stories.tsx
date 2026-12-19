/**
 * **The zoom field without − and +** (`zoom-field` with `steppers: false`).
 * The bar reads `78% ▾` · Fit · lock, as the Modeller's board draws it; the
 * field still takes a typed percent and its ▾ still offers the presets and
 * *Fit to screen*. The control is `ZoomField`, which keeps both steppers.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import type { CanvasConfig } from '@invana/canvas';
import { Toolbar, MiniMapLayer } from '@invana/canvas-react';
import { GraphCanvasApp } from '@invana/canvas-ui';
import { twitterActivity } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/ZoomFieldNoSteppers' };
export default meta;
type Story = StoryObj;

const CONFIG: CanvasConfig = { layoutPreset: { id: 'network' } };

/** The board's edge margin; the minimap sits on the 32 px bar, both 184 px wide. */
const EDGE = 12;

export const ZoomFieldNoSteppers: Story = {
  render: () => {
    const data = useMemo(() => twitterActivity, []);
    return (
      <GraphCanvasApp data={data} config={CONFIG} header={{ title: 'ZoomField · no steppers' }}>
        <MiniMapLayer backgroundLayerId="background" position="bottom-left" width={184} height={116} margin={{ x: EDGE, y: EDGE + 32 }} />
        <Toolbar
          id="dock"
          region="bottom-left"
          offset={EDGE}
          surface="hairline"
          items={[
            { type: 'widget', widget: 'zoom-field', options: { steppers: false } },
            { type: 'command', key: 'fit', command: 'camera.fit', icon: 'fit', label: 'Fit to screen (⇧1)' },
            { type: 'toggle', key: 'lock', command: 'view.lock', icon: 'lock-open', activeIcon: 'lock', label: 'Lock the view', activeLabel: 'Unlock the view' }
          ]}
        />
      </GraphCanvasApp>
    );
  }
};
