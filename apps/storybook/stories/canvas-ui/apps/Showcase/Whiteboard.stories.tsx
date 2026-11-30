/**
 * **Whiteboard — notes, shapes, text, connectors and a frame, on the stock tools.**
 * This is the whiteboard board of `canvas-demos/tools/Whiteboard`, shown here with
 * the other showcase tools, so the two stay one story (re-used, not copied): a
 * retro frame of sticky notes, free text, shapes, curved connectors, Erase, Resize
 * handles and the Element panel for a note's text and colour, all through
 * `<GraphCanvasApp>`.
 *
 * ### Not yet built
 *
 * | Missing | Today |
 * |---|---|
 * | Pen | only a story-local `PenBehaviour` (a sketch, not an engine tool) |
 * | Frames panel | frames exist (`GroupFramesLayer`); no list to rename or jump to them |
 * | Snap and align guides | none |
 *
 * The full gap list and the defects found are in `canvas-demos/tools/Whiteboard`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { WhiteboardStory } from '../../../canvas-demos/tools/Whiteboard.stories';

const meta: Meta = { title: 'canvas-ui/apps/Showcase/Whiteboard', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const Whiteboard: Story = { ...WhiteboardStory, name: 'Whiteboard' };
