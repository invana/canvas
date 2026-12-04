/**
 * The lane map's presets — the card every node is drawn as and the config the
 * board mounts on.
 *
 * | Element | Drawn from | As |
 * |---|---|---|
 * | node | `data.title` · `data.subtitle` · `data.hue` | a rounded card washed and rimmed in its hue: a categorical slot (`1`…`8`) or `'accent'` |
 * | edge | its `type` | the host's `edgeTypes` style, with an arrow at the target |
 *
 * Every colour a card wears is a theme role or a categorical slot, so the cards
 * follow the theme with no host code.
 */

import type { CanvasConfig } from '@invana/canvas';
import type { FreeformStructure, Lane, NodeTypeRegistry, ResolvableEdgeStyle, GraphEdge } from '@invana/graph';

/** The layer id the board draws on. */
export const LANE_MAP_LAYER = 'graph';
/** The layout id the board runs. */
export const LANE_MAP_LAYOUT = 'elk';
/** The node type every card is drawn as. */
export const LANE_CARD = 'lane-card';

/** The card's size. */
const CARD_W = 210;
const CARD_H = 44;

/** A card's hue, read off `data.hue`: `'accent'` is the theme's accent, a number a categorical slot. */
const HUE = { bind: 'data.hue', map: { accent: 'accent' }, categorical: true } as const;

/** The card: a rounded box washed at 10% and rimmed in its hue, a title over a muted subtitle. */
export const LANE_CARD_STRUCTURE: FreeformStructure = {
  name: LANE_CARD,
  kind: 'freeform',
  width: CARD_W,
  height: CARD_H,
  cornerRadius: 8,
  bgRole: 'surface',
  strokeLookup: HUE,
  elements: [
    { id: 'wash', type: 'rect', x: 0, y: 0, width: CARD_W, height: CARD_H, cornerRadius: 8, fillLookup: HUE, fillAlpha: 0.1 },
    { id: 'title', type: 'text', x: 12, y: -2, bind: 'data.title', fontSize: 12, fontWeight: 600, colorRole: 'foreground', maxWidth: CARD_W - 24, maxLines: 1 },
    { id: 'subtitle', type: 'text', x: 12, y: 13, bind: 'data.subtitle', requires: 'data.subtitle', fontSize: 11, colorRole: 'muted', maxWidth: CARD_W - 24, maxLines: 1 },
  ],
};

/** Every node of the board is a {@link LANE_CARD}. */
export const LANE_MAP_NODE_TYPES: NodeTypeRegistry = {
  [LANE_CARD]: { structure: LANE_CARD, styling: '', bindings: {} },
};

/** The edge template under every `edgeTypes` style: an arrow at the target, curved left to right. */
export const LANE_MAP_EDGE_STYLE: ResolvableEdgeStyle<GraphEdge> = {
  arrowTargetShape: 'triangle',
  arrowTargetSize: 7,
  shape: { pathType: 'bezier' },
};

/**
 * The config `<LaneMapApp>` mounts on: ELK layered, left to right, each node
 * pinned to its lane's column.
 */
export function laneMapConfig(lanes: readonly Lane[]): CanvasConfig {
  return {
    activeLayout: LANE_MAP_LAYOUT,
    fitOnLoad: false,
    layers: {
      background: { type: 'pattern', patternType: 'dots', alpha: 0.4 },
    },
    layouts: {
      [LANE_MAP_LAYOUT]: {
        algorithm: 'layered',
        direction: 'RIGHT',
        nodeSpacing: 24,
        layerSpacing: 90,
        // An empty lane's column is held open one card wide.
        defaultNodeSize: { width: CARD_W, height: CARD_H },
        partition: { bind: 'data.lane', map: Object.fromEntries(lanes.map((l, i) => [l.key, i])) },
      },
    },
    behaviours: {
      pan: { enabled: true },
      wheel: { enabled: true },
      'click-select': { enabled: true },
      focus: { enabled: true },
      'label-resolution': { enabled: true },
    },
  } as unknown as CanvasConfig;
}
