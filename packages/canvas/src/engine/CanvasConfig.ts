/**
 * `CanvasConfig` — the canvas's visual configuration as **pure JSON**, keyed by
 * instance id. No class references, so it serialises cleanly: persist it, diff
 * it, or generate a settings UI from it.
 *
 * Classes are registered imperatively (`canvas.layers.add(new XLayer({ id }))`);
 * the config addresses those instances by the *same id* and is applied through
 * `Canvas.update()` — which fans each slice to the instance's `setOptions`.
 *
 * See `unified-canvas-options-plan.md`.
 */

import { mergeItems } from '@invana/canvas-core';
import type { CanvasLayoutPreset, ToolbarItemEntry, ToolbarItemResolver, ToolbarSpec, EasingName } from '@invana/canvas-core';

/** Per-instance options keyed by id. Each value is the instance's own option bag. */
export interface CanvasConfig {
  /** Layer options keyed by the layer's id. */
  layers?: Record<string, Record<string, unknown>>;
  /** Behaviour options keyed by the behaviour's id. */
  behaviours?: Record<string, Record<string, unknown>>;
  /** Layout options keyed by the layout's id. */
  layouts?: Record<string, Record<string, unknown>>;
  /**
   * Id of the active layout among {@link layouts}. A graph runs one at a time.
   * `Canvas.runLayout(id)` applies it; a domain facade (e.g. `GraphCanvas`)
   * auto-runs it when the target layer's data changes.
   */
  activeLayout?: string;
  /**
   * A layout preset by id, and the options changed over its defaults
   * (`definition.layoutPreset`); `null` clears it. The base canvas only records
   * it. A `GraphCanvas` expands it in the same write into the `activeLayout`,
   * `layouts` and edge-shape slices that take effect — so a preset in a
   * declarative config, an import or a walkthrough step acts just as
   * `GraphCanvas.applyLayoutPreset` does.
   */
  layoutPreset?: CanvasLayoutPreset | null;
  /**
   * Floating toolbars over the canvas, keyed by toolbar id. In `Canvas.update`
   * each spec **replaces** that toolbar whole; `null` removes it. Defaults and
   * overrides combine by item key before that, through {@link mergeConfig}.
   * Pure JSON — items name commands / icons / widgets by string. See
   * `ToolbarSpec` and `Canvas.commands`.
   */
  toolbars?: Record<string, ToolbarSpec | null>;
  /**
   * The interaction mode (`view.interaction.viewMode` — the modeller "tool") a
   * canvas **starts** in. Stored as `definition.canvas.defaultViewMode`, and
   * applied to the live mode only by the first config that carries it, so a
   * later `update` never yanks the user out of the tool they picked. Behaviours
   * with `modes` follow the live mode. Absent = `'select'`.
   */
  defaultViewMode?: string;
  /**
   * Fit the camera to content **once on load**, so the drawing is centred when it
   * first appears — independent of any layout. The engine fits the union of its
   * world layers' bounds once, after the viewport has its real size and (when an
   * {@link activeLayout} is set) that layout has settled. Default `false`
   * (opt-in). Init-only: read when the canvas initialises.
   */
  fitOnLoad?: boolean;
  /**
   * Ease the **first** auto-fit instead of snapping to it, so the view glides
   * into frame. Absent (the default) keeps today's instant fit.
   *
   * Only the first fit of a canvas's life is eased. The auto-fitter re-fits as
   * a layout runs, and easing each of those would turn a settling graph into a
   * chase; and once the user has touched the camera, any camera write of ours
   * is already on thin ice (see the rejected `fitOnResize`, `D7`). A user pan or
   * zoom mid-glide cancels it outright.
   *
   * Requires {@link fitOnLoad} — there is no first auto-fit without it.
   * Init-only, and pure JSON: the easing is a **name**, never a function.
   */
  fitAnimation?: {
    /** Glide length in ms. Default `400`. */
    durationMs?: number;
    /** Named easing curve. Default `'easeOutCubic'`. */
    easing?: EasingName;
  };
  /**
   * Fade the canvas's **world** content in once, the first time it is worth
   * showing, instead of cutting from blank to complete. Absent (the default) is
   * today's behaviour and costs nothing.
   *
   * This is one alpha tween on the world surfaces — not a per-item effect — so
   * it works for any content (graph, ER diagram, map) and its cost does not
   * grow with the number of items. Screen-fixed layers are excluded: overlay
   * chrome blinking in reads as a glitch, not as an arrival. For a *staggered*
   * per-item sweep, reach for `@invana/graph`'s `EntranceBehaviour` instead;
   * the two are independent and composable.
   *
   * ### When it plays
   *
   * Once per canvas, on the first frame worth showing — with {@link fitOnLoad},
   * the first fit (the moment the camera has framed real positions); otherwise
   * the first data flush. The world surfaces are held at alpha 0 from the moment
   * this config lands until then, so nothing paints at full opacity first. A
   * bounded grace period releases the fade regardless, so a canvas whose trigger
   * never arrives can never stay invisible.
   *
   * Init-only, and pure JSON.
   */
  entrance?: {
    /** The only entrance kind today: a straight opacity fade. */
    kind: 'fade';
    /** Fade length in ms. Default `320`. */
    durationMs?: number;
    /** Named easing curve. Default `'easeOutCubic'`. */
    easing?: EasingName;
  };
}

