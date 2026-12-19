/**
 * **The name field — a refused name.** The story types `country`, a name
 * AirRoutes already has, and presses Enter: the host's `onName` returns the
 * refusal, the hint strip says it in the error tone for four seconds, and the
 * field stays open (marked invalid) with the name in it to fix. Typing clears
 * the mark; Enter tries again.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useMemo, useRef, useState } from 'react';
import { MODELLER_ADD_TYPE_COMMAND, ModellerApp, SCHEMA_LAYER, type ModellerAddType, type ModellerSelection } from '@invana/canvas-ui';
import type { GraphCanvas, GraphData, GraphLayer, GraphNode } from '@invana/graph';
import { airwaysBoard } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/NameIt/Refusal', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const RefusalStory: Story = {
  name: 'Refusal',
  render: function Render() {
    const base = useMemo(airwaysBoard, []);
    const [placed, setPlaced] = useState<GraphNode[]>([]);
    const [selected, setSelected] = useState<ModellerSelection>(null);
    const [canvas, setCanvas] = useState<GraphCanvas | null>(null);
    const data = useMemo(() => ({ ...base, nodes: [...base.nodes, ...placed] }) as GraphData, [base, placed]);
    // The placed types, read when a name comes in.
    const placedRef = useRef(placed);
    placedRef.current = placed;

    // The host: a pending type where the tool clicked (`{ id }` opens the name field); Enter stages it, Esc takes it out.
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
              data: { label: '', frame: frameId, hue: 1, description: 'Name it, Enter to keep · Esc to drop', properties: [] },
            } as unknown as GraphNode,
          ]);
          return { id };
        },
        onName: (id, name) => {
          const key = name.toLowerCase();
          const taken = [...base.nodes, ...placedRef.current].some(
            (x) => x.id !== id && (x.id.toLowerCase() === `airroutes.${key}` || x.type.toLowerCase() === key),
          );
          if (taken) return `AirRoutes already has a type named ${name}.`;
          const typeId = `AirRoutes.${name}`;
          setPlaced((list) =>
            list.map((x) =>
              x.id === id
                ? ({ ...x, id: typeId, type: name, data: { ...(x.data as object), label: name, description: 'Staged in the v2 draft.' } } as unknown as GraphNode)
                : x,
            ),
          );
          setSelected({ kind: 'node', id: typeId });
          return null;
        },
        onDrop: (id) => setPlaced((list) => list.filter((x) => x.id !== id)),
      };
    }, [base]);

    // Once the board is laid out: the node tool in hand, a type placed inside AirRoutes near its bottom-right corner.
    useEffect(() => {
      if (!canvas) return;
      const timer = setTimeout(() => {
        const b = canvas.layers.get<GraphLayer>(SCHEMA_LAYER)?.getRenderer()?.getShapeWorldBounds('AirRoutes');
        void canvas.commands.run('tool.active', { value: 'add' });
        void canvas.commands.run(MODELLER_ADD_TYPE_COMMAND, {
          target: { world: b ? { x: b.x + b.width - 170, y: b.y + b.height - 70 } : { x: 0, y: 0 } },
        });
      }, 1500);
      // Then type `country` and press Enter, as a person would: through the native value setter (React tracks the value it set), then the key.
      const typed = setTimeout(() => {
        const input = document.querySelector<HTMLInputElement>('input[aria-label="Name the new type"]');
        if (!input) return;
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, 'country');
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
      }, 2500);
      return () => {
        clearTimeout(timer);
        clearTimeout(typed);
      };
    }, [canvas]);

    return (
      <div className="h-screen">
        <ModellerApp
          data={data}
          summary={{ title: 'AirRoutes · Board', facts: 'the v2 draft' }}
          addType={addType}
          selected={selected}
          onSelect={setSelected}
          onReady={setCanvas}
        />
      </div>
    );
  },
};
