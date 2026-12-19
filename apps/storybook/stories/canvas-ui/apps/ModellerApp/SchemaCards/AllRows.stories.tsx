/**
 * **Schema level, every row (the control).** A host's `schemaCard` returning
 * `maxRows: undefined` lifts the cap: every property has a row and there is no
 * count row — the Schema level as it drew before the cap.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import type { SchemaTypeData } from '@invana/graph';
import { airwaysBoard } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/SchemaCards/AllRows', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

const everyRow = (d: SchemaTypeData) => ({ maxRows: undefined, ...(d.frame ? { subtitle: '{data.frame}' } : {}) });

export const AllRowsStory: Story = {
  name: 'AllRows',
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    return (
      <div className="h-screen">
        <ModellerApp data={data} initialDetail="low" schemaCard={everyRow} summary={{ title: 'Global model', facts: 'Schema — every row' }} />
      </div>
    );
  },
};
