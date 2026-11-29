import type { CommandArgSpec } from '@invana/canvas';
import type { FieldConfig } from '@invana/forms';

import { ARG_DEFAULT, NO_ICON, NO_SHORTCUT, type ArgFieldValue, type CommandArgDescriptors, type ToolbarItemFields, type WidgetOptionDescriptors } from './types';

/** The nine anchors, in reading order. */
const ANCHORS = ['top-left', 'top', 'top-right', 'left', 'center', 'right', 'bottom-left', 'bottom', 'bottom-right'];

/** Where a panel can be drawn. */
/** Every region: the nine anchors over the canvas, then the header and footer. */
const REGIONS = [
  ...ANCHORS.map((a) => ({ label: `Canvas · ${a}`, value: a })),
  { label: 'Header · left', value: 'header-left' },
  { label: 'Header · centre', value: 'header-center' },
  { label: 'Header · right', value: 'header-right' },
  { label: 'Footer · left', value: 'footer-left' },
  { label: 'Footer · centre', value: 'footer-center' },
  { label: 'Footer · right', value: 'footer-right' },
];

/** The panel's surface, as a select. */
const SURFACE_FIELD: FieldConfig = {
  name: 'surface',
  type: 'select',
  label: 'Surface',
  options: [
    { label: 'Card', value: 'card' },
    { label: 'Hairline', value: 'hairline' },
    { label: 'None', value: 'none' },
  ],
};

/** How the panel draws its items: alignment, face, size, and whether it is a panel rail. */
const PRESENTATION_FIELDS: FieldConfig[] = [
  {
    name: 'align',
    type: 'select',
    label: 'Align',
    options: [
      { label: 'Start', value: 'start' },
      { label: 'Centre', value: 'center' },
      { label: 'End', value: 'end' },
    ],
  },
  {
    name: 'display',
    type: 'select',
    label: 'Display',
    options: [
      { label: 'Icon', value: 'icon' },
      { label: 'Icon and text', value: 'icon-text' },
      { label: 'Text', value: 'text' },
    ],
  },
  {
    name: 'size',
    type: 'select',
    label: 'Size',
    options: [
      { label: 'Small (28px)', value: 'sm' },
      { label: 'Medium (32px)', value: 'md' },
    ],
  },
  { name: 'rail', type: 'boolean', label: 'Panel rail', control: 'checkbox' },
];

/**
 * Toolbar-level fields: region, position (the region's anchor or insets),
 * offset, flow and chrome. A function of the current values so only the fields
 * that apply show — a toolbar in the header or footer has no position, offset,
 * flow or stretch.
 */
export function toolbarFields(positionMode: string, region = 'top-left'): FieldConfig[] {
  const regionField: FieldConfig = { name: 'region', type: 'select', label: 'Region', options: REGIONS };
  if (region.startsWith('header-') || region.startsWith('footer-')) {
    return [
      regionField,
      SURFACE_FIELD,
      ...PRESENTATION_FIELDS,
      { name: 'visible', type: 'boolean', label: 'Visible', control: 'checkbox' },
    ];
  }
  const position: FieldConfig[] =
    positionMode === 'insets'
      ? [
          { name: 'insetTop', type: 'text', label: 'Top', placeholder: 'e.g. 12 or 10%' },
          { name: 'insetRight', type: 'text', label: 'Right' },
          { name: 'insetBottom', type: 'text', label: 'Bottom' },
          { name: 'insetLeft', type: 'text', label: 'Left' },
        ]
      : [
          { name: 'offsetX', type: 'number', label: 'Offset X', min: 0, step: 1 },
          { name: 'offsetY', type: 'number', label: 'Offset Y', min: 0, step: 1 },
        ];
  return [
    regionField,
    {
      name: 'positionMode',
      type: 'select',
      label: 'Position',
      options: [
        { label: 'At the region', value: 'anchor' },
        { label: 'Insets', value: 'insets' },
      ],
    },
    ...position,
    {
      name: 'orientation',
      type: 'select',
      label: 'Flow',
      options: [
        { label: 'Auto', value: 'auto' },
        { label: 'Row', value: 'horizontal' },
        { label: 'Column', value: 'vertical' },
      ],
    },
    { name: 'stretch', type: 'boolean', label: 'Stretch along the edge', control: 'checkbox' },
    SURFACE_FIELD,
    ...PRESENTATION_FIELDS,
    { name: 'visible', type: 'boolean', label: 'Visible', control: 'checkbox' },
  ];
}

