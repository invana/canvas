import { MapLayerOptions, GeoFeaturesLayerOptions } from '@invana/graph-layer-maplibre';

interface MapLayerProps extends MapLayerOptions {
    /** Layer id; default `'map'`. Changing this remounts the layer. */
    id?: string;
    /**
     * Paint order. Default `-100` — the basemap sits under every domain layer.
     * (The MapLibre canvas itself lives *below* the Pixi canvas in the DOM; the
     * `zIndex` orders this layer against other engine layers.)
     */
    zIndex?: number;
}
/**
 * Declarative wrapper for `@invana/graph-layer-maplibre` `MapLayer` — a MapLibre
 * GL basemap under the canvas, whose camera the engine mirrors every frame.
 *
 * MapLibre owns pan / zoom, so **don't** also mount `<DragPanBehaviour>` /
 * `<WheelZoomBehaviour>` — the two camera drivers fight. Inside
 * `<GraphCanvasApp>` that means `bundle={false}` (the bundle registers both).
 *
 * Pin node positions with the package's standalone `projectLngLat([lng, lat])`
 * — the same mercator math as `layer.project(...)`, callable while shaping
 * `data`, before any layer exists.
 *
 * Reactive: `styleUrl` / `center` / `zoom` / the rest of `MapLayerOptions` via
 * `layer.setOptions(...)`. `id` and `zIndex` are identity — changing either
 * remounts (and rebuilds the map).
 */
declare function MapLayer({ id, zIndex, ...options }: MapLayerProps): null;

interface GeoFeaturesLayerProps extends GeoFeaturesLayerOptions {
    /** Layer id; default `'geo-features'`. Changing this remounts the layer. */
    id?: string;
    /** Paint order. Default `5` — over a basemap, under markers. */
    zIndex?: number;
}
/**
 * Declarative wrapper for `@invana/graph-layer-maplibre` `GeoFeaturesLayer` —
 * areas, routes and radii from GeoJSON, drawn with pixel-constant strokes and
 * labels. Renders nothing.
 *
 * Under a `<MapLayer>`, pass its id as `mapLayerId` so clicks and hovers reach the
 * features; add this layer *after* the map. `features`, `defaults`, labels and the
 * unconfirmed rule are reactive; `id`, `zIndex` and `mapLayerId` are identity.
 */
declare function GeoFeaturesLayer({ id, zIndex, mapLayerId, ...options }: GeoFeaturesLayerProps): null;

export { GeoFeaturesLayer, type GeoFeaturesLayerProps, MapLayer, type MapLayerProps };
