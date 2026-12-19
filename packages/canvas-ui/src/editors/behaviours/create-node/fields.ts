import type { FieldConfig } from '@invana/forms';

import { modesField } from '../../_shared/modes';

/**
 * `@invana/forms` field schema for the CreateNodeBehaviour editor: the
 * `throughGroups` switch, the `throughTypes` list and the base `modes` gate.
 * The `createNode` / `onNodeCreate` callbacks aren't serialisable and stay
 * with the host.
 */
export const createNodeFields: FieldConfig[] = [
  {
    name: 'throughGroups',
    type: 'boolean',
    label: 'Place inside groups',
    description: 'A click on an expanded group frame places the node inside it instead of hitting the frame.',
  },
  {
    name: 'throughTypes',
    type: 'text',
    label: 'Place on node types',
    description:
      'Comma-separated node types that stand for a frame — an empty model drawn as a node. A click on one places the node there instead of hitting it.',
  },
  modesField(),
];
