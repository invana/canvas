/**
 * Toolbars — floating UI chrome inside the canvas, as **pure data**.
 *
 * A toolbar is a small toolbar / widget cluster pinned over the canvas
 * (zoom buttons bottom-right, a brand + mode picker top-left, …). Its spec lives
 * in `CanvasView.definition.toolbars`, so panels persist, export and
 * (later) sync like every other part of the definition. Edits are ordinary
 * `view` patches: a Studio edit (`canvas.update(…, 'edit:toolbars')`) is
 * recorded by `Canvas.history` and undone by the `history.undo` command, while a
 * programmatic write (a `<Toolbar>` mount) is not.
 *
 * Specs hold **no closures and no components**: an item names what it does by
 * string — a `command` (resolved by the canvas's `CommandRegistry`), an `icon`
 * and a `widget` (resolved by the UI kit's registries), or a `slot` (non-persisted
 * React content registered by the declaring component). The kernel only stores
 * and validates the shape; drawing it is the UI kit's job.
 */

/** A preset anchor on the canvas's 9-point grid. */
export type ToolbarAnchor =
  | 'top-left'
  | 'top'
  | 'top-right'
  | 'left'
  | 'center'
  | 'right'
  | 'bottom-left'
  | 'bottom'
  | 'bottom-right';

/**
 * Exact insets from the canvas edges, in px or any CSS length. Set one of
 * `top`/`bottom` and one of `left`/`right` (setting both opposite sides
 * stretches the panel between them).
 */
export interface ToolbarInsets {
  top?: number | string;
  right?: number | string;
  bottom?: number | string;
  left?: number | string;
}


/**
 * How much chrome a canvas on a board shows, from least to most: `quiet` (the
 * graph and the legend chip), `hover` (a small dock while the pointer is over
 * the panel), `on` (the condensed controls) and `full` (the app's whole layout,
 * maximised). An item's {@link ToolbarItemBase.density} is the lowest density
 * it shows in.
 */
export type CanvasDensity = 'quiet' | 'hover' | 'on' | 'full';

/** Fields shared by every {@link ToolbarItemSpec}. */
export interface ToolbarItemBase {
  /**
   * Stable key within the panel, and the key items merge by: an override with
   * the same key changes only the fields it names. Defaults to the item's index.
   */
  key?: string;
  /**
   * The app modes the item shows in (the `app.mode` command's value). Default:
   * every mode. A board with no modes shows it.
   */
  modes?: string[];
  /** Not drawn. In an override, removes the item without rewriting the list. Default `false`. */
  hidden?: boolean;
  /** A command name: the item is drawn only while that command's `value` is truthy. */
  when?: string;
  /** A command name: the item is hidden while that command's `value` is truthy. */
  hiddenWhen?: string;
  /**
   * Muted and not clickable, but still focusable so its tooltip reads
   * {@link disabledReason}. Default `false`.
   */
  disabled?: boolean;
  /** The tooltip while disabled: why, and what makes it work. */
  disabledReason?: string;
  /**
   * A command name: the item is disabled while that command's `value` is
   * truthy. A bound command reporting `isEnabled() === false` does the same.
   */
  disabledWhen?: string;
  /**
   * The keyboard shortcut shown with the item (e.g. `'⇧1'`, `'mod+z'`).
   * `false` removes the one the catalog gives it.
   */
  shortcut?: string | false;
  /** The lowest board density the item shows in. Default `'on'`. */
  density?: CanvasDensity;
  /** Place a new or moved item just before the item with this key. Default: the end. */
  before?: string;
  /** Place a new or moved item just after the item with this key. Default: the end. */
  after?: string;
}

/**
 * A button that runs a named command on click. Disabled while the command is
 * missing or reports `isEnabled() === false`.
 *
 * Unlike a {@link ToolbarToggleItemSpec} it never shows a pressed state, but it
 * may still **swap its face** while the command's `isActive(args)` is true — the
 * `active*` fields below. That's a Run button that turns into Stop while a
 * layout runs (`layout.toggle`), or an Erase button that reads "Selection"
 * while something is selected (`graph.erase`).
 */
export interface ToolbarCommandItemSpec extends ToolbarItemBase {
  type: 'command';
  /** Command name in the canvas's `CommandRegistry`, e.g. `'camera.fit'`. */
  command: string;
  /** In a menu: removes or deletes something, drawn in the destructive colour. Default `false`. */
  destructive?: boolean;
  /** Arguments passed to the command's `run` / `isEnabled`. Must be JSON. */
  args?: unknown;
  /** Icon name, resolved by the UI kit's icon registry (e.g. `'maximize'`). */
  icon?: string;
  /** Tooltip + accessible label. */
  label: string;
  /** Optional visible text beside the icon. */
  text?: string;
  /** Icon name while the command is active. Defaults to {@link icon}. */
  activeIcon?: string;
  /** Tooltip + label while the command is active. Defaults to {@link label}. */
  activeLabel?: string;
  /** Visible text while the command is active. Defaults to {@link text}. */
  activeText?: string;
}

