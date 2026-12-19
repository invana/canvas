/**
 * **`<ModellerApp>`'s right-click menus** — a type, an edge, a selection and the
 * canvas, as item lists merged by key (`MODELLER_MENUS`).
 *
 * | Right-click | Rows |
 * |---|---|
 * | a type | Inspect · Centre on it · Pin · Hide · Copy id |
 * | an edge | Inspect · Select its two ends · Hide |
 * | two or more selected | Pin all · Hide · Clear selection |
 * | the canvas | Layout… · **Detail** ▸ (circles · cards · schema) · **Edges** ▸ (straight · orthogonal · curved · rounded) · Fit to screen │ Collapse every model · Expand every model │ Undo · Redo │ Present · Minimap ✓ · Background grid ✓ · Highlight neighbours ✓ · Lock the view │ Export… |
 *
 * *Node type here* (N) heads the canvas menu when the host passes `addType`
 * (see `NodeTool`); this host passes none, so the row is left out.
 *
 * The board writes nothing to the schema — the host's `data` does — so the verbs
 * that write are the host's, added by key. This story adds **Delete from the
 * draft** to a type and an edge, running a host command that only logs.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo, useState } from 'react';
import { ModellerApp, type AppSpec } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { Eyebrow, PanelBox } from '@invana/ui';
import { airwaysSchema } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/Menus', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

const DRAFT_DELETE = 'draft.delete';
const DELETE = { type: 'command' as const, key: 'draft-delete', command: DRAFT_DELETE, label: 'Delete from the draft', destructive: true };

export const Menus: Story = {
  render: function Render() {
    const data = useMemo(airwaysSchema, []);
    const [log, setLog] = useState<string[]>([]);
    const overrides = useMemo<AppSpec>(
      () => ({ menus: { node: [{ type: 'divider', key: 'd-draft' }, DELETE], edge: [{ type: 'divider', key: 'd-draft' }, DELETE] } }),
      []
    );
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      canvas?.commands.register(DRAFT_DELETE, {
        label: 'Delete from the draft',
        run: (_c, args) => {
          const t = (args as { target?: { kind: string; id?: string } } | undefined)?.target;
          if (t?.id) setLog((l) => [`delete ${t.kind} ${t.id}`, ...l].slice(0, 8));
        }
      });
    }, []);
    return (
      <div className="flex h-screen">
        <div className="min-w-0 flex-1">
          <ModellerApp data={data} summary={{ title: 'Right-click a type, an edge or the canvas' }} overrides={overrides} onReady={onReady} />
        </div>
        <PanelBox title="Host commands" className="w-64 shrink-0">
          {log.length ? log.map((line, i) => <Eyebrow key={`${i}-${line}`}>{line}</Eyebrow>) : <Eyebrow>nothing yet</Eyebrow>}
        </PanelBox>
      </div>
    );
  }
};
