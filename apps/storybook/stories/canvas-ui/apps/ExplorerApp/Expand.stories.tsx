/**
 * **Expand · Collapse** — growing the board around a node, page by page, and
 * taking it back. The host gives `<ExplorerApp>` one thing, an `ExpandSource`
 * (here `memoryExpandSource` over a small airways graph, with a network's
 * delay); the board does the rest.
 *
 * | Right-click | Rows |
 * |---|---|
 * | a node | **Expand** (both ways, 25) · **Expand out** → · **Expand in** ← · **Expand along ▸** (the node's edge types each way, counted — fetched as the menu opens) · **Collapse** "N of M" |
 * | a relationship | **Expand along <type>** from both ends, or from either end only |
 * | a selection | **Expand all** (25 each) · out · in · **Collapse all** |
 *
 * What arrives is appended, never replacing the graph, glows as *added*, and
 * the status line at the bottom says what happened, with **More 25** (the next
 * page) and **Undo**. Each expand and each collapse is one step of the board's
 * undo (⌘Z). Collapse takes back what the node's expands added — and what
 * those nodes' own expands added — except a node still linked to one that
 * stays: right-click DUB, Expand, then on LHR Expand out, then Collapse DUB.
 *
 * Without an `ExpandSource` none of these rows show (`NoSource`).
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ExplorerApp, type ExpandSource, memoryExpandSource } from '@invana/canvas-ui';

import { airways, dublinAndHeathrow } from './airways';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/Expand', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

function Board({ source }: { source?: ExpandSource }) {
  const data = useMemo(dublinAndHeathrow, []);
  return (
    <div style={{ height: '100vh' }}>
      <ExplorerApp data={data} defaultPanel={null} {...(source ? { expand: source } : {})} />
    </div>
  );
}

/** Right-click DUB: Expand adds 25 of its neighbours; More 25 on the status line fetches the rest. */
export const ExpandAndCollapse: Story = {
  render: function Render() {
    const source = useMemo(() => memoryExpandSource(airways(), { delayMs: 300 }), []);
    return <Board source={source} />;
  },
};

/** The host cannot count the edge types: *Expand along ▸* says it failed; Expand still works. */
export const OptionsFail: Story = {
  render: function Render() {
    const source = useMemo<ExpandSource>(() => {
      const inner = memoryExpandSource(airways(), { delayMs: 300 });
      return { options: () => Promise.reject(new Error('the model is not published')), neighbours: (req) => inner.neighbours(req) };
    }, []);
    return <Board source={source} />;
  },
};

/** The host cannot fetch neighbours: the status line says so, and nothing changes. */
export const NeighboursFail: Story = {
  render: function Render() {
    const source = useMemo<ExpandSource>(() => {
      const inner = memoryExpandSource(airways(), { delayMs: 300 });
      return { options: (c, n) => inner.options(c, n), neighbours: () => Promise.reject(new Error('the graph database is unreachable')) };
    }, []);
    return <Board source={source} />;
  },
};

/** No `ExpandSource`: the menus have no Expand or Collapse rows. */
export const NoSource: Story = { render: () => <Board /> };
