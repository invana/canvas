/**
 * A toolbar made by **merging overrides into a preset by key** — the host
 * changes items without copying the list. The defaults are
 * `EXPLORER_TOOLBAR_ITEMS` (layout · run · select mode · edge routing · fit ·
 * lock); the overrides:
 *
 * - `{ key: 'lock', hidden: true }` — removes Lock;
 * - `{ key: 'fit', label: 'Fit graph' }` — changes only Fit's tooltip;
 * - `'grid'` with `after: 'fit'` — adds the catalog's grid toggle after Fit;
 * - `'zoom-in'`, `'zoom-out'` — plain strings: catalog items with their defaults, at the end.
 *
 * `resolveToolbarItem` is the item catalog that turns the keys into items.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { mergeItems, type ToolbarItemEntry } from '@invana/canvas';
import { Toolbar } from '@invana/canvas-react';
import { EXPLORER_TOOLBAR_ITEMS, GraphCanvasApp, resolveToolbarItem } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/ToolbarMergeByKey' };
export default meta;
type Story = StoryObj;

const OVERRIDES: ToolbarItemEntry[] = [
  { key: 'lock', hidden: true },
  { key: 'fit', label: 'Fit graph' },
  { key: 'grid', after: 'fit' },
  'zoom-in',
  'zoom-out',
];

const ITEMS = mergeItems(EXPLORER_TOOLBAR_ITEMS, OVERRIDES, resolveToolbarItem);

export const ToolbarMergeByKey: Story = {
  name: 'Toolbar merge by key',
  render: () => (
    <GraphCanvasApp data={lesMiserables} showHeader={false}>
      <Toolbar id="explore" position="top" items={ITEMS} />
    </GraphCanvasApp>
  ),
};