/** The item kinds, as a select. */
export const ITEM_TYPE_OPTIONS: { label: string; value: ToolbarItemFields['type'] }[] = [
  { label: 'Button', value: 'command' },
  { label: 'Toggle', value: 'toggle' },
  { label: 'Picker', value: 'choice' },
  { label: 'Panel', value: 'panel' },
  { label: 'Link', value: 'link' },
  { label: 'Widget', value: 'widget' },
  { label: 'Text', value: 'text' },
  { label: 'Divider', value: 'divider' },
  { label: 'Slot (runtime)', value: 'slot' },
];

/** What the item-row pickers can offer — the live registries. */
export interface ToolbarItemChoices {
  /** Registered command names. */
  commands: readonly string[];
  /** Icon registry names. */
  icons: readonly string[];
  /** Widget registry names. */
  widgets: readonly string[];
  /** Each widget's options descriptor (`ToolbarWidget.optionsSpec`), by name — a field per described key. */
  widgetOptions?: WidgetOptionDescriptors;
  /** Each command's argument descriptor (`CanvasCommand.args`), by name — a field per described key. */
  commandArgs?: CommandArgDescriptors;
  /** Registered layer ids, for `layer` arguments. */
  layers?: readonly string[];
  /** Registered behaviour ids, for `behaviour` arguments. */
  behaviours?: readonly string[];
  /** Registered layout ids, for `layout` arguments. */
  layouts?: readonly string[];
}

/** `select` options for `names`, keeping `current` (flagged) when it isn't one of them. */
function namesOptions(names: readonly string[], current: string, missing: string): { label: string; value: string }[] {
  const options = names.map((n) => ({ label: n, value: n }));
  return current && !names.includes(current) ? [{ label: `${current} (${missing})`, value: current }, ...options] : options;
}

/** An icon `select` with a "(none)" entry. */
export function iconField(name: string, label: string, icons: readonly string[], current: string): FieldConfig {
  const known = current && current !== NO_ICON ? namesOptions(icons, current, 'not registered') : icons.map((n) => ({ label: n, value: n }));
  return { name, type: 'select', label, options: [{ label: '(none)', value: NO_ICON }, ...known] };
}

/** A described argument's default, as the hint a field shows. */
function defaultHint(spec: CommandArgSpec): string | undefined {
  if (spec.default === undefined) return undefined;
  return Array.isArray(spec.default) ? spec.default.join(', ') : typeof spec.default === 'object' ? JSON.stringify(spec.default) : String(spec.default);
}

/**
 * One field per key `described` names, each named `<prefix>.<key>` — a
 * command's `args` or a widget's `options`, whose current form values are
 * `values`. A `pick` key is left out when `skipPick` (a `choice` item — picking
 * supplies it). Ids the registries don't hold stay selectable, flagged, like
 * command names.
 */
