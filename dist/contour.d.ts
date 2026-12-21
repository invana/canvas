import * as contour from '@invana/graph-layer-d3-contour';

type FillLayerCtorOptions = ConstructorParameters<typeof contour.DensityContourFillLayer>[0]['options'];
interface DensityContourFillLayerProps extends Omit<FillLayerCtorOptions, 'graphLayerId'> {
    /** Layer id; default `'density'`. Changing this remounts the layer. */
    id?: string;
    /** Source `GraphLayer` id whose node positions feed the density estimate; default `'graph'`. */
    graphLayerId?: string;
    /**
     * Paint order. Default `-1` — behind the graph, so the bands sit under the
     * nodes they describe.
     */
    zIndex?: number;
    /**
     * Recompute the bands whenever a layout run settles. The density is derived
     * from node **positions**, and the layer's own `auto` recompute only listens
     * for `data:changed` — so without this the bands stay where the nodes started.
     * Default `true`; pass a layout id to react to just that one.
     */
    recomputeOnLayout?: boolean | string;
}
/**
 * Declarative wrapper for `@invana/graph-layer-d3-contour`
 * `DensityContourFillLayer` — filled iso-bands from a d3-contour density
 * estimate over a source `GraphLayer`'s node positions.
 *
 * Mount/unmount toggles the overlay — conditionally render it
 * (`{showDensity && <DensityContourFillLayer/>}`) to show/hide the bands.
 *
 * Reactive: appearance options (`bandwidth`, `thresholds`, `cellSize`,
 * `fillOpacity`, `palette`, `padding`) via `layer.setOptions(...)` + a
 * `recompute()`. `id`, `graphLayerId`, `zIndex` and `recomputeOnLayout` are
 * identity — changing any remounts.
 */
declare function DensityContourFillLayer({ id, graphLayerId, zIndex, recomputeOnLayout, ...options }: DensityContourFillLayerProps): null;

type StrokeLayerCtorOptions = ConstructorParameters<typeof contour.DensityContourStrokeLayer>[0]['options'];
interface DensityContourStrokeLayerProps extends Omit<StrokeLayerCtorOptions, 'graphLayerId'> {
    /** Layer id; default `'density-stroke'`. Changing this remounts the layer. */
    id?: string;
    /** Source `GraphLayer` id whose node positions feed the density estimate; default `'graph'`. */
    graphLayerId?: string;
    /** Paint order. Default `-1` — behind the graph, like the fill variant. */
    zIndex?: number;
    /**
     * Recompute the iso-lines whenever a layout run settles. The density is
     * derived from node **positions**, and the layer's own `auto` recompute only
     * listens for `data:changed`. Default `true`; pass a layout id to react to
     * just that one.
     */
    recomputeOnLayout?: boolean | string;
}
/**
 * Declarative wrapper for `@invana/graph-layer-d3-contour`
 * `DensityContourStrokeLayer` — the stroked / Observable-style iso-lines of the
 * same density estimate. Compose it with `<DensityContourFillLayer>` (same
 * `graphLayerId`, different `zIndex`) for fill + outline together.
 *
 * Reactive: appearance options via `layer.setOptions(...)` + a `recompute()`.
 * `id`, `graphLayerId`, `zIndex` and `recomputeOnLayout` are identity —
 * changing any remounts.
 */
declare function DensityContourStrokeLayer({ id, graphLayerId, zIndex, recomputeOnLayout, ...options }: DensityContourStrokeLayerProps): null;

export { DensityContourFillLayer, type DensityContourFillLayerProps, DensityContourStrokeLayer, type DensityContourStrokeLayerProps };