/**
 * A two-state toggle bound to a command: its active state is the command's
 * `isActive(args)`, and clicking runs the command (which flips it).
 */
export interface ToolbarToggleItemSpec extends ToolbarItemBase {
  type: 'toggle';
  /** Command name in the canvas's `CommandRegistry`, e.g. `'view.lock'`. */
  command: string;
  /** Arguments passed to the command's `run` / `isActive` / `isEnabled`. Must be JSON. */
  args?: unknown;
  /** Icon name while inactive (and while active, unless {@link activeIcon} is set). */
  icon?: string;
  /** Icon name while active. */
  activeIcon?: string;
  /** Tooltip + label while inactive. */
  label: string;
  /** Tooltip + label while active. Defaults to {@link label}. */
  activeLabel?: string;
  /**
   * A command whose `value` is drawn as a badge on the icon — a count, such as
   * the unsaved changes. Nothing is drawn while its value is `null` or `''`.
   */
  badge?: string;
}

/** One option of a {@link ToolbarChoiceItemSpec}. */
export interface ToolbarChoiceOption {
  /** Passed to the command as `args.value` when picked. */
  value: string;
  /** Human label. */
  label: string;
  /** Icon name, resolved by the UI kit's icon registry. */
  icon?: string;
  /**
   * One line under the label in the open dropdown or submenu — what picking it
   * does (`Cards` · "A card per type (the default)"). The trigger never shows it.
   */
  description?: string;
}

/**
 * A pick-one control (select mode, edge type, active layout) bound to a command
 * that reports a `value`. Picking an option runs the command with
 * `{ ...args, value }`.
 */
export interface ToolbarChoiceItemSpec extends ToolbarItemBase {
  type: 'choice';
  /** Command name in the canvas's `CommandRegistry`, e.g. `'select.mode'`. */
  command: string;
  /** Arguments passed to the command (plus `value` when picking). Must be JSON. */
  args?: Record<string, unknown>;
  /** Trigger label + menu heading. */
  label: string;
  /** The options. Default: the command's own `options()`. */
  options?: ToolbarChoiceOption[];
  /** A collapsed dropdown (default) or every option inline as a segmented group. */
  display?: 'dropdown' | 'segmented';
}

/** A named widget from the UI kit's widget registry (e.g. `'zoom-readout'`). */
export interface ToolbarWidgetItemSpec extends ToolbarItemBase {
  type: 'widget';
  /** Widget name in the UI kit's widget registry. */
  widget: string;
  /** Widget options. Must be JSON. */
  options?: Record<string, unknown>;
}

/**
 * A button that opens a link. A `_blank` target opens a new tab and draws the
 * external mark.
 */
export interface ToolbarLinkItemSpec extends ToolbarItemBase {
  type: 'link';
  /** The URL. */
  href: string;
  /** Where it opens. Default `'_self'`. */
  target?: '_self' | '_blank';
  /** Icon name, resolved by the UI kit's icon registry. */
  icon?: string;
  /** Tooltip + accessible label. */
  label: string;
  /** Optional visible text beside the icon. */
  text?: string;
}

/**
 * A button that toggles a rail panel by id: clicking opens the panel (closing
 * any other) or closes it, and it draws pressed while its panel is open.
 */
export interface ToolbarPanelItemSpec extends ToolbarItemBase {
  type: 'panel';
  /** The panel's id in the app's panels. */
  panel: string;
  /** Icon name, resolved by the UI kit's icon registry. */
  icon?: string;
  /** Icon name while the panel is open. Defaults to {@link icon}. */
  activeIcon?: string;
  /** Tooltip + accessible label. */
  label: string;
  /** Tooltip + label while the panel is open. Defaults to {@link label}. */
  activeLabel?: string;
  /** Optional visible text beside the icon. */
  text?: string;
  /**
   * A command whose `value` is drawn as a badge on the icon — a count, such as
   * the pinned nodes. Nothing is drawn while its value is `null` or `''`.
   */
  badge?: string;
}

/** A group separator. */
export interface ToolbarDividerItemSpec extends ToolbarItemBase {
  type: 'divider';
}

/** Static text (a brand, a caption). */
export interface ToolbarTextItemSpec extends ToolbarItemBase {
  type: 'text';
  text: string;
  /**
   * Draw it as a secondary fact — regular weight in the muted colour — beside
   * a bold title (`AirRoutes · Board` then `v1 → v2 draft`). Default `false`:
   * the foreground colour, semibold.
   */
  muted?: boolean;
}

/**
 * A placeholder for **non-persisted** React content, registered at runtime under
 * {@link slot} (the declaring component's `children` use the panel id). Exported
 * state keeps the placeholder; a canvas that never registers the slot renders
 * nothing there.
 */
export interface ToolbarSlotItemSpec extends ToolbarItemBase {
  type: 'slot';
  /** Slot name in the runtime slot registry. */
  slot: string;
}

