/**
 * **`<ModellerApp>` on its presets** — the board chrome (tool pill, summary chip, rail, minimap and zoom) over a schema drawn as frames of types, laid
 * out by ELK. The host passes data only: `MODELLER_CONFIG` and
 * `SCHEMA_DETAIL` are the board's defaults.
 *
 * | Do | What happens |
 * |---|---|
 * | **Detail** in the summary chip, top left | Circles · Cards · Schema; live, nothing remounts |
 * | hover a type | its description and one row per property |
 * | hover an edge | its type, and the rows it carries |
 * | double-click a frame | it collapses, and ELK re-flows |
 *
 * Frames and types wear `data.hue` — a slot of the theme's categorical ramp —
 * so switching the theme recolours them.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import { airwaysSchema } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/ModellerApp' };
export default meta;
type Story = StoryObj;

export const Story: Story = {
  name: 'ModellerApp',
  render: function Render() {
    const data = useMemo(airwaysSchema, []);
    return <ModellerApp data={data} summary={{ title: 'Airways — every model' }} message="Hover a type for its properties" />;
  }
};
