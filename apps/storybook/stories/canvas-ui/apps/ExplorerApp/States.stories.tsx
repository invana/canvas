/**
 * **Element states — one vocabulary, set on the element.** `<ExplorerApp>` on
 * Valjean's scenes, each story showing one state. States are engine state on a
 * node or an edge, drawn with default overlays and never a per-app style; they
 * combine with selected, hovered and pinned.
 *
 * | Story | State or piece | Set by | Drawn as |
 * |---|---|---|---|
 * | Proposed | `proposed` | the assistant | a dashed violet ring — a suggestion, not data |
 * | Staged | `staged` | the draft | a solid blue ring — not saved yet |
 * | Added | `added` | Expand | a green glow; the host clears it |
 * | Drift | `drift` | the host | an amber `!` badge |
 * | HiddenChip | `graph.hiddenCount` · `graph.showAll` | right-click → *Hide* | `3 hidden · Show all`, drawn while any is hidden |
 * | Masked | `hints: { key: 'masked' }` | the host | `••••` in the element card |
 * | Combined | all of them | — | a node that is staged, selected and pinned at once |
 *
 * A hidden type is not an element state: the canvas says so through
 * `canvas.showMessage`, shown by `CanvasMessageBar`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo, useState } from 'react';
import { Toolbar } from '@invana/canvas-react';
import { ElementCard, ExplorerApp, catalogItems } from '@invana/canvas-ui';
import type { GraphCanvas, GraphLayer } from '@invana/graph';
import { valjeanScenes } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/States' };
export default meta;
type Story = StoryObj;

/** Run `apply` once the layer holds `probe` — the data may land after the canvas is ready. */
function whenLoaded(canvas: GraphCanvas | null, probe: string, apply: (layer: GraphLayer) => void): void {
  const layer = canvas?.layers.get<GraphLayer>('graph');
  if (!layer) return;
  if (layer.store.hasNode(probe)) apply(layer);
  else {
    const off = layer.events.on('data:changed', () => {
      off();
      apply(layer);
    });
  }
}

/** Valjean's edges to the first `n` others, by id. */
const edgesOf = (layer: GraphLayer, node: string, n: number): string[] =>
  [...layer.store.edges()]
    .filter((e) => e.source === node || e.target === node)
    .slice(0, n)
    .map((e) => e.id);

/** An Explorer that names a state on a few nodes and the edges between them. */
function StateBoard({ state, nodes }: { state: string; nodes: string[] }) {
  const data = useMemo(valjeanScenes, []);
  const onReady = useCallback(
    (canvas: GraphCanvas | null) =>
      whenLoaded(canvas, 'Valjean', ({ store }) => {
        for (const id of nodes) store.setNodeState(id, state);
        for (const id of edgesOf(canvas!.layers.get<GraphLayer>('graph')!, nodes[0]!, 2)) store.setEdgeState(id, state);
      }),
    [state, nodes],
  );
  return (
    <div className="h-screen">
      <ExplorerApp data={data} onReady={onReady} />
    </div>
  );
}

export const ProposedStory: Story = {
  name: 'Proposed',
  render: () => <StateBoard state="proposed" nodes={['Javert', 'Cosette']} />,
};

export const StagedStory: Story = {
  name: 'Staged',
  render: () => <StateBoard state="staged" nodes={['Marius', 'Fantine']} />,
};

export const AddedStory: Story = {
  name: 'Added',
  render: () => <StateBoard state="added" nodes={['Gavroche', 'Thenardier']} />,
};

export const DriftStory: Story = {
  name: 'Drift',
  render: () => <StateBoard state="drift" nodes={['Javert']} />,
};

/** The hidden chip, a catalog widget a host drops into any toolbar by key. */
export const HiddenChipStory: Story = {
  name: 'HiddenChip',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    const items = useMemo(() => catalogItems(['hidden-chip']), []);
    const onReady = useCallback(
      (canvas: GraphCanvas | null) =>
        whenLoaded(canvas, 'Valjean', ({ store }) => store.hideNodes(['Javert', 'Cosette', 'Marius'])),
      [],
    );
    return (
      <div className="h-screen">
        <ExplorerApp data={data} onReady={onReady}>
          <Toolbar id="hidden-chip" region="bottom" surface="hairline" items={[...items]} />
        </ExplorerApp>
      </div>
    );
  },
};

/** A masked value: the host names the key, and the card never draws it. */
export const MaskedStory: Story = {
  name: 'Masked',
  render: function Render() {
    const data = useMemo(() => {
      const scenes = valjeanScenes();
      return {
        ...scenes,
        nodes: scenes.nodes.map((n) => (n.id === 'Valjean' ? { ...n, data: { ...(n.data as Record<string, unknown> | undefined), prisoner: '24601', clearance: 'secret' } } : n)),
      };
    }, []);
    const [canvas, setCanvas] = useState<GraphCanvas | null>(null);
    return (
      <div className="relative h-screen">
        <ExplorerApp data={data} onReady={setCanvas} />
        {canvas && (
          <div className="bg-background absolute top-16 left-4 z-10 w-72 rounded-md border shadow-md">
            <ElementCard canvas={canvas} elementId="Valjean" size="popover" hints={{ prisoner: 'masked', clearance: 'masked' }} />
          </div>
        )}
      </div>
    );
  },
};

/** Staged, selected and pinned together on one node; the rings stack. */
export const CombinedStory: Story = {
  name: 'Combined',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    const onReady = useCallback(
      (canvas: GraphCanvas | null) =>
        whenLoaded(canvas, 'Valjean', ({ store }) => {
          store.setNodeState('Javert', 'staged');
          store.setNodeState('Javert', 'selected');
          canvas?.store.actions.pinned.pin('graph', ['Javert']);
          store.setNodeState('Cosette', 'proposed');
          store.setNodeState('Cosette', 'drift');
        }),
      [],
    );
    return (
      <div className="h-screen">
        <ExplorerApp data={data} onReady={onReady} defaultPanel="pinned" />
      </div>
    );
  },
};
