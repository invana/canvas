/**
 * **Panels** as JSON — a side card an app opens from its rail (Legend,
 * Styling, Changes). The panel's body is a component registered by name in the
 * app's registry; everything else here is data, so a panel saves, merges by
 * `id` and travels with the app's overrides.
 */

import type { CanvasDensity, ToolbarItemSpec } from './toolbars';

/** One panel an app can open. */
export interface PanelSpec {
  /** Stable id — the `app.panel` command's value while it is open. */
  id: string;
  /** The body: a panel component's name in the app's registry (`'legend'`, `'studio.risk'`). */
  component: string;
  /** JSON handed to the component (Legend's sections, Filter's operators). Default `{}`. */
  options?: Record<string, unknown>;
  /** The panel's title, and its rail item's tooltip. */
  title: string;
  /** Its rail icon, by name in the app's icon registry. */
  icon: string;
  /** A command whose value is shown beside the title — `7 types`, `12 entries`. */
  count?: string;
  /** A command whose value is drawn as a badge on its rail icon — the unsaved changes. */
  badge?: string;
  /** The panel's own controls in its bar — *Show all*, undo · redo. */
  actions?: ToolbarItemSpec[];
  /** The app modes it is offered in. Default: every mode. */
  modes?: string[];
  /** A command name: the panel is offered only while that command's value is truthy. */
  when?: string;
  /** The lowest board density it is offered in. Default `'on'`. */
  density?: CanvasDensity;
  /** Draw a line above its rail icon — Export sits apart from the views. */
  separatorBefore?: boolean;
  /**
   * List it on the rail. Default `true`. `false` keeps it off the rail while
   * `app.panel` still opens it — a panel a tool opens, like Explorer's Find.
   */
  rail?: boolean;
  /** Its width when it floats beside the rail, px. Default `300`. */
  width?: number;
}