function describedFields(
  described: Readonly<Record<string, CommandArgSpec>>,
  prefix: string,
  values: Record<string, ArgFieldValue> | undefined,
  choices: ToolbarItemChoices,
  skipPick = false,
): FieldConfig[] {
  const refs: Partial<Record<CommandArgSpec['kind'], readonly string[]>> = {
    layer: choices.layers ?? [],
    behaviour: choices.behaviours ?? [],
    layout: choices.layouts ?? [],
  };
  const fields: FieldConfig[] = [];
  for (const [key, spec] of Object.entries(described)) {
    if (spec.pick && skipPick) continue;
    const hint = defaultHint(spec);
    const base = {
      name: `${prefix}.${key}`,
      label: spec.label ?? key,
      ...(spec.description ? { description: spec.description } : {}),
    };
    const unset = { label: hint !== undefined ? `(default: ${hint})` : '(not set)', value: ARG_DEFAULT };
    const current = values?.[key];
    const currentText = typeof current === 'string' && current !== ARG_DEFAULT ? current : '';
    switch (spec.kind) {
      case 'number':
        fields.push({ ...base, type: 'number', ...(hint !== undefined ? { placeholder: hint } : {}) });
        break;
      case 'boolean':
        fields.push({ ...base, type: 'select', options: [unset, { label: 'Yes', value: 'true' }, { label: 'No', value: 'false' }] });
        break;
      case 'enum':
        fields.push({ ...base, type: 'select', options: [unset, ...(spec.options ?? []).map((o) => ({ label: o.label, value: o.value }))] });
        break;
      case 'layer':
      case 'behaviour':
      case 'layout':
        fields.push({ ...base, type: 'select', options: [unset, ...namesOptions(refs[spec.kind] ?? [], currentText, 'not registered')] });
        break;
      case 'json':
        fields.push({ ...base, type: 'textarea', rows: 2, colSpan: 2, ...(hint !== undefined ? { placeholder: hint } : {}) });
        break;
      case 'strings':
        fields.push({ ...base, type: 'text', placeholder: hint ?? 'a, b, c' });
        break;
      default:
        fields.push({ ...base, type: 'text', ...(hint !== undefined ? { placeholder: hint } : {}) });
    }
  }
  return fields;
}

/** Show / hide by value, density and placement — every kind has them. */
const PLACEMENT_FIELDS: FieldConfig[] = [
  { name: 'hidden', type: 'boolean', label: 'Hidden', control: 'checkbox' },
  {
    name: 'density',
    type: 'select',
    label: 'Lowest density',
    options: [
      { label: '(default: on)', value: ARG_DEFAULT },
      { label: 'Quiet', value: 'quiet' },
      { label: 'Hover', value: 'hover' },
      { label: 'On', value: 'on' },
      { label: 'Full', value: 'full' },
    ],
  },
  { name: 'when', type: 'text', label: 'Shown while', placeholder: 'command name' },
  { name: 'hiddenWhen', type: 'text', label: 'Hidden while', placeholder: 'command name' },
  { name: 'before', type: 'text', label: 'Before key', placeholder: 'optional' },
  { name: 'after', type: 'text', label: 'After key', placeholder: 'optional' },
];

/** Disabling and the shortcut — every kind a person clicks. */
const ACTION_FIELDS: FieldConfig[] = [
  { name: 'disabled', type: 'boolean', label: 'Disabled', control: 'checkbox' },
  { name: 'disabledWhen', type: 'text', label: 'Disabled while', placeholder: 'command name' },
  { name: 'disabledReason', type: 'text', label: 'Why disabled', placeholder: 'the tooltip while disabled', colSpan: 2 },
  { name: 'shortcut', type: 'text', label: 'Shortcut', placeholder: `the catalog's · ${NO_SHORTCUT} = no shortcut` },
];

/**
 * The fields one item row shows, by its `type` — with the command / icon /
 * widget selects filled from the live registries. A name that isn't
 * registered (a panel saved on a richer canvas) stays selectable, flagged,
 * so editing never drops it.
 */
