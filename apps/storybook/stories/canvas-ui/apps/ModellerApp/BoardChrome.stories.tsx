/**
 * **`<ModellerApp>`'s board chrome — the floating default, every slot filled.**
 * What Studio's Global model shows (`BoardChrome`, `Main` in the canvas
 * design): nothing in a header, everything over the board.
 *
 * | Where | What |
 * |---|---|
 * | top left | the tool pill — Select ▾ · Hand │ node type · connect │ undo · redo · redraw │ Present |
 * | beside it | the summary chip — `Global model` · the host's counts · `Detail: Cards ▾` |
 * | top right | the rail — Type (info) · Find (list) · Lens (globe) · Changes (±, badge `3`) │ Export |
 * | bottom left | the minimap over `78% ▾` · fit · lock |
 * | the board | the four models packed in a block, each a frame with a rounded tab and its version, cards with `n properties · key x`, edges named by their type |
 *
 * The node tool and connect show because the host passes `addType` and
 * `connect`; the Lens and Changes because it passes `lens` and `changes`, and
 * the badge is its staged count. The board counts nothing.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp, type PanelComponentProps } from '@invana/canvas-ui';
import { Eyebrow, PanelBox } from '@invana/ui';
import { airwaysBoard } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/BoardChrome', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

function LensPanel(_: PanelComponentProps) {
  return (
    <PanelBox title="See the board as a World sees it">
      <Eyebrow>None — every model, unfiltered</Eyebrow>
    </PanelBox>
  );
}

function ChangesPanel(_: PanelComponentProps) {
  return (
    <PanelBox title="AirRoutes v2 draft · 3 staged">
      <Eyebrow>+ airport.timezone</Eyebrow>
      <Eyebrow>~ route.distance</Eyebrow>
      <Eyebrow>+ Hashtag ≡ tag = code</Eyebrow>
    </PanelBox>
  );
}

export const BoardChrome: Story = {
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    const connect = useMemo(
      () => ({ label: 'Connect two types (C)', onConnect: () => null }),
      [],
    );
    const addType = useMemo(() => ({ onPlace: () => 'This story stages nothing' }), []);
    const lens = useMemo(() => ({ component: LensPanel }), []);
    const changes = useMemo(() => ({ component: ChangesPanel, staged: 3 }), []);
    return (
      <div className="h-screen">
        <ModellerApp
          data={data}
          summary={{ title: 'Global model', facts: '4 models · 14 node · 18 edge types · 13 stitches' }}
          connect={connect}
          addType={addType}
          lens={lens}
          changes={changes}
        />
      </div>
    );
  },
};
