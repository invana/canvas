/**
 * **The app's right-click menus — every verb by catalog key.** An app's
 * `menus` open on the empty board, a node, a relationship, or a selection of
 * two or more, each headed by what it is for (`Board · Network`, `@jack · User`
 * with the type's colour, `Selection · 4 nodes`). Rows are the same JSON items a
 * toolbar holds; the menu adds `args.target` — what was right-clicked — to each
 * command it runs, and `{type}` in a label is the target's:
 *
 * | Menu | Rows | Edit adds |
 * |---|---|---|
 * | Board | Layout… (the card at the pointer) · Fit · Undo · Redo · Minimap · Lock the view | *Add a node here* |
 * | Node | Centre on it · Hide · Hide every *type* · Copy id | *Delete* (red, last) |
 * | Relationship | Select its two nodes · Hide | *Delete* |
 * | Selection | Hide · Clear selection | *Delete* |
 *
 * Box-select (Shift-drag) a few nodes, then right-click one of them for the
 * selection menu. Switch to Edit from the row to see the Edit rows join.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import type { CanvasConfig, ToolbarItemPatch } from '@invana/canvas';
import { AppModes, MiniMapLayer, Toolbar, type AppModeSpec } from '@invana/canvas-react';
import { ElkLayout } from '@invana/canvas-react/elk';
import { AppLayoutPopover, GraphCanvasApp, type AppSpec } from '@invana/canvas-ui';
import { twitterActivity } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/AppContextMenus' };
export default meta;
type Story = StoryObj;

const MODES: AppModeSpec[] = [
  { id: 'explore', label: 'Explore', icon: 'compass', description: 'Look, ask and expand' },
  { id: 'edit', label: 'Edit', icon: 'pencil', description: 'Add, change and delete data' }
];

const CONFIG: CanvasConfig = { layoutPreset: { id: 'network' } };

const ERASE: ToolbarItemPatch = { key: 'erase', label: 'Delete', shortcut: '⌫', destructive: true, modes: ['edit'] };

const APP: AppSpec = {
  menus: {
    canvas: [
      { key: 'add-here', modes: ['edit'] },
      { type: 'divider', key: 'd-add', modes: ['edit'] },
      'layout-menu',
      { key: 'fit', label: 'Fit to screen', shortcut: '⇧1' },
      { type: 'divider', key: 'd-history' },
      { key: 'undo', shortcut: '⌘Z' },
      { key: 'redo', shortcut: '⇧⌘Z' },
      { type: 'divider', key: 'd-view' },
      'show-minimap',
      { key: 'lock', label: 'Lock the view' }
    ],
    node: ['focus', { type: 'divider', key: 'd-hide' }, { key: 'hide', shortcut: 'H' }, 'hide-type', 'copy-id', { type: 'divider', key: 'd-edit', modes: ['edit'] }, ERASE],
    edge: ['select-ends', 'hide', { type: 'divider', key: 'd-edit', modes: ['edit'] }, ERASE],
    selection: ['hide', 'clear-selection', { type: 'divider', key: 'd-edit', modes: ['edit'] }, ERASE]
  }
};

export const AppContextMenusStory: Story = {
  name: 'AppContextMenus',
  render: () => {
    const data = useMemo(() => twitterActivity, []);
    return (
      <GraphCanvasApp data={data} config={CONFIG} app={APP} header={{ title: 'AppContextMenus' }}>
        <AppModes modes={MODES} />
        {/* Tree, Flow and Radial are ELK presets — without it the Layout card offers Network alone. */}
        <ElkLayout id="elk" targetLayerId="graph" />
        <MiniMapLayer backgroundLayerId="background" position="bottom-left" />
        <Toolbar id="row" region="top-left" offset={12} surface="hairline" items={[{ type: 'widget', widget: 'app-mode' }]} />
        <Toolbar
          id="hint"
          region="footer-left"
          items={[{ type: 'text', text: 'Right-click the board, a node or a relationship · Shift-drag to select several' }]}
        />
        <AppLayoutPopover />
      </GraphCanvasApp>
    );
  }
};