/** One item in a {@link ToolbarSpec} — pure JSON, resolved by name at render time. */
export type ToolbarItemSpec =
  | ToolbarCommandItemSpec
  | ToolbarToggleItemSpec
  | ToolbarChoiceItemSpec
  | ToolbarLinkItemSpec
  | ToolbarPanelItemSpec
  | ToolbarWidgetItemSpec
  | ToolbarDividerItemSpec
  | ToolbarTextItemSpec
  | ToolbarSlotItemSpec;

/**
 * Where a toolbar sits in the app shell. The nine anchors float it over the
 * canvas; `header-*` and `footer-*` put it in a region of the shell's header or
 * footer row, where it flows inline after that region's own content — always a
 * row, no `offset` or `stretch`, and no card unless `surface` asks for one. A
 * shell that doesn't draw a row ignores toolbars placed in it.
 */
export type ToolbarRegion =
  | ToolbarAnchor
  | 'header-left'
  | 'header-center'
  | 'header-right'
  | 'footer-left'
  | 'footer-center'
  | 'footer-right';

/**
 * A toolbar — pure JSON, stored in `CanvasView.definition.toolbars`
 * keyed by id. Floats over the canvas by default; its {@link region} can put it
 * in the app's header or footer instead.
 */
export interface ToolbarSpec {
  /** Stable discriminator for tooling (the Studio's editor lookup). */
  kind: 'toolbar';
  /**
   * Where it sits. Default `'top-left'`. A `header-*` / `footer-*` region is
   * drawn by a shell that renders those rows (`GraphCanvasApp`, or
   * `<RegionToolbars>` in a custom shell); `<Toolbars>` draws the rest.
   */
  region?: ToolbarRegion;
  /**
   * Exact insets from the canvas edges, in place of the region's anchor — for a
   * custom layout. Only for a region over the canvas.
   */
  insets?: ToolbarInsets;
  /**
   * Distance from the anchored edges for a region over the canvas, in px — one
   * number for both axes or `{ x, y }`. Ignored with {@link insets} and in the
   * header / footer. Default `8`.
   */
  offset?: number | { x: number; y: number };
  /**
   * Item flow. Default: `'vertical'` for the `left` / `right` anchors,
   * `'horizontal'` everywhere else.
   */
  orientation?: 'horizontal' | 'vertical';
  /**
   * Stretch along the anchored edge — full height for `left` / `right`, full
   * width for `top` / `bottom`. Ignored for corners, `center` and insets.
   * Default `false`.
   */
  stretch?: boolean;
  /**
   * A fixed width in px, the items spread across it — a bar matched to what it
   * sits under (the minimap). Default: as wide as its items.
   */
  width?: number;
  /**
   * The panel's surface. `true` draws the card (background, border, shadow);
   * `'hairline'` a border hairline on a translucent background, no shadow — the
   * light toolbar row that lets the drawing show through; `false` nothing.
   * Default `true` over the canvas, `false` in the header / footer.
   */
  surface?: boolean | 'hairline';
  /** Where the items sit along the panel's flow. Default `'start'`. */
  align?: 'start' | 'center' | 'end';
  /**
   * How items draw their face: the icon alone, the icon and its text, or the
   * text alone. An item with no icon always shows its text. Default `'icon'`.
   */
  display?: 'icon' | 'icon-text' | 'text';
  /** Item size: `'sm'` (28px) or `'md'` (32px). Default `'sm'`. */
  size?: 'sm' | 'md';
  /**
   * A panel rail: its `panel` items open their panel beside it, one open at a
   * time. Default `false`.
   */
  rail?: boolean;
  /** Show the panel. Default `true`. */
  visible?: boolean;
  /**
   * The app modes the panel shows in — the `app.mode` command's value, a
   * viewer's choice that is never saved with the board. Default: every mode. A
   * board with no modes shows it.
   */
  modes?: string[];
  /**
   * `'idle'` fades the panel while the pointer rests over the board and brings it
   * back on any movement — chrome that should not compete with the drawing
   * (Focus, Present). Default: always shown.
   */
  fade?: 'idle';
  /**
   * Let the panel fold down to a few of its items — the "tools off" row. A
   * trailing *Hide the tools* control folds it to the items whose `key` is in
   * `keep`, followed by *Show the tools*, which opens it again. Whether it is
   * folded is the viewer's, held by the drawing surface; {@link collapsed}
   * only says how it starts.
   */
  collapsible?: {
    /** Keys of the items that stay while folded, in their order in `items`. */
    keep: string[];
    /** Default `Show the tools`. */
    showLabel?: string;
    /** Default `Hide the tools`. */
    hideLabel?: string;
    /** Ids of other panels hidden while this one is folded — "nothing else floats". */
    hides?: string[];
  };
  /** With {@link collapsible}: start folded. Default `false`. */
  collapsed?: boolean;
  /** The panel's items, in order. */
  items: ToolbarItemSpec[];
}
