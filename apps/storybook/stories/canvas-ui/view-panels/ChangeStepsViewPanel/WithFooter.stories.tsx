/**
 * **`ChangeStepsViewPanel` — with the host's act.** The same draft with *Review
 * and publish* under the rows (the host's button), and a step already taken
 * back: struck, "taken back", no *Revert*.
 *
 * See `docs/rfcs/feat/2026-12-21-a-viewer-cannot-see-or-take-back-what-they-changed-on-a-board.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import type { CanvasConfig } from '@invana/canvas';
import { ChangeStepsViewPanel, GraphCanvasApp, type ChangeStep } from '@invana/canvas-ui';
import { Button, PanelContent } from '@invana/ui';
import { airports } from '../FindInCanvasViewPanel/airports';

const AT = new Date('2026-12-21T10:41:00').getTime();

/** The board's Modeller draft: three staged steps, a host's own list. */
const DRAFT: ChangeStep[] = [
  { id: 's3', title: 'Renamed elev → elevation', at: AT + 3 * 60_000, kind: 'change' },
  { id: 's2', title: 'Connected airport → country (contains)', at: AT + 60_000, kind: 'add' },
  { id: 's1', title: 'Added type Terminal', at: AT, kind: 'add' },
];

const meta: Meta = { title: 'canvas-ui/view-panels/ChangeStepsViewPanel/WithFooter' };
export default meta;
type Story = StoryObj;

const CONFIG: CanvasConfig = { layoutPreset: { id: 'network' } };

export const WithFooterStory: Story = {
  name: 'WithFooter',
  render: function Render() {
    const data = useMemo(() => airports(), []);
    const [steps] = useState<ChangeStep[]>(() => [{ id: 's4', title: 'Took back: Renamed elev → elevation', at: AT + 4 * 60_000 }, { ...DRAFT[0]!, takenBack: true }, ...DRAFT.slice(1)]);
    return (
      <GraphCanvasApp
        data={data}
        config={CONFIG}
        header={{ title: 'ChangeStepsViewPanel · WithFooter' }}
        right={{
          content: () => (
            <PanelContent titleText="Changes">
              <ChangeStepsViewPanel steps={steps} heading="Draft v2 of AirRoutes · 3 staged" onRevert={(id) => console.info('revert', id)} footer={<Button variant="outline" size="sm">Review and publish</Button>} className="p-2" />
            </PanelContent>
          ),
          defaultSize: '340px',
        }}
      />
    );
  },
};
