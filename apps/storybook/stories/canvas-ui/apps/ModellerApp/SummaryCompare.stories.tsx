/**
 * **The summary chip with a host item** (`md.compare` in the canvas design):
 * `AirRoutes · Board  v1 → v2 draft  Compare ▾  Detail: Cards ▾`. The title
 * and the facts are the host's strings; *Compare* is the host's own choice,
 * bound to its own command and placed with `before: 'detail'` through
 * `summary.items`. Picking a version is logged under the board.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo, useState } from 'react';
import { ModellerApp, type ModellerSummary } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { Eyebrow } from '@invana/ui';
import { oneSchema } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/SummaryCompare', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

const COMPARE = 'host.compare';

export const SummaryCompare: Story = {
  render: function Render() {
    const data = useMemo(() => oneSchema('AirRoutes'), []);
    const [against, setAgainst] = useState('v1');
    const summary = useMemo<ModellerSummary>(
      () => ({
        title: 'AirRoutes · Board',
        facts: 'v1 → v2 draft',
        items: [{ type: 'choice', key: 'compare', command: COMPARE, label: 'Compare', before: 'detail' }],
      }),
      [],
    );
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      let value = 'v1';
      canvas?.commands.register(COMPARE, {
        label: 'Compare',
        value: () => value,
        options: () => [
          { value: 'v1', label: 'v1', description: 'The active version' },
          { value: 'none', label: 'Off', description: 'The draft alone' },
        ],
        run: (c, args) => {
          value = (args as { value?: string } | undefined)?.value ?? value;
          setAgainst(value);
          c.commands.invalidate();
        },
      });
    }, []);
    return (
      <div className="flex h-screen flex-col">
        <div className="min-h-0 flex-1">
          <ModellerApp data={data} summary={summary} onReady={onReady} />
        </div>
        <Eyebrow>comparing against · {against}</Eyebrow>
      </div>
    );
  },
};
