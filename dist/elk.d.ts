import * as elk from '@invana/graph-layout-elkjs';
import { FitViewOptions } from '@invana/canvas';

type ElkLayoutCtorOptions = ConstructorParameters<typeof elk.ElkLayout>[0];
interface ElkLayoutProps {
    /**
     * Layout id. When set, the layout is **registered by id** on `canvas.layouts`
     * and driven by `config.activeLayout` (config-first): `GraphCanvas` runs it
     * once data is present and re-runs on topology change — no manual `apply`.
     * When omitted, the layout is built and `apply(layer)`-ed on mount.
     */
    id?: string;
    /**
     * Id of the `<GraphLayer>` this layout drives. Default `'graph'`. The wrapper
     * looks the layer up at mount time; if it isn't registered yet, mount the
     * layout *after* the layer in JSX order.
     */
    targetLayerId?: string;
    /**
     * Padding in screen pixels for the auto-fit that runs when the solve
     * completes. `null` disables auto-fit.
     *
     * Ignored when the canvas has armed its own fitter (`config.fitOnLoad: true`,
     * which `GraphCanvasApp` ships on by default) — the engine frames on the same
     * run, and two owners writing the transform is a visible extra hop. Default
     * `80`, which then applies only when `fitOnLoad` is off.
     */
    fitPadding?: number | null;
    /**
     * How that auto-fit frames: `maxZoom` caps it, `minZoom` floors it and
     * `align: 'start'` puts content too wide for the floor top-left — see
     * `Canvas.fitView`. Init-only. Default: neither cap nor floor.
     */
    fitOptions?: FitViewOptions;
    /**
     * `ElkLayout` constructor options (`algorithm`, `direction`, `nodeSpacing`,
     * …). In the config-first path (`id` set), prefer putting these in
     * `config.layouts[id]` instead — they apply by id via `update()`.
     */
    options?: ElkLayoutCtorOptions;
}
/**
 * Declarative wrapper for `@invana/graph-layout-elkjs` `ElkLayout`.
 *
 * Two modes, matching `<D3ForceLayout>`:
 * - **Config-first (`id` set):** register the layout on `canvas.layouts` by id;
 *   `config.activeLayout` runs it (and re-runs on data/topology change).
 * - **Bare (no `id`):** build + `apply(layer)` on mount.
 *
 * Both wire `end → camera.fitContent(...)` unless `fitPadding` is `null`.
 * Unmount stops the run (config-first also unregisters).
 *
 * All inputs are init-only — remount with a new `key` to re-seed, or patch by
 * id through `canvas.update({ layouts: { [id]: … } })`.
 */
declare function ElkLayout({ id, targetLayerId, fitPadding, fitOptions, options, }: ElkLayoutProps): null;

export { ElkLayout, type ElkLayoutProps };
