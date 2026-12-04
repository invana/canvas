import type { FieldConfig } from '@invana/forms';

import { COLOR_PRESETS } from '../../../shared/colors';

/**
 * `@invana/forms` field schema for the LanesLayer editor. Field `name`s match
 * the keys of `LanesLayerFields` 1:1.
 */
export const lanesLayerFields: FieldConfig[] = [
  { name: 'laneBy', type: 'text', label: 'Lane from', placeholder: 'e.g. data.lane', description: 'Dotted path on a node to its lane\'s key.' },
  { name: 'lanes', type: 'textarea', label: 'Lanes', placeholder: 'source: SOURCES', description: 'One lane per line, `key: Title`, left to right.' },
  { name: 'padding', type: 'number', label: 'Padding', min: 0, max: 400, step: 1, description: 'Space between the outermost nodes and the bands\' outer edges. Default 32.' },
  { name: 'headerHeight', type: 'number', label: 'Title strip', min: 0, max: 200, step: 1, description: 'Height of the title strip above the nodes. Default 36.' },
  { name: 'emptyWidth', type: 'number', label: 'Empty lane width', min: 20, max: 1000, step: 1, description: 'Width of a band with no nodes. Default 160.' },
  { name: 'color', type: 'color', label: 'Colour', presetColors: [...COLOR_PRESETS], description: 'Wash and title colour.' },
  { name: 'fillAlpha', type: 'number', label: 'Wash alpha', min: 0, max: 1, step: 0.01, description: 'Wash on every other band. Default 0.05.' },
];
