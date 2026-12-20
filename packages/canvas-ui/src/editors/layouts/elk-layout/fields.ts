import type { FieldConfig } from '@invana/forms';

import type { ElkLayoutFields } from './types';

/**
 * `@invana/forms` field schema for the ElkLayout editor, grouped into accordion
 * sections. Field `name`s match {@link ElkLayoutFields} 1:1 so the generator's
 * `options.<name>` paths line up with `mapping.ts`.
 *
 * A function of the live values: `layerSpacing` and *Pack frames in a block*
 * are `layered`-only, so they only appear while the `layered` algorithm is
 * selected; the block's ratio and gap only while packing is on.
 */

const withGroup =
  (group: string) =>
  (f: FieldConfig): FieldConfig => ({ ...f, group });

const ALGORITHM_FIELD: FieldConfig = {
  name: 'algorithm',
  type: 'select',
  label: 'Algorithm',
  description: 'ELK layout algorithm. `layered` (Sugiyama) is the default for directed graphs.',
  options: [
    { value: 'layered', label: 'Layered (Sugiyama)' },
    { value: 'mrtree', label: 'Tree (mrtree)' },
    { value: 'radial', label: 'Radial' },
    { value: 'force', label: 'Force' },
    { value: 'stress', label: 'Stress' },
    { value: 'disco', label: 'Disconnected packing' },
    { value: 'box', label: 'Box packing' },
    { value: 'rectpacking', label: 'Rect packing' },
    { value: 'random', label: 'Random' },
    { value: 'fixed', label: 'Fixed' },
  ],
};

const DIRECTION_FIELD: FieldConfig = {
  name: 'direction',
  type: 'select',
  label: 'Direction',
  description: 'Primary layout axis. Respected by `layered`, `mrtree`, …',
  options: [
    { value: 'RIGHT', label: 'Right' },
    { value: 'LEFT', label: 'Left' },
    { value: 'DOWN', label: 'Down' },
    { value: 'UP', label: 'Up' },
  ],
};

const LAYER_SPACING_FIELD: FieldConfig = {
  name: 'layerSpacing',
  type: 'number',
  label: 'Layer spacing',
  min: 0,
  max: 1000,
  step: 1,
  description: 'Gap between consecutive layers (layered algorithm only).',
};

const NODE_SPACING_FIELD: FieldConfig = {
  name: 'nodeSpacing',
  type: 'number',
  label: 'Node spacing',
  min: 0,
  max: 1000,
  step: 1,
  description: 'Minimum gap between sibling nodes.',
};

const OTHER_SPACING_FIELDS: FieldConfig[] = [
  { name: 'edgeNodeSpacing', type: 'number', label: 'Edge–node spacing', min: 0, max: 1000, step: 1, description: 'Gap between an edge and a node.' },
  { name: 'edgeSpacing', type: 'number', label: 'Edge spacing', min: 0, max: 1000, step: 1, description: 'Gap between parallel edges.' },
  { name: 'padding', type: 'number', label: 'Padding', min: 0, max: 1000, step: 1, description: 'Symmetric graph-level padding.' },
];

const EDGE_FIELDS: FieldConfig[] = [
  {
    name: 'edgeRouting',
    type: 'select',
    label: 'Edge routing',
    description: 'Node-avoiding edge geometry written back as waypoints. `ORTHOGONAL` suits layered graphs.',
    options: [
      { value: 'ORTHOGONAL', label: 'Orthogonal' },
      { value: 'POLYLINE', label: 'Polyline' },
      { value: 'SPLINES', label: 'Splines' },
    ],
  },
];

const NODE_SIZE_FIELDS: FieldConfig[] = [
  { name: 'defaultNodeWidth', type: 'number', label: 'Default node width', min: 1, max: 1000, step: 1, description: 'Fallback width when a node has no resolvable shape. Default 40.' },
  { name: 'defaultNodeHeight', type: 'number', label: 'Default node height', min: 1, max: 1000, step: 1, description: 'Fallback height when a node has no resolvable shape. Default 40.' },
];

const GROUP_FIELDS: FieldConfig[] = [
  { name: 'includeGroups', type: 'boolean', label: 'Nest groups', description: 'Default on. Groups become nested containers with their members packed inside the frame; plain parent/child trees are unaffected.' },
];

/** Packing the frames — `layered` only; the ratio and gap only while packing is on. */
const PACK_FIELD: FieldConfig = {
  name: 'packGroups',
  type: 'boolean',
  label: 'Pack frames in a block',
  description: 'Lay each group out inside its frame, then pack the frames in a block instead of one row. Edges across frames are not laid out.',
};
const PACK_DETAIL_FIELDS: FieldConfig[] = [
  { name: 'packToViewport', type: 'boolean', label: 'Fit the block to the screen', description: 'Take the width : height from the canvas viewport; the ratio below is the fallback.' },
  { name: 'packAspectRatio', type: 'number', label: 'Block aspect ratio', min: 0.2, max: 10, step: 0.1, description: 'Width : height of the block. Default 1.6.' },
  { name: 'packSpacing', type: 'number', label: 'Gap between frames', min: 0, max: 1000, step: 1, description: 'Default the node spacing, else 40.' },
];

const COLUMN_FIELDS: FieldConfig[] = [
  { name: 'partitionBy', type: 'text', label: 'Column from', placeholder: 'e.g. data.lane', description: 'Pin each node to a column read off this field (layered only).' },
  { name: 'partitionOrder', type: 'text', label: 'Column order', placeholder: 'e.g. source, step, sink', description: 'The field\'s values, comma-separated, left to right.' },
];

const TRANSITION_FIELDS: FieldConfig[] = [
  { name: 'transition', type: 'boolean', label: 'Animate', description: 'Glide nodes to their new positions instead of snapping.' },
  { name: 'transitionEase', type: 'text', label: 'Ease', placeholder: 'e.g. cubic-in-out' },
];

/**
 * The full ElkLayout field set as one grouped `FieldConfig[]` — the default
 * `fields` for `<ElkLayoutEditorPanel>`. The `layered`-only `layerSpacing` input
 * appears only when the `layered` algorithm is selected.
 */
export function elkLayoutFields(values: ElkLayoutFields = {}): FieldConfig[] {
  const spacing =
    values.algorithm === 'layered'
      ? [NODE_SPACING_FIELD, LAYER_SPACING_FIELD, ...OTHER_SPACING_FIELDS]
      : [NODE_SPACING_FIELD, ...OTHER_SPACING_FIELDS];
  return [
    ...[ALGORITHM_FIELD, DIRECTION_FIELD].map(withGroup('Algorithm')),
    ...spacing.map(withGroup('Spacing')),
    ...EDGE_FIELDS.map(withGroup('Edges')),
    ...NODE_SIZE_FIELDS.map(withGroup('Node size')),
    ...GROUP_FIELDS.map(withGroup('Groups')),
    ...(values.algorithm === 'layered' ? [PACK_FIELD, ...(values.packGroups ? PACK_DETAIL_FIELDS : [])].map(withGroup('Groups')) : []),
    ...(values.algorithm === 'layered' ? COLUMN_FIELDS.map(withGroup('Columns')) : []),
    ...TRANSITION_FIELDS.map(withGroup('Transition')),
  ];
}
