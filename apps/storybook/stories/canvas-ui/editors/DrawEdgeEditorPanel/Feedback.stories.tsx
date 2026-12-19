/**
 * `<DrawEdgeEditorPanel>` from `@invana/canvas-ui` — the schema-driven form for
 * a `DrawEdgeBehaviour`'s options, docked into a `<GraphCanvasApp>`'s `right`
 * region. Drag from one node onto another: the source and the node under the
 * cursor wear the *Source state* / *Target state* (`highlighted` here), the
 * line takes its colour from *Preview colour role*. **Apply** writes the
 * options live.
 *
 * | Field | Option |
 * |---|---|
 * | Source state · Target state | `sourceState` · `targetState` |
 * | Dim state | `dimState` (the state `canDrop`'s refusals wear; empty: none) |
 * | Preview colour role | `draftStyle.colorRole` |
 *
 * `draftLabel`, `describeDrop` and `canDrop` are callbacks, so they are not on
 * the form; `story:graph/Behaviours/DrawEdge/Feedback` shows them. `config`
 * turns the bundle's `drag-node` off (it starts on the same press).
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import type { CanvasConfig } from '@invana/canvas';
import { DrawEdgeBehaviour } from '@invana/canvas-react';
import { DrawEdgeEditorPanel, drawEdgeFormToOptions, drawEdgeOptionsToForm, GraphCanvasApp } from '@invana/canvas-ui';
import type { GraphData } from '@invana/graph';

const meta: Meta = { title: 'canvas-ui/editors/DrawEdgeEditorPanel/Feedback' };
export default meta;
type Story = StoryObj;

export const FeedbackStory: Story = {
  name: 'Feedback',
  render: function Render() {
    const options = useMemo(
      () => ({ sourceState: 'highlighted', targetState: 'highlighted', draftStyle: { colorRole: 'accent', width: 2 } }),
      [],
    );
    const config = useMemo(
      () =>
        ({
          layers: { graph: { node: { style: { shape: { kind: 'circle', radius: 24 }, labelPlacement: 'center' } } } },
          behaviours: { 'drag-node': { enabled: false }, 'draw-edge': { enabled: true, ...options } },
        }) as unknown as CanvasConfig,
      [options],
    );
    const data = useMemo(
      () =>
        ({
          nodes: [
            { id: 'a', position: { x: -120, y: -60 }, style: { labelText: 'A' } },
            { id: 'b', position: { x: 120, y: -60 }, style: { labelText: 'B' } },
            { id: 'c', position: { x: -120, y: 80 }, style: { labelText: 'C' } },
            { id: 'd', position: { x: 120, y: 80 }, style: { labelText: 'D' } },
          ],
          edges: [],
        }) as unknown as GraphData,
      [],
    );
    return (
      <GraphCanvasApp
        data={data}
        config={config}
        header={{ title: 'Draw Edge Editor — drag feedback' }}
        right={{
          content: (ctx) => (
            <DrawEdgeEditorPanel
              defaults={drawEdgeOptionsToForm(options)}
              onSubmit={(values) => ctx.canvas?.update({ behaviours: { 'draw-edge': { ...drawEdgeFormToOptions(values) } } })}
            />
          ),
          defaultSize: 28,
        }}
      >
        <DrawEdgeBehaviour id="draw-edge" targetLayerId="graph" {...options} />
      </GraphCanvasApp>
    );
  },
};
