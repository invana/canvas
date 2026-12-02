import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    contour: 'src/entries/contour.ts',
    maplibre: 'src/entries/maplibre.ts',
    elk: 'src/entries/elk.ts',
    sankey: 'src/entries/sankey.ts',
  },
  format: ['esm'],
  dts: true,
  clean: true,
  sourcemap: true,
  treeshake: true,
  // Shared chunks keep one CanvasContext across the main and subpath entries.
  splitting: true,
  minify: false,
  external: [
    'react',
    'react-dom',
    'pixi.js',
    '@invana/canvas',
    '@invana/graph',
    '@invana/graph-layout-d3-force',
    // Optional peers behind the overlay-layer / layout wrappers — kept external
    // so a consumer that never renders them doesn't need them installed.
    '@invana/graph-layout-elkjs',
    '@invana/graph-layout-d3-sankey',
    '@invana/graph-layer-d3-contour',
    '@invana/graph-layer-maplibre',
    'maplibre-gl',
  ],
});
