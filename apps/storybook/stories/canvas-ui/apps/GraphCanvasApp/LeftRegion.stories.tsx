/**
 * **The left section** — an app names one panel body for the left, in its JSON.
 * Framed, it is the layout's resizable section (drag the handle, collapse it);
 * floating, a panel at the top left under the tools. Off by default: an app that
 * names none keeps the whole width for the canvas.
 *
 * Here the left body is the catalog's `legend` panel; a designer names
 * `template-list` (see `DesignerApp`), a host any component it registers by name.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { GraphCanvasApp, type AppSpec } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/LeftRegion' };
export default meta;
type Story = StoryObj;

const LEFT = { component: 'legend', title: 'Legend', defaultSize: 20, width: 240 } as const;

export const Framed: Story = {
  render: function Render() {
    const app = useMemo<AppSpec>(() => ({ layout: 'framed', left: LEFT }), []);
    return <GraphCanvasApp data={lesMiserables} app={app} header={{ title: 'Left section, framed' }} />;
  }
};

export const Floating: Story = {
  render: function Render() {
    const app = useMemo<AppSpec>(
      () => ({ layout: 'floating', left: LEFT, regions: { 'top-left': { surface: 'hairline', items: ['zoom-field', 'fit', 'lock'] } } }),
      []
    );
    return <GraphCanvasApp data={lesMiserables} app={app} showHeader={false} />;
  }
};
