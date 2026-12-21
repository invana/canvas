/**
 * **The name field with an icon picker** (`addType.iconPicker`, `md.node-tool`).
 * The story places a type in AirRoutes and opens the host's picker over the
 * pending card's icon, left of the name; it picks `plane`. The host's `onIcon`
 * draws it on the pending card, and the name field stays open (a blur into the
 * picker neither keeps nor drops). Enter names the type and the pick reaches
 * `onName` as its third argument. The picker is the host's: here the kit's
 * `Popover` over `TYPE_ICONS`; Studio passes its `IconInput`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useMemo, useRef, useState } from 'react';
import { MODELLER_ADD_TYPE_COMMAND, ModellerApp, SCHEMA_LAYER, TYPE_ICON_FALLBACK, TYPE_ICONS, typeIconId, type ModellerAddType, type ModellerSelection } from '@invana/canvas-ui';
import { Button, Popover, PopoverContent, PopoverTrigger } from '@invana/ui';
import type { GraphCanvas, GraphData, GraphLayer, GraphNode } from '@invana/graph';
import { airwaysBoard } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/NameIt/WithIcon', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const WithIconStory: Story = {
  name: 'WithIcon',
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
        // The pick is drawn on the pending card at once; the host owns `data`.
        onIcon: (id, icon) =>
          setPlaced((list) =>
            list.map((x) => (x.id === id ? ({ ...x, data: { ...(x.data as object), icon: icon ? typeIconId(icon) : undefined } } as unknown as GraphNode) : x)),
          ),
        // The host's picker, drawn over the pending card's icon.
        iconPicker: ({ value, onChange, onOpenChange }) => (
          <Popover onOpenChange={onOpenChange}>
            <PopoverTrigger asChild>
              <Button variant="outline" size="xs" aria-label={`Icon of the new type: ${value ?? 'none'}. Change it`}>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4">
                  <path d={(TYPE_ICONS.find((i) => i.name === value) ?? TYPE_ICON_FALLBACK).path} />
                </svg>
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="grid w-80 grid-cols-7 gap-1 p-3">
              {TYPE_ICONS.map((i) => (
                <Button key={i.name} variant={i.name === value ? 'secondary' : 'ghost'} size="icon-sm" aria-label={i.name} title={i.name} onClick={() => onChange(i.name)}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4">
                    <path d={i.path} />
                  </svg>
                </Button>
              ))}
            </PopoverContent>
          </Popover>
        ),
        onName: (id, name, icon) => {
          const key = name.toLowerCase();
          const taken = [...base.nodes, ...placedRef.current].some(
            (x) => x.id !== id && (x.id.toLowerCase() === `airroutes.${key}` || x.type.toLowerCase() === key),
          );
          if (taken) return `AirRoutes already has a type named ${name}.`;
          const typeId = `AirRoutes.${name}`;
          setPlaced((list) =>
            list.map((x) =>
              x.id === id
                ? ({ ...x, id: typeId, type: name, data: { ...(x.data as object), label: name, description: `Staged in the v2 draft${icon ? `, wearing ${icon}` : ''}.` } } as unknown as GraphNode)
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
      // Then type `Gate`, open the picker and pick the plane, as a person would.
      const typed = setTimeout(() => {
        const input = document.querySelector<HTMLInputElement>('input[aria-label="Name the new type"]');
        if (!input) return;
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, 'Gate');
        input.dispatchEvent(new Event('input', { bubbles: true }));
        document.querySelector<HTMLButtonElement>('button[aria-label^="Icon of the new type"]')?.click();
      }, 2500);
      const picked = setTimeout(() => document.querySelector<HTMLButtonElement>('button[aria-label="plane"]')?.click(), 3200);
      return () => {
        clearTimeout(timer);
        clearTimeout(typed);
        clearTimeout(picked);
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
