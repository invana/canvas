import * as d3Sankey from '@invana/graph-layout-d3-sankey';

type D3SankeyLayoutCtorOptions = ConstructorParameters<typeof d3Sankey.D3SankeyLayout>[0];
interface D3SankeyLayoutProps {
    /**
     * Layout id. When set, the layout is **registered by id** on `canvas.layouts`
     * and driven by `config.activeLayout` (config-first). When omitted, the
     * layout is built and `apply(layer)`-ed on mount.
     */
    id?: string;
    /**
     * Id of the `<GraphLayer>` this layout drives. Default `'graph'`. The wrapper
     * looks the layer up at mount time; if it isn't registered yet, mount the
     * layout *after* the layer in JSX order.
     */
    targetLayerId?: string;
    /**
     * Padding in screen pixels for the auto-fit that runs when the layout
     * completes. `null` disables auto-fit.
     *
     * Ignored when the canvas has armed its own fitter (`config.fitOnLoad: true`,
     * which `GraphCanvasApp` ships on by default) — the engine frames on the same
     * run, and two owners writing the transform is a visible extra hop. Default
     * `80`, which then applies only when `fitOnLoad` is off.
     */
    fitPadding?: number | null;
    /**
     * `D3SankeyLayout` constructor options (`width`, `height`, `nodeWidth`,
     * `nodePadding`, `align`, …). In the config-first path (`id` set), prefer
     * putting these in `config.layouts[id]` — they apply by id via `update()`.
     */
    options?: D3SankeyLayoutCtorOptions;
}
/**
 * Declarative wrapper for `@invana/graph-layout-d3-sankey` `D3SankeyLayout`.
 *
 * The sankey layout writes node positions **and** per-edge ribbon hints, so it
 * pairs with an edge style that reads them. Two modes, matching
 * `<D3ForceLayout>`: config-first (`id` set → registered, run by
 * `config.activeLayout`) or bare (`apply(layer)` on mount). Both wire
 * `end → camera.fitContent(...)` unless `fitPadding` is `null`.
 *
 * All inputs are init-only — remount with a new `key`, or patch by id through
 * `canvas.update({ layouts: { [id]: … } })`.
 */
declare function D3SankeyLayout({ id, targetLayerId, fitPadding, options, }: D3SankeyLayoutProps): null;

export { D3SankeyLayout, type D3SankeyLayoutProps };