/** Narrow an instance to one exposing `setOptions`. */
export function configurable(inst: unknown): { setOptions(patch: unknown): void } | undefined {
  return inst && typeof (inst as { setOptions?: unknown }).setOptions === 'function'
    ? (inst as { setOptions(patch: unknown): void })
    : undefined;
}

/**
 * An instance's current value for one option `key`: from `getOptions()` when it
 * has the key (behaviours, most layers), else from its `options` field (layers'
 * construction options; behaviours that resolve defaults there). `undefined`
 * when neither holds it.
 */
export function currentOption(inst: unknown, key: string): unknown {
  if (!inst || typeof inst !== 'object') return undefined;
  const getOptions = (inst as { getOptions?: () => unknown }).getOptions;
  const live = typeof getOptions === 'function' ? (getOptions.call(inst) as Record<string, unknown> | undefined) : undefined;
  if (live && typeof live === 'object' && live[key] !== undefined) return live[key];
  const options = (inst as { options?: unknown }).options;
  return options && typeof options === 'object' ? (options as Record<string, unknown>)[key] : undefined;
}

/** A plain (POJO) object — the only kind merge recurses into. */
function isPlainObject(v: unknown): v is Record<string, unknown> {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) return false;
  const proto = Object.getPrototypeOf(v) as unknown;
  return proto === Object.prototype || proto === null;
}

/**
 * Recursively merge `patch` into `base`. Plain objects merge field-by-field;
 * everything else (arrays, functions, class instances, primitives) replaces —
 * matching the shallow semantics of `GraphLayer.setNodeDefaults`.
 */
export function deepMerge(base: unknown, patch: unknown): unknown {
  if (!isPlainObject(base) || !isPlainObject(patch)) return patch;
  const out: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(patch)) {
    // Skip prototype-polluting keys — this merge runs on untrusted imported
    // config (see importState). Copy-based, so pollution stays local, but the
    // guard keeps a corrupted merge result from ever forming.
    if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
    out[k] = isPlainObject(v) && isPlainObject(out[k]) ? deepMerge(out[k], v) : v;
  }
  return out;
}

/** A toolbar as an override writes it: any fields to change, and items merged by key (strings and patches allowed). */
export type ToolbarOverride = Partial<Omit<ToolbarSpec, 'items'>> & { items?: ToolbarItemEntry[] };

/** A {@link CanvasConfig} as an override writes it: toolbars are {@link ToolbarOverride}s. */
export type CanvasConfigOverride = Omit<CanvasConfig, 'toolbars'> & { toolbars?: Record<string, ToolbarOverride | null> };

/**
 * Merge an override over a base config — where an app's defaults meet a host's
 * overrides. Everything merges as {@link deepMerge} does, except each toolbar's
 * `items`, which merge **by key** (`mergeItems`): an override changes one item
 * without copying the list, `hidden: true` removes it, a string is the catalog
 * item of that name. `resolve` is the item catalog; the result holds full items
 * only, ready for `Canvas.update`. A `null` toolbar stays `null` (removes it).
 */
export function mergeConfig(base: CanvasConfig, patch: CanvasConfigOverride, resolve: ToolbarItemResolver): CanvasConfig {
  const { toolbars, ...rest } = patch;
  const out = deepMerge(base, rest) as CanvasConfig;
  if (!toolbars) return out;
  const merged: Record<string, ToolbarSpec | null> = { ...base.toolbars };
  for (const [id, override] of Object.entries(toolbars)) {
    if (id === '__proto__' || id === 'constructor' || id === 'prototype') continue;
    if (override === null) {
      merged[id] = null;
      continue;
    }
    const prev = base.toolbars?.[id] ?? undefined;
    const { items, ...fields } = override;
    const spec = deepMerge(prev ?? { kind: 'toolbar', items: [] }, fields) as ToolbarSpec;
    merged[id] = { ...spec, items: mergeItems(prev?.items ?? [], items ?? [], resolve) };
  }
  return { ...out, toolbars: merged };
}
