/**
 * **`ChangeStepsViewPanel`, empty.** No steps: "Nothing changed yet", and the
 * line under it the host passes.
 *
 * See `docs/rfcs/feat/2026-12-21-a-viewer-cannot-see-or-take-back-what-they-changed-on-a-board.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import type { CanvasConfig } from '@invana/canvas';
import { ChangeStepsViewPanel, GraphCanvasApp, type ChangeStep } from '@invana/canvas-ui';
import { PanelContent } from '@invana/ui';
import { airports } from '../FindInCanvasViewPanel/airports';

const meta: Meta = { title: 'canvas-ui/view-panels/ChangeStepsViewPanel/Empty' };
export default meta;
type Story = StoryObj;

const CONFIG: CanvasConfig = { layoutPreset: { id: 'network' } };

export const EmptyStory: Story = {
  name: 'Empty',
  render: function Render() {
    const data = useMemo(() => airports(), []);
    const [steps] = useState<ChangeStep[]>([]);
    return (
      <GraphCanvasApp
        data={data}
        config={CONFIG}
        header={{ title: 'ChangeStepsViewPanel · Empty' }}
        right={{
          content: () => (
            <PanelContent titleText="Changes">
              <ChangeStepsViewPanel steps={steps} emptyDescription="Steps you take show here, each revertible on its own." className="p-2" />
            </PanelContent>
          ),
          defaultSize: '340px',
        }}
      />
    );
  },
};
