/**
 * The Designer's presets — its app JSON, framed and floating. The Designer edits
 * how a node type is drawn: the template list on the left, the Template panel
 * (structure, then style) on the right, the graph between them as the live preview.
 *
 * | Where | What | From |
 * |---|---|---|
 * | left | the node types, each with its structure and node count | `template-list` panel |
 * | right | structure (which data goes where), style, Save to the type | `template` panel |
 * | canvas | the graph, redrawn as the style is edited | the layer |
 */

import type { AppSpec } from '../../shell/appSpec';

/** The Template panel, open from the start: the Designer is its page. */
const TEMPLATE_PANEL: NonNullable<AppSpec['panels']>[number] = {
  id: 'template',
  component: 'template',
  title: 'Template',
  icon: 'palette',
  width: 340,
};

/** The template list, in the left section. */
const TEMPLATE_LIST = { component: 'template-list', title: 'Templates', defaultSize: 18, width: 240 } as const;

/** The Designer, framed: the header and footer draw it, the list is the left section, the panel a tab on the right. */
export const DESIGNER_APP: AppSpec = {
  layout: 'framed',
  defaultPanel: 'template',
  left: TEMPLATE_LIST,
  panels: [TEMPLATE_PANEL],
};

/** The Designer, floating: view controls top left, the list under them, the Template panel from the rail. */
export const DESIGNER_FLOATING: AppSpec = {
  layout: 'floating',
  defaultPanel: 'template',
  left: TEMPLATE_LIST,
  panels: [TEMPLATE_PANEL],
  regions: {
    'top-left': { surface: 'hairline', items: ['zoom-field', 'fit', 'lock'] },
  },
};
