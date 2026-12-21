/**
 * **`inspect: 'panel'` — the rail, always.** A host that wants a click to open
 * the rail's Element panel in every mode, as Explorer did before the card at the
 * node, sets `policies={{ inspect: 'panel' }}`. Valjean is clicked: the rail opens
 * and no card appears at the node. (`'none'` opens nothing.)
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ExplorerApp } from '@invana/canvas-ui';
import type { ClickInspectBehaviour, GraphCanvas } from '@invana/graph';
import { valjeanScenes } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/ElementPopover/PanelSetting' };
export default meta;
type Story = StoryObj;

export const PanelSettingStory: Story = {
  name: 'PanelSetting',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    const policies = useMemo(() => ({ inspect: 'panel' as const }), []);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      if (!canvas) return;
      // Click Valjean once the board has settled (and opened its own first panel).
      const off = canvas.events.on('layout:run:end', () => {
        off();
        canvas.behaviours.get<ClickInspectBehaviour>('click-inspect')?.setTarget({ kind: 'node', id: 'Valjean' });
      });
    }, []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} policies={policies} onReady={onReady} />
      </div>
    );
  },
};