export function controlItemFields(row: ToolbarItemFields, choices: ToolbarItemChoices): FieldConfig[] {
  const typeField: FieldConfig = { name: 'type', type: 'select', label: 'Kind', options: ITEM_TYPE_OPTIONS };
  const keyField: FieldConfig = { name: 'key', type: 'text', label: 'Key', placeholder: 'optional' };
  const commandField: FieldConfig = {
    name: 'command',
    type: 'select',
    label: 'Command',
    options: namesOptions(choices.commands, row.command, 'not registered'),
  };
  // Described args get a field each; whatever the descriptor doesn't name — or
  // everything, for an undescribed command — stays JSON.
  const described = choices.commandArgs?.[row.command];
  const argsFields: FieldConfig[] = [
    ...(described ? describedFields(described, 'args', row.args, choices, row.type === 'choice') : []),
    {
      name: 'argsJson',
      type: 'textarea',
      label: described ? 'More args (JSON)' : 'Args (JSON)',
      rows: 2,
      colSpan: 2,
      placeholder: '{ }',
    },
  ];

  switch (row.type) {
    case 'command':
      return [
        typeField,
        keyField,
        commandField,
        { name: 'label', type: 'text', label: 'Label' },
        iconField('icon', 'Icon', choices.icons, row.icon),
        { name: 'text', type: 'text', label: 'Text', placeholder: 'optional' },
        iconField('activeIcon', 'Icon while active', choices.icons, row.activeIcon),
        { name: 'activeLabel', type: 'text', label: 'Label while active' },
        { name: 'activeText', type: 'text', label: 'Text while active' },
        ...argsFields,
        ...ACTION_FIELDS,
        ...PLACEMENT_FIELDS,
      ];
    case 'toggle':
      return [
        typeField,
        keyField,
        commandField,
        { name: 'label', type: 'text', label: 'Label' },
        iconField('icon', 'Icon', choices.icons, row.icon),
        iconField('activeIcon', 'Icon while on', choices.icons, row.activeIcon),
        { name: 'activeLabel', type: 'text', label: 'Label while on' },
        { name: 'badge', type: 'text', label: 'Badge command', placeholder: 'optional' },
        ...argsFields,
        ...ACTION_FIELDS,
        ...PLACEMENT_FIELDS,
      ];
    case 'choice':
      return [
        typeField,
        keyField,
        commandField,
        { name: 'label', type: 'text', label: 'Label' },
        {
          name: 'display',
          type: 'select',
          label: 'Display',
          options: [
            { label: 'Dropdown', value: 'dropdown' },
            { label: 'Segmented', value: 'segmented' },
          ],
        },
        ...argsFields,
        ...ACTION_FIELDS,
        ...PLACEMENT_FIELDS,
        // The static options are rows — `ChoiceOptionsField`, below these fields.
      ];
    case 'widget': {
      // Like a command's args: a field per key the widget's `optionsSpec`
      // describes, the rest (or everything, for an undescribed widget) as JSON.
      const optionsSpec = choices.widgetOptions?.[row.widget];
      return [
        typeField,
        keyField,
        { name: 'widget', type: 'select', label: 'Widget', options: namesOptions(choices.widgets, row.widget, 'not registered') },
        ...(optionsSpec ? describedFields(optionsSpec, 'widgetOptions', row.widgetOptions, choices) : []),
        {
          name: 'widgetOptionsJson',
          type: 'textarea',
          label: optionsSpec ? 'More options (JSON)' : 'Options (JSON)',
          rows: 2,
          colSpan: 2,
          placeholder: '{ }',
        },
        ...PLACEMENT_FIELDS,
      ];
    }
    case 'link':
      return [
        typeField,
        keyField,
        { name: 'href', type: 'text', label: 'URL', placeholder: 'https://…', colSpan: 2 },
        {
          name: 'target',
          type: 'select',
          label: 'Opens',
          options: [
            { label: 'In place', value: '_self' },
            { label: 'New tab (external)', value: '_blank' },
          ],
        },
        { name: 'label', type: 'text', label: 'Label' },
        iconField('icon', 'Icon', choices.icons, row.icon),
        { name: 'text', type: 'text', label: 'Text', placeholder: 'optional' },
        ...ACTION_FIELDS,
        ...PLACEMENT_FIELDS,
      ];
    case 'panel':
      return [
        typeField,
        keyField,
        { name: 'panel', type: 'text', label: 'Panel id' },
        { name: 'label', type: 'text', label: 'Label' },
        iconField('icon', 'Icon', choices.icons, row.icon),
        iconField('activeIcon', 'Icon while open', choices.icons, row.activeIcon),
        { name: 'activeLabel', type: 'text', label: 'Label while open' },
        { name: 'text', type: 'text', label: 'Text', placeholder: 'optional' },
        { name: 'badge', type: 'text', label: 'Badge command', placeholder: 'optional' },
        ...ACTION_FIELDS,
        ...PLACEMENT_FIELDS,
      ];
    case 'text':
      return [typeField, keyField, { name: 'text', type: 'text', label: 'Text' }, ...PLACEMENT_FIELDS];
    case 'divider':
      return [typeField, keyField, ...PLACEMENT_FIELDS];
    case 'slot':
      // Runtime React content registered by `<Toolbar>` children: shown, not editable.
      return [keyField];
    default:
      return [typeField];
  }
}
