/**
 * **`<ModellerApp addType>` — the first type of an empty model, named on the
 * board.** *Scratch* has no types, so its frame is a `SCHEMA_FRAME_EMPTY_TYPE`
 * node. The node tool places a type inside it (`onPlace(at, 'Scratch')`); the
 * host adds a pending card at the point, in *Scratch*, and returns `{ id }`;
 * *Scratch*, no longer empty, is drawn as a frame (`SCHEMA_FRAME_TYPE`) round
 * the card, and the board opens the name field over the card's title —
 * bringing it into view when the re-run layout framed the board elsewhere.
 *
 * | Do | What happens |
 * |---|---|
 * | type a name, Enter | `onName(id, name)` — the host stages the type and selects it |
 * | Esc, or leave the field empty | `onDrop(id)` — the pending card goes; *Scratch* is empty again |
 * | click inside *Scratch* again | another pending card there |
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useMemo, useState } from 'react';
import {
  MODELLER_ADD_TYPE_COMMAND,
  ModellerApp,
  SCHEMA_FRAME_EMPTY_TYPE,
  SCHEMA_FRAME_TYPE,
  SCHEMA_LAYER,
  type ModellerAddType,
  type ModellerSelection,
} from '@invana/canvas-ui';
import type { GraphCanvas, GraphData, GraphLayer, GraphNode } from '@invana/graph';
import { airwaysWithEmptyModel } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/EmptyModel/FirstType', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const FirstTypeStory: Story = {
  name: 'FirstType',
  render: function Render() {
    const base = useMemo(airwaysWithEmptyModel, []);
    const [placed, setPlaced] = useState<GraphNode[]>([]);
    const [selected, setSelected] = useState<ModellerSelection>(null);
    const [canvas, setCanvas] = useState<GraphCanvas | null>(null);
    // Scratch is drawn empty while it holds nothing; a card in it — the pending one too — makes it a frame round the card.
    const held = placed.some((x) => x.parentId === 'Scratch');
    const data = useMemo(
      () =>
        ({
          ...base,
          nodes: [
            ...base.nodes.map((x) => (x.id === 'Scratch' ? { ...x, type: held ? SCHEMA_FRAME_TYPE : SCHEMA_FRAME_EMPTY_TYPE } : x)),
            ...placed,
          ],
        }) as GraphData,
      [base, placed, held],
    );

    // The host: a pending card where the tool clicked (`{ id }` opens the name field); Enter stages it, Esc takes it out.
    const addType = useMemo<ModellerAddType>(() => {
      let n = 0;
      return {
        label: 'Node type (N)',
        onPlace: (at, frameId) => {
          if (!frameId) return "Pick a model's frame first.";
          const id = `pending-${++n}`;
          setPlaced((list) => [
            ...list,
            {
              id,
              type: id,
              position: at,
              parentId: frameId,
              data: { label: '', frame: frameId, hue: 6, description: 'Name it, Enter to keep · Esc to drop', properties: [] },
            } as unknown as GraphNode,
          ]);
          return { id };
        },
        onName: (id, name) => {
          const typeId = `Scratch.${name}`;
          setPlaced((list) =>
            list.map((x) =>
              x.id === id
                ? ({ ...x, id: typeId, type: typeId, data: { ...(x.data as object), label: name, description: 'Staged in the v1 draft.' } } as unknown as GraphNode)
                : x,
            ),
          );
          setSelected({ kind: 'node', id: typeId });
          return null;
        },
        onDrop: (id) => setPlaced((list) => list.filter((x) => x.id !== id)),
      };
    }, []);

    // Once the board is laid out: the node tool in hand, a type placed in the middle of the empty Scratch frame.
    useEffect(() => {
      if (!canvas) return;
      const timer = setTimeout(() => {
        const b = canvas.layers.get<GraphLayer>(SCHEMA_LAYER)?.getRenderer()?.getShapeWorldBounds('Scratch');
        void canvas.commands.run('tool.active', { value: 'add' });
        void canvas.commands.run(MODELLER_ADD_TYPE_COMMAND, {
          target: { world: b ? { x: b.x + b.width / 2, y: b.y + b.height / 2 } : { x: 0, y: 0 } },
        });
      }, 1500);
      return () => {
        clearTimeout(timer);
      };
    }, [canvas]);

    return (
      <div className="h-screen">
        <ModellerApp
          data={data}
          summary={{ title: 'Airways · Board', facts: 'Scratch has no types' }}
          addType={addType}
          selected={selected}
          onSelect={setSelected}
          onReady={setCanvas}
        />
      </div>
    );
  },
};
