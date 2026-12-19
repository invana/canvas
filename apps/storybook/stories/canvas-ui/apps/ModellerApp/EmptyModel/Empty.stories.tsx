/**
 * **`<ModellerApp>` — a model with no types yet.** *Scratch* is drawn as an
 * empty frame: a `SCHEMA_FRAME_EMPTY_TYPE` node, sized, not a group (a group
 * with no members has nothing to size it). The node tool is in hand: a click
 * inside *Scratch* hands `onPlace(at, 'Scratch')` the empty model's frame id,
 * the same id form as any frame's — here the readout on the message line says
 * what the host was handed; the host adds nothing.
 *
 * | Do | What happens |
 * |---|---|
 * | click inside *Scratch* | `onPlace(at, 'Scratch')` (`throughTypes: [SCHEMA_FRAME_EMPTY_TYPE]`) |
 * | click inside AirRoutes | `onPlace(at, 'AirRoutes')` (`throughGroups`) |
 * | click outside every frame | `onPlace(at, null)` |
 * | click a type card | nothing: the card takes the click |
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ModellerApp, type ModellerAddType } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { airwaysWithEmptyModel } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/EmptyModel/Empty', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const EmptyStory: Story = {
  name: 'Empty',
  render: function Render() {
    const data = useMemo(airwaysWithEmptyModel, []);
    // The refusal line is the board's one place to say something: it reads back what onPlace was handed.
    const addType = useMemo<ModellerAddType>(
      () => ({
        label: 'Node type (N)',
        onPlace: (at, frameId) => `onPlace at (${Math.round(at.x)}, ${Math.round(at.y)}) in ${frameId ?? 'no frame'}`,
      }),
      [],
    );
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      void canvas?.commands.run('tool.active', { value: 'add' });
    }, []);
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Airways · Board', facts: 'Scratch has no types' }} addType={addType} onReady={onReady} />
      </div>
    );
  },
};
