/**
 * **`ChangeStepsViewPanel` — a host's draft.** The board's Modeller draft, as a
 * host would pass it: "Draft v2 of AirRoutes · 3 staged" above three steps,
 * each with its time and *Revert*. *Revert* here drops the step from the
 * host's list (the host decides what reverting a staged step means).
 *
 * See `docs/rfcs/feat/2026-12-21-a-viewer-cannot-see-or-take-back-what-they-changed-on-a-board.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import type { CanvasConfig } from '@invana/canvas';
import { ChangeStepsViewPanel, GraphCanvasApp, type ChangeStep } from '@invana/canvas-ui';
import { PanelContent } from '@invana/ui';
import { airports } from '../FindInCanvasViewPanel/airports';

const AT = new Date('2026-12-21T10:41:00').getTime();

/** The board's Modeller draft: three staged steps, a host's own list. */
const DRAFT: ChangeStep[] = [
  { id: 's3', title: 'Renamed elev → elevation', at: AT + 3 * 60_000, kind: 'change' },
  { id: 's2', title: 'Connected airport → country (contains)', at: AT + 60_000, kind: 'add' },
  { id: 's1', title: 'Added type Terminal', at: AT, kind: 'add' },
];

const meta: Meta = { title: 'canvas-ui/view-panels/ChangeStepsViewPanel/Steps' };
export default meta;
type Story = StoryObj;

const CONFIG: CanvasConfig = { layoutPreset: { id: 'network' } };

export const StepsStory: Story = {
  name: 'Steps',
  render: function Render() {
    const data = useMemo(() => airports(), []);
    const [steps, setSteps] = useState<ChangeStep[]>(DRAFT);
    return (
      <GraphCanvasApp
        data={data}
        config={CONFIG}
        header={{ title: 'ChangeStepsViewPanel · Steps' }}
        right={{
          content: () => (
            <PanelContent titleText="Changes">
              <ChangeStepsViewPanel steps={steps} heading={`Draft v2 of AirRoutes · ${steps.length} staged`} onRevert={(id) => setSteps((s) => s.filter((x) => x.id !== id))} className="p-2" />
            </PanelContent>
          ),
          defaultSize: '340px',
        }}
      />
    );
  },
};
