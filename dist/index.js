import { Layer, Behaviour, WorldLayer, SpecProjector } from '@invana/canvas';
import maplibregl from 'maplibre-gl';
import polylabel from 'polylabel';

// src/MapLayer.ts

// src/basemapTint.ts
function rgb(n) {
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
function mix(a, b, t) {
  const [ar, ag, ab] = rgb(a);
  const [br, bg, bb] = rgb(b);
  const ch = (x, y) => Math.round(x + (y - x) * t).toString(16).padStart(2, "0");
  return `#${ch(ar, br)}${ch(ag, bg)}${ch(ab, bb)}`;
}
function hex(n) {
  return mix(n, n, 0);
}
var ROAD = /(road|highway|motorway|street|path|bridge|tunnel|rail|ferry|transit)/;
var LAND = /(park|landcover|landuse|wood|grass|sand|pitch|cemetery|hospital|school|glacier|ice)/;
function computeTint(layers, theme) {
  const p = theme.palette;
  const surface = p.surface;
  const foreground = p.foreground;
  if (surface === void 0 || foreground === void 0) return [];
  const muted = p.muted ?? foreground;
  const accent = p.accent ?? foreground;
  const dark = theme.kind === "dark";
  const water = mix(surface, accent, dark ? 0.28 : 0.22);
  const land = mix(surface, muted, dark ? 0.12 : 0.1);
  const building = mix(surface, muted, dark ? 0.2 : 0.16);
  const road = mix(surface, foreground, dark ? 0.12 : 0.08);
  const casing = mix(surface, foreground, dark ? 0.2 : 0.16);
  const boundary = mix(surface, muted, 0.5);
  const text = mix(foreground, surface, 0.2);
  const ops = [];
  const set = (layer, prop, value) => {
    ops.push({ layer, prop, value });
  };
  for (const { id, type } of layers) {
    if (type === "background") {
      set(id, "background-color", hex(surface));
    } else if (type === "fill") {
      if (id.startsWith("water")) set(id, "fill-color", water);
      else if (id === "building") set(id, "fill-color", building);
      else if (LAND.test(id)) set(id, "fill-color", land);
    } else if (type === "line") {
      if (id.startsWith("water")) set(id, "line-color", water);
      else if (id.startsWith("boundary")) set(id, "line-color", boundary);
      else if (ROAD.test(id)) set(id, "line-color", id.includes("casing") ? casing : road);
    } else if (type === "symbol") {
      set(id, "text-color", text);
      set(id, "text-halo-color", hex(surface));
    }
  }
  return ops;
}

// src/mercator.ts
var WORLD_SIZE = 512;
var MAX_LATITUDE = 85.05112878;
function projectLngLat(lngLat) {
  const [lng, lat] = lngLat;
  const clampedLat = Math.max(-MAX_LATITUDE, Math.min(MAX_LATITUDE, lat));
  const sin = Math.sin(clampedLat * Math.PI / 180);
  const x = (lng + 180) / 360 * WORLD_SIZE;
  const y = (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * WORLD_SIZE;
  return { x, y };
}
function unprojectWorld(world) {
  const lng = world.x / WORLD_SIZE * 360 - 180;
  const n = Math.PI - 2 * Math.PI * (world.y / WORLD_SIZE);
  const lat = 180 / Math.PI * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
  return [lng, lat];
}

// src/MapLayer.ts
var BLANK_STYLE = {
  version: 8,
  name: "invana-blank",
  sources: {},
  layers: [{ id: "background", type: "background", paint: { "background-color": "#eef0f3" } }]
};
var BLANK_STYLE_DARK = {
  ...BLANK_STYLE,
  name: "invana-blank-dark",
  layers: [{ id: "background", type: "background", paint: { "background-color": "#1a1c20" } }]
};
var OPENFREEMAP_STYLES = {
  light: "https://tiles.openfreemap.org/styles/positron",
  dark: "https://tiles.openfreemap.org/styles/dark",
  liberty: "https://tiles.openfreemap.org/styles/liberty"
};
var MapLayer = class extends Layer {
  kind = "map-layer";
  map = null;
  mapContainer = null;
  ownsMapContainer = false;
  originalCanvasPointerEvents = null;
  originalCanvasPosition = null;
  originalCanvasZIndex = null;
  /** Callbacks for a user drag of the map — see {@link cameraDriver}. */
  gestureListeners = /* @__PURE__ */ new Set();
  /** How many tools currently hold the map's drag / double-click-zoom / box-zoom. */
  gestureHolds = 0;
  handleMapMove = () => this.syncCameraFromMap();
  /** Unsubscribe from `theme:change` — set on mount, cleared on unmount. */
  offTheme = null;
  /** The style last handed to MapLibre, so a no-op re-resolve skips `setStyle`. */
  appliedStyle;
  /** Whether the live style carries our `'themed'` paint overrides (so turning it off can reload a clean one). */
  tinted = false;
  /** The tint found no layer to dress — warned once, not per theme change. */
  warnedNoTint = false;
  constructor(opts) {
    super({
      ...opts,
      // The map is a basemap — clicks on empty map area should fall through
      // to the (non-existent) layer below, not be claimed here. Domain
      // layers above still hit-test normally.
      hittable: opts.hittable ?? false,
      // Always render — the map fills the whole viewport regardless of
      // where graph content sits.
      cullable: opts.cullable ?? false
    });
  }
  /** The underlying MapLibre Map. `null` before mount / after unmount. */
  get maplibre() {
    return this.map;
  }
  createState() {
    return { ready: false };
  }
  /**
   * Project a geographic coordinate to canvas world coordinates.
   *
   * Returns mercator pixels at zoom 0 (a 512×512 square for the whole
   * earth). Stable across map zoom — pin nodes once at setup and let the
   * camera handle the rest.
   *
   * @example
   *   const { x, y } = mapLayer.project([airport.lng, airport.lat]);
   *   graphLayer.setData({ nodes: [{ id, position: { x, y }, ... }], ... });
   */
  project(lngLat) {
    return projectLngLat(lngLat);
  }
  /**
   * Inverse of {@link project} — world coords back to `[lng, lat]`. Useful
   * for hit-testing or reporting the geographic location under a cursor.
   */
  unproject(world) {
    return unprojectWorld(world);
  }
  /**
   * Apply a config patch — the seam `canvas.update({ layers: { [id]: … } })`
   * (and therefore the settings editors + the React wrapper) drives. Merges
   * over the current options, then pushes the live-changeable ones to MapLibre:
   * `styleUrl` swaps the basemap, `center` / `zoom` jump the view, `minZoom` /
   * `maxZoom` re-clamp it.
   *
   * Mount-time-only fields (`mountTarget`, `passInputToMap`) are stored but not
   * re-applied — remove and re-add the layer to change those.
   */
  setOptions(patch) {
    Object.assign(this.options, patch);
    const map = this.map;
    if (!map) return;
    if (patch.styleUrl !== void 0 || patch.styleUrlDark !== void 0 || patch.basemap !== void 0) {
      const leavingTint = this.tinted && patch.basemap !== void 0 && patch.basemap !== "themed";
      this.applyThemedStyle(leavingTint);
      this.applyTint();
    }
    if (patch.minZoom !== void 0) map.setMinZoom(patch.minZoom);
    if (patch.maxZoom !== void 0) map.setMaxZoom(patch.maxZoom);
    if (patch.center !== void 0 || patch.zoom !== void 0) {
      map.jumpTo({
        ...patch.center ? { center: [patch.center[0], patch.center[1]] } : {},
        ...patch.zoom !== void 0 ? { zoom: patch.zoom } : {}
      });
    }
  }
  /**
   * The style for the canvas's current theme. An explicit style wins —
   * `styleUrlDark` while dark (when set), otherwise `styleUrl` — then the
   * {@link MapLayerOptions.basemap} built-in, then the blank style.
   */
  resolveStyle() {
    const dark = this.ctx?.theme.current()?.kind === "dark";
    const o = this.options;
    const explicit = (dark ? o.styleUrlDark : void 0) ?? o.styleUrl;
    if (explicit != null) return explicit;
    const b = o.basemap;
    if (b === "light" || b === "dark") return OPENFREEMAP_STYLES[b];
    if (b === "auto" || b === "themed") return dark ? OPENFREEMAP_STYLES.dark : OPENFREEMAP_STYLES.light;
    return dark ? BLANK_STYLE_DARK : BLANK_STYLE;
  }
  /** Whether the resolved style is a blank one: it takes the theme's surface like a themed basemap does. */
  isBlank() {
    const s = this.resolveStyle();
    return s === BLANK_STYLE || s === BLANK_STYLE_DARK;
  }
  /**
   * `setStyle` only when the theme-resolved style actually changed (or `force`).
   * A swap drops the tint with the old style; the `style.load` handler re-applies it.
   */
  applyThemedStyle(force = false) {
    const next = this.resolveStyle();
    if (!this.map || !force && next === this.appliedStyle) return;
    this.appliedStyle = next;
    this.tinted = false;
    this.map.setStyle(next);
  }
  /**
   * Dress the loaded style in the published palette — `basemap: 'themed'` only.
   * Safe to call at any time: before the style is parsed, with no theme yet, or
   * under an empty palette it does nothing. Idempotent, so every `theme:change`
   * (including a family switch that leaves the style URL alone) can call it.
   */
  applyTint() {
    const map = this.map;
    const theme = this.ctx?.theme.current();
    if (!map || !theme || this.options.basemap !== "themed" && !this.isBlank()) return;
    let layers;
    try {
      layers = map.getStyle()?.layers ?? [];
    } catch {
      return;
    }
    const ops = computeTint(layers, theme);
    if (ops.length === 0) {
      if (layers.length > 0 && Object.keys(theme.palette).length > 0 && !this.warnedNoTint) {
        this.warnedNoTint = true;
        console.warn(
          `[MapLayer] basemap 'themed': no layer of the loaded style matched the tint (layer ids it knows: background, water, landcover/landuse fills, building, road lines, boundary, symbols).`
        );
      }
      return;
    }
    for (const { layer, prop, value } of ops) {
      try {
        map.setPaintProperty(layer, prop, value);
      } catch {
      }
    }
    this.tinted = true;
  }
  /** Pan/zoom the basemap to a new view. Camera follows automatically via `move`. */
  flyTo(opts) {
    if (!this.map) return;
    this.map.flyTo({
      center: opts.center ? [opts.center[0], opts.center[1]] : void 0,
      zoom: opts.zoom,
      duration: opts.duration ?? 1e3
    });
  }
  /**
   * Stop the map panning, double-click-zooming and box-zooming under a drawing
   * tool, and start reporting its raw pointer as `map:pointer` events. Returns the
   * **release** function. It is refcounted: two tools can hold the map, and it is
   * handed back only when the last lets go. Releasing twice is harmless, and an
   * unmounted layer restores everything itself.
   *
   * The wheel still zooms and the keyboard still works — a tool does not need
   * them off, and an analyst can zoom while drawing.
   *
   * ```ts
   * const release = map.suspendGestures();
   * // … draw …
   * release(); // always: on Escape, on tool exit, on unmount
   * ```
   */
  suspendGestures() {
    this.gestureHolds++;
    this.applyGestureHolds();
    let released = false;
    return () => {
      if (released) return;
      released = true;
      this.gestureHolds = Math.max(0, this.gestureHolds - 1);
      this.applyGestureHolds();
    };
  }
  /** Whether any tool currently holds the map's gestures. */
  get gesturesSuspended() {
    return this.gestureHolds > 0;
  }
  /** Disable or re-enable the three handlers to match the current holds. */
  applyGestureHolds() {
    const map = this.map;
    if (!map) return;
    const hold = this.gestureHolds > 0;
    for (const handler of [map.dragPan, map.doubleClickZoom, map.boxZoom]) {
      if (hold) handler.disable();
      else handler.enable();
    }
  }
  /**
   * A camera driver for `@invana/graph`'s `TrackingBehaviour` follow mode. Under
   * a `MapLayer` the canvas camera is a mirror of the map, so following means
   * moving the **map**; the canvas camera then follows through `move`.
   *
   * ```ts
   * new TrackingBehaviour({ id: 'tracking', targetLayerId: 'vessels', cameraDriver: map.cameraDriver() });
   * ```
   *
   * `centerOn` takes world coordinates and keeps the zoom; `onUserGesture` fires
   * when the user **presses on the map** (a wheel zoom keeps the follow). It is a
   * press, not a drag: a follow camera re-centres every frame, which would stop a
   * drag from ever starting.
   */
  cameraDriver() {
    return {
      centerOn: (x, y) => {
        this.map?.jumpTo({ center: unprojectWorld({ x, y }) });
      },
      onUserGesture: (cb) => {
        this.gestureListeners.add(cb);
        return () => {
          this.gestureListeners.delete(cb);
        };
      }
    };
  }
  onMount(ctx) {
    const canvasEl = ctx.canvasElement;
    if (!canvasEl) {
      throw new Error(
        `MapLayer "${this.id}" requires a DOM-mounted Canvas (canvas.init), not the headless initWithStage path \u2014 there's no element to mount the basemap into.`
      );
    }
    const explicitTarget = this.options.mountTarget;
    if (explicitTarget) {
      this.mapContainer = explicitTarget;
    } else {
      const host = canvasEl.parentElement;
      if (!host) {
        throw new Error(
          `MapLayer "${this.id}": Pixi canvas has no parent element to mount the basemap into.`
        );
      }
      if (getComputedStyle(host).position === "static") {
        host.style.position = "relative";
      }
      const div = document.createElement("div");
      div.dataset.invanaMaplayerId = this.id;
      div.style.cssText = "position:absolute; inset:0; width:100%; height:100%; z-index:0; pointer-events:auto;";
      host.insertBefore(div, host.firstChild);
      this.mapContainer = div;
      this.ownsMapContainer = true;
    }
    this.originalCanvasPosition = canvasEl.style.position;
    this.originalCanvasZIndex = canvasEl.style.zIndex;
    if (getComputedStyle(canvasEl).position === "static") {
      canvasEl.style.position = "relative";
    }
    canvasEl.style.zIndex = "1";
    if (this.options.passInputToMap ?? true) {
      this.originalCanvasPointerEvents = canvasEl.style.pointerEvents;
      canvasEl.style.pointerEvents = "none";
    }
    const styleUrl = this.resolveStyle();
    this.appliedStyle = styleUrl;
    const center = this.options.center ?? [0, 20];
    const zoom = this.options.zoom ?? 1.5;
    this.map = new maplibregl.Map({
      container: this.mapContainer,
      // MapLibre's typings accept `string | StyleSpecification`; we widen to
      // `object` in our public types and cast here.
      style: styleUrl,
      center: [center[0], center[1]],
      zoom,
      minZoom: this.options.minZoom ?? 0,
      maxZoom: this.options.maxZoom ?? 22,
      // Lock orientation: our pixi camera is uniform-scale, no rotation/tilt.
      bearing: 0,
      pitch: 0,
      dragRotate: false,
      pitchWithRotate: false,
      touchPitch: false,
      attributionControl: { compact: true }
    });
    this.map.on("move", this.handleMapMove);
    this.offTheme = ctx.events.on("theme:change", () => {
      this.applyThemedStyle();
      this.applyTint();
    });
    this.map.on("style.load", () => this.applyTint());
    const taken = () => {
      for (const cb of [...this.gestureListeners]) cb();
    };
    this.map.on("mousedown", taken);
    this.map.on("click", (e) => this.events.emit("map:click", { lngLat: [e.lngLat.lng, e.lngLat.lat], world: projectLngLat([e.lngLat.lng, e.lngLat.lat]) }));
    let hoverFrame = 0;
    this.map.on("mousemove", (e) => {
      if (hoverFrame) return;
      const { lng, lat } = e.lngLat;
      hoverFrame = requestAnimationFrame(() => {
        hoverFrame = 0;
        this.events.emit("map:hover", { lngLat: [lng, lat], world: projectLngLat([lng, lat]) });
      });
    });
    const pointer = (phase) => (e) => this.events.emit("map:pointer", {
      phase,
      lngLat: [e.lngLat.lng, e.lngLat.lat],
      world: projectLngLat([e.lngLat.lng, e.lngLat.lat]),
      button: e.originalEvent?.button ?? 0
    });
    this.map.on("mousedown", pointer("down"));
    this.map.on("mouseup", pointer("up"));
    this.map.on("dblclick", pointer("dblclick"));
    let moveFrame = 0;
    this.map.on("mousemove", (e) => {
      if (moveFrame) return;
      const { lng, lat } = e.lngLat;
      const button = e.originalEvent?.buttons ?? 0;
      moveFrame = requestAnimationFrame(() => {
        moveFrame = 0;
        this.events.emit("map:pointer", { phase: "move", lngLat: [lng, lat], world: projectLngLat([lng, lat]), button });
      });
    });
    this.applyGestureHolds();
    this.map.on("touchstart", taken);
    this.map.on("load", () => {
      this.state.update((s) => {
        s.ready = true;
      }, "map:ready");
      this.events.emit("map:ready", {
        center: [this.map.getCenter().lng, this.map.getCenter().lat],
        zoom: this.map.getZoom()
      });
      this.syncCameraFromMap();
    });
    this.syncCameraFromMap();
  }
  onUnmount(ctx) {
    this.gestureHolds = 0;
    this.offTheme?.();
    this.offTheme = null;
    if (this.map) {
      this.map.off("move", this.handleMapMove);
      this.map.remove();
      this.map = null;
    }
    if (this.ownsMapContainer && this.mapContainer?.parentElement) {
      this.mapContainer.parentElement.removeChild(this.mapContainer);
    }
    this.mapContainer = null;
    this.ownsMapContainer = false;
    if (ctx.canvasElement) {
      const el = ctx.canvasElement;
      if (this.originalCanvasPointerEvents !== null) {
        el.style.pointerEvents = this.originalCanvasPointerEvents;
      }
      if (this.originalCanvasPosition !== null) {
        el.style.position = this.originalCanvasPosition;
      }
      if (this.originalCanvasZIndex !== null) {
        el.style.zIndex = this.originalCanvasZIndex;
      }
    }
    this.originalCanvasPointerEvents = null;
    this.originalCanvasPosition = null;
    this.originalCanvasZIndex = null;
  }
  /**
   * Solve for the pixi-viewport transform that lines our world axes up with
   * MapLibre's screen pixels.
   *
   * Pixi viewport projects `world -> screen` as `s = w * scale + position`.
   * We pick a fixed reference point (`lng=0, lat=0` — the mercator equator
   * meridian intersection, world coord `(256, 256)` at our reference zoom)
   * and solve:
   *
   *   screen_of_lat0lng0  =  worldRef * (2 ** map.zoom)  +  viewport.position
   *
   * `screen_of_lat0lng0` comes straight from `map.project([0, 0])` —
   * MapLibre handles all the map's internal padding / world-wrap / pixel
   * ratio for us. We then rewrite `viewport.position` to match.
   */
  syncCameraFromMap() {
    const map = this.map;
    const ctx = this.ctx;
    if (!map || !ctx) return;
    const zoom = map.getZoom();
    const scale = Math.pow(2, zoom);
    const ref = [0, 0];
    const screenRef = map.project([ref[0], ref[1]]);
    const worldRef = this.project(ref);
    const tx = screenRef.x - worldRef.x * scale;
    const ty = screenRef.y - worldRef.y * scale;
    ctx.camera.setTransform({ x: tx, y: ty, zoom: scale }, { clamp: false });
    this.events.emit("map:move", {
      center: [map.getCenter().lng, map.getCenter().lat],
      zoom
    });
  }
};
var read = (node, path) => {
  let v = node;
  for (const key of path.split(".")) {
    if (v === null || typeof v !== "object") return void 0;
    v = v[key];
  }
  return v;
};
var GeoPositionBehaviour = class extends Behaviour {
  kind = "geo-position";
  layer = null;
  off = null;
  constructor(opts) {
    super({ ...opts, shortcuts: opts.shortcuts ?? [] });
  }
  /**
   * Project every node that has a longitude and latitude. Returns how many were
   * moved. Called on load and on `data:changed`; callable directly after an edit
   * that does not fire it.
   */
  apply() {
    const layer = this.layer;
    if (!layer || !this._enabled) return 0;
    const lngPath = this._options.lngPath ?? "data.lng";
    const latPath = this._options.latPath ?? "data.lat";
    const ids = [];
    const xy = [];
    for (const node of layer.store.nodes()) {
      const lng = read(node, lngPath);
      const lat = read(node, latPath);
      if (typeof lng !== "number" || typeof lat !== "number" || !Number.isFinite(lng) || !Number.isFinite(lat)) continue;
      const p = projectLngLat([lng, lat]);
      const at = node.position;
      if (at && Math.fround(p.x) === Math.fround(at.x) && Math.fround(p.y) === Math.fround(at.y)) continue;
      ids.push(node.id);
      xy.push(p.x, p.y);
    }
    if (ids.length > 0) layer.store.internal.setPositionsBulk(ids, Float32Array.from(xy));
    return ids.length;
  }
  onRegister(ctx) {
    const layer = ctx.layers.get(this.targetLayerId);
    if (!layer) {
      throw new Error(
        `GeoPositionBehaviour "${this.id}": layer "${this.targetLayerId}" not found. Add the GraphLayer before registering this behaviour.`
      );
    }
    this.layer = layer;
    this.off = layer.events.on("data:changed", () => this.apply());
  }
  onEnable() {
    this.apply();
  }
  onOptionsChanged() {
    this.apply();
  }
  onDestroy() {
    this.off?.();
    this.off = null;
    this.layer = null;
  }
};

// src/tracking.ts
var METRES_PER_KNOT_PER_SECOND = 1852 / 3600;
var EARTH_CIRCUMFERENCE_M = 40075016686e-3;
function worldUnitsPerMetre(lat) {
  return WORLD_SIZE / (EARTH_CIRCUMFERENCE_M * Math.cos(lat * Math.PI / 180));
}
function lngLatFix(fix) {
  const { x, y } = projectLngLat([fix.lng, fix.lat]);
  const mps = fix.speedKn !== void 0 ? fix.speedKn * METRES_PER_KNOT_PER_SECOND : fix.speedMps;
  return {
    id: fix.id,
    t: fix.t,
    x,
    y,
    ...fix.course !== void 0 ? { course: fix.course } : {},
    ...mps !== void 0 ? { speed: mps * worldUnitsPerMetre(fix.lat) } : {}
  };
}
function lngLatFixes(fixes) {
  return fixes.map(lngLatFix);
}

// src/greatCircle.ts
var DEG = Math.PI / 180;
var RAD = 180 / Math.PI;
function toCartesian(lng, lat) {
  const clng = Math.cos(lng * DEG);
  const slng = Math.sin(lng * DEG);
  const clat = Math.cos(lat * DEG);
  const slat = Math.sin(lat * DEG);
  return [clat * clng, clat * slng, slat];
}
function toLngLat(v) {
  const [x, y, z] = v;
  const lng = Math.atan2(y, x) * RAD;
  const lat = Math.atan2(z, Math.sqrt(x * x + y * y)) * RAD;
  return [lng, lat];
}
function greatCircleSamples(from, to, n) {
  if (n < 2) throw new Error(`greatCircleSamples: n must be >= 2 (got ${n})`);
  const a = toCartesian(from[0], from[1]);
  const b = toCartesian(to[0], to[1]);
  const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  const sinOmega = Math.sin(omega);
  const out = new Array(n);
  if (sinOmega < 1e-9) {
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      out[i] = [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t];
    }
    return out;
  }
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const s1 = Math.sin((1 - t) * omega) / sinOmega;
    const s2 = Math.sin(t * omega) / sinOmega;
    const v = [
      s1 * a[0] + s2 * b[0],
      s1 * a[1] + s2 * b[1],
      s1 * a[2] + s2 * b[2]
    ];
    out[i] = toLngLat(v);
  }
  return out;
}

// src/features/geometry.ts
function projectRing(ring) {
  return ring.map((p) => projectLngLat([p[0], p[1]]));
}
function signedArea(ring) {
  let a = 0;
  for (let i = 0, n = ring.length; i < n; i++) {
    const p = ring[i];
    const q = ring[(i + 1) % n];
    a += p.x * q.y - q.x * p.y;
  }
  return a / 2;
}
function openRing(ring) {
  const n = ring.length;
  if (n > 1 && ring[0].x === ring[n - 1].x && ring[0].y === ring[n - 1].y) return ring.slice(0, n - 1);
  return ring.slice();
}
function segmentsProperlyIntersect(a, b, c, d) {
  const o = (p, q, r) => (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
  const o1 = o(a, b, c);
  const o2 = o(a, b, d);
  const o3 = o(c, d, a);
  const o4 = o(c, d, b);
  return (o1 > 0 && o2 < 0 || o1 < 0 && o2 > 0) && (o3 > 0 && o4 < 0 || o3 < 0 && o4 > 0);
}
function crossesAny(p, q, rings) {
  for (const ring of rings) {
    for (let i = 0, n = ring.length; i < n; i++) {
      const a = ring[i];
      const b = ring[(i + 1) % n];
      if (segmentsProperlyIntersect(p, q, a, b)) return true;
    }
  }
  return false;
}
function keyholeRing(outerIn, holesIn) {
  const outer = openRing(outerIn);
  if (outer.length < 3) return [];
  const sign = Math.sign(signedArea(outer)) || 1;
  const holes = holesIn.map((h) => openRing(h)).filter((h) => h.length >= 3).map((h) => Math.sign(signedArea(h)) === sign ? h.slice().reverse() : h);
  const boundaries = [outer, ...holes];
  let ring = outer.slice();
  const order = holes.map((h, i) => ({ h, i, x: Math.max(...h.map((p) => p.x)) })).sort((a, b) => b.x - a.x);
  for (const { h } of order) {
    let hi = 0;
    for (let i = 1; i < h.length; i++) if (h[i].x > h[hi].x) hi = i;
    const hp = h[hi];
    const candidates = ring.map((p, i) => ({ p, i, d: (p.x - hp.x) ** 2 + (p.y - hp.y) ** 2 })).sort((a, b) => a.d - b.d);
    const seen = candidates.find((c) => !crossesAny(hp, c.p, boundaries));
    if (!seen) continue;
    const rotated = [...h.slice(hi), ...h.slice(0, hi), hp];
    ring = [...ring.slice(0, seen.i + 1), ...rotated, ring[seen.i], ...ring.slice(seen.i + 1)];
  }
  return ring;
}
function pointInRing(x, y, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i];
    const b = ring[j];
    if (a.y > y !== b.y > y && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}
function pointInPolygon(x, y, rings) {
  if (rings.length === 0 || !pointInRing(x, y, rings[0])) return false;
  for (let i = 1; i < rings.length; i++) if (pointInRing(x, y, rings[i])) return false;
  return true;
}
function distanceToSegment(x, y, a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len2 = dx * dx + dy * dy;
  const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / len2));
  return Math.hypot(x - (a.x + t * dx), y - (a.y + t * dy));
}
function distanceToLine(x, y, line) {
  let best = Infinity;
  for (let i = 0; i + 1 < line.length; i++) best = Math.min(best, distanceToSegment(x, y, line[i], line[i + 1]));
  return best;
}
function radiusKmToWorld(km2, lat) {
  return km2 * 1e3 * worldUnitsPerMetre(lat);
}
function validateGeometry(g) {
  const finite = (p) => Number.isFinite(p[0]) && Number.isFinite(p[1]);
  switch (g.type) {
    case "Point":
      return finite(g.coordinates) ? null : "a Point has a non-finite coordinate";
    case "LineString":
      return g.coordinates.length >= 2 && g.coordinates.every(finite) ? null : "a LineString needs at least 2 finite positions";
    case "MultiLineString":
      return g.coordinates.length > 0 && g.coordinates.every((l) => l.length >= 2 && l.every(finite)) ? null : "a MultiLineString needs lines of at least 2 finite positions";
    case "Polygon":
      return polygonOk(g.coordinates) ? null : "a Polygon needs rings of at least 4 finite positions (closed)";
    case "MultiPolygon":
      return g.coordinates.length > 0 && g.coordinates.every(polygonOk) ? null : "a MultiPolygon needs valid polygons";
    default:
      return `unsupported geometry`;
  }
  function polygonOk(rings) {
    return rings.length > 0 && rings.every((r) => r.length >= 4 && r.every(finite));
  }
}
function prepare(g) {
  switch (g.type) {
    case "Point":
      return { kind: "point", at: projectLngLat([g.coordinates[0], g.coordinates[1]]), lat: g.coordinates[1] };
    case "LineString":
      return { kind: "lines", lines: [projectRing(g.coordinates)] };
    case "MultiLineString":
      return { kind: "lines", lines: g.coordinates.map(projectRing) };
    case "Polygon":
      return { kind: "polygons", polygons: [g.coordinates.map(projectRing)] };
    case "MultiPolygon":
      return { kind: "polygons", polygons: g.coordinates.map((poly) => poly.map(projectRing)) };
    default:
      return { kind: "lines", lines: [] };
  }
}
function boundsOf(points) {
  if (points.length === 0) return null;
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (const p of points) {
    if (p.x < x0) x0 = p.x;
    if (p.y < y0) y0 = p.y;
    if (p.x > x1) x1 = p.x;
    if (p.y > y1) y1 = p.y;
  }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}
function centred(points) {
  const b = boundsOf(points);
  const cx = b.x + b.w / 2;
  const cy = b.y + b.h / 2;
  return { cx, cy, points: points.map((p) => ({ x: p.x - cx, y: p.y - cy })) };
}

// src/features/provenance.ts
function parseReliability(code) {
  if (typeof code !== "string") return null;
  const m = /^([A-Fa-f])([1-6])$/.exec(code.trim());
  if (!m) return null;
  return { source: m[1].toUpperCase(), information: Number(m[2]) };
}
function provenanceProblems(p) {
  if (!p) return [];
  const out = [];
  if (p.confidence !== void 0 && !(typeof p.confidence === "number" && p.confidence >= 0 && p.confidence <= 1)) {
    out.push("confidence must be a number from 0 to 1");
  }
  if (p.reliability !== void 0 && parseReliability(p.reliability) === null) {
    out.push('reliability must be an Admiralty code such as "B2" (A\u2013F then 1\u20136)');
  }
  if (p.reportedAt !== void 0 && (typeof p.reportedAt !== "string" || Number.isNaN(Date.parse(p.reportedAt)))) {
    out.push("reportedAt must be an ISO 8601 date string");
  }
  for (const key of ["source", "author", "classification"]) {
    if (p[key] !== void 0 && typeof p[key] !== "string") out.push(`${key} must be a string`);
  }
  return out;
}

// src/features/style.ts
var BUILT_IN_STYLE = {
  polygon: { stroke: "#2563eb", strokeWidthPx: 2, strokeOpacity: 0.9, fill: "#2563eb", fillOpacity: 0.15, pointRadiusPx: 6 },
  line: { stroke: "#2563eb", strokeWidthPx: 2.5, strokeOpacity: 0.9, fill: "#2563eb", fillOpacity: 0, pointRadiusPx: 6 },
  point: { stroke: "#ffffff", strokeWidthPx: 1.5, strokeOpacity: 1, fill: "#2563eb", fillOpacity: 0.9, pointRadiusPx: 6 }
};
function parseColor(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value & 16777215;
  if (typeof value !== "string") return void 0;
  const m = /^#?([0-9a-f]{6}|[0-9a-f]{3})$/i.exec(value.trim());
  if (!m) return void 0;
  const hex2 = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1];
  return parseInt(hex2, 16);
}
var num = (v) => typeof v === "number" && Number.isFinite(v) ? v : void 0;
function resolveStyle(kind, props, defaults, rule) {
  const b = BUILT_IN_STYLE[kind];
  const d = defaults ?? {};
  const p = props ?? {};
  let strokeOpacity = num(p["stroke-opacity"]) ?? d.strokeOpacity ?? b.strokeOpacity;
  let fillOpacity = num(p["fill-opacity"]) ?? d.fillOpacity ?? b.fillOpacity;
  const below = rule?.below ?? 0.5;
  const unconfirmed = p.confirmed === false || typeof p.confidence === "number" && p.confidence < below;
  let dash = d.dash;
  if (unconfirmed) {
    const k = rule?.alpha ?? 0.6;
    strokeOpacity *= k;
    fillOpacity *= k;
    dash = rule?.dash ?? [6, 4];
  }
  return {
    stroke: parseColor(p.stroke) ?? parseColor(d.stroke) ?? parseColor(b.stroke),
    strokeWidthPx: num(p["stroke-width"]) ?? d.strokeWidthPx ?? b.strokeWidthPx,
    strokeOpacity,
    fill: parseColor(p.fill) ?? parseColor(d.fill) ?? parseColor(b.fill),
    fillOpacity,
    dash,
    pointRadiusPx: d.pointRadiusPx ?? b.pointRadiusPx,
    unconfirmed
  };
}

// src/features/GeoFeaturesLayer.ts
var GEO_FEATURES_LAYER_DEFAULTS = {
  labelKey: "name",
  labelFontPx: 12,
  labelColor: 1120295,
  labelBackground: true,
  uncertaintyFillOpacity: 0.12,
  hitTolerancePx: 6,
  republishDebounceMs: 100
};
var DRAFT_ID = "__draft__";
var kindOf = (p) => p.kind === "polygons" ? "polygon" : p.kind === "lines" ? "line" : "point";
var GeoFeaturesLayer = class extends WorldLayer {
  kind = "geo-features-layer";
  entries = /* @__PURE__ */ new Map();
  specs = null;
  projector = null;
  subs = [];
  timer = null;
  /** The camera scale the last publish was made at. */
  paintedScale = 0;
  labelTier = 0;
  hovered = null;
  warned = /* @__PURE__ */ new Set();
  /** The transient shape being drawn or measured — drawn, never stored, never recorded. */
  draft = null;
  /** Unregisters this layer as a source of the canvas's operation log. */
  offLog = null;
  constructor(opts) {
    super({ ...opts, cullable: opts.cullable ?? false });
    for (const f of opts.options.features ?? []) this.ingest(f);
  }
  createState() {
    return {};
  }
  // ─── Features ───────────────────────────────────────────────────────────
  /** Replace every feature. Bad ones are dropped with one warning per id. */
  setFeatures(features) {
    for (const id of [...this.entries.keys()]) this.retire(id);
    this.entries.clear();
    for (const f of features) this.ingest(f);
    this.options.features = [...features];
    this.events.emit("feature:change", { kind: "reset", id: null });
    this.schedule(true);
  }
  /** Add a feature. `false` (with a warning) when the id exists or the geometry is unusable. */
  addFeature(feature) {
    if (this.entries.has(String(feature.id))) {
      this.warnOnce(`dup:${feature.id}`, `addFeature \u2014 id "${feature.id}" already present.`);
      return false;
    }
    const ok = this.ingest(feature);
    if (!ok) return false;
    this.record([{ kind: "add", feature, index: this.entries.size - 1 }]);
    this.events.emit("feature:change", { kind: "add", id: String(feature.id) });
    this.schedule(false);
    return true;
  }
  /** Replace a feature's geometry and/or properties. `false` when the id is unknown or the result is unusable. */
  updateFeature(id, patch) {
    const key = String(id);
    const prev = this.entries.get(key);
    if (!prev) return false;
    const next = {
      ...prev.feature,
      ...patch,
      properties: patch.properties === void 0 ? prev.feature.properties : { ...prev.feature.properties, ...patch.properties }
    };
    const index = [...this.entries.keys()].indexOf(key);
    this.retire(key);
    this.entries.delete(key);
    if (!this.ingest(next)) {
      this.ingest(prev.feature);
      this.moveTo(key, index);
      this.schedule(false);
      return false;
    }
    this.moveTo(key, index);
    this.record([{ kind: "update", id: key, before: prev.feature, after: next }]);
    this.events.emit("feature:change", { kind: "update", id: key });
    this.schedule(false);
    return true;
  }
  /** Remove a feature. `true` if it existed. */
  removeFeature(id) {
    const key = String(id);
    const entry = this.entries.get(key);
    if (!entry) return false;
    const index = [...this.entries.keys()].indexOf(key);
    this.retire(key);
    this.entries.delete(key);
    this.record([{ kind: "remove", feature: entry.feature, index }]);
    this.events.emit("feature:change", { kind: "remove", id: key });
    return true;
  }
  /** One feature by id. */
  getFeature(id) {
    return this.entries.get(String(id))?.feature;
  }
  /** Every feature, in the order they were added. */
  features() {
    return [...this.entries.values()].map((e) => e.feature);
  }
  /** The features as a GeoJSON `FeatureCollection` — what was put in, `properties` and all. */
  toGeoJSON() {
    return { type: "FeatureCollection", features: this.features() };
  }
  /** The features as a GeoJSON string, ready to save or send. `pretty` indents by two spaces. */
  toGeoJSONString(opts = {}) {
    return JSON.stringify(this.toGeoJSON(), null, opts.pretty ? 2 : void 0);
  }
  /**
   * Show a **draft**: one transient shape — what is being drawn, or a measurement
   * readout (its `name` is the text). It is drawn dashed and faded, is never in
   * `features()` or `toGeoJSON()`, never picked by `featureAt`, and never
   * recorded. `null` clears it. Unusable geometry clears it too, with no warning:
   * a draft is often one vertex short.
   */
  setDraft(feature) {
    if (this.draft) this.retireEntry(this.draft);
    this.draft = null;
    if (feature && validateGeometry(feature.geometry) === null) {
      const prepared = prepare(feature.geometry);
      this.draft = { feature: { ...feature, id: DRAFT_ID }, prepared, labelAt: this.labelPoint(prepared), specIds: [] };
      if (this.specs) this.paint(DRAFT_ID, this.draft, this.ctx?.camera.scale ?? 1);
    }
  }
  /**
   * Apply a config patch — the seam `canvas.update({ layers: { [id]: … } })` and
   * the settings editor drive. `features`, when present, replaces them all;
   * `mapLayerId` is wiring, read once on mount. Everything else repaints.
   */
  setOptions(patch) {
    const { features, ...rest } = patch;
    Object.assign(this.options, rest, { mapLayerId: this.options.mapLayerId });
    if (features) this.setFeatures(features);
    else this.schedule(true);
  }
  // ─── Lifecycle ──────────────────────────────────────────────────────────
  onMount(ctx) {
    this.specs = ctx.store.specsFor(this.id);
    this.projector = new SpecProjector(this.specs, this.surface.primitives);
    const adapter = { sourceId: this.id, applyOps: (ops, direction) => this.applyOps(ops, direction) };
    this.offLog = ctx.log?.registerSource(adapter) ?? null;
    this.surface.primitives.setLabelSizePolicy("shape", { zoomGrowth: 0 });
    this.subs.push(
      ctx.events.on("input:camera:zoom", () => {
        if (this.entries.size > 0) this.schedule(false);
      })
    );
    const mapId = this.options.mapLayerId;
    if (mapId) {
      const map = ctx.layers.get(mapId);
      if (!map) {
        throw new Error(
          `GeoFeaturesLayer "${this.id}": map layer "${mapId}" not found. Add the MapLayer before this layer, or omit mapLayerId on a plain canvas.`
        );
      }
      this.subs.push(
        map.events.on("map:click", ({ world, lngLat }) => this.click(world, lngLat)),
        map.events.on("map:hover", ({ world, lngLat }) => this.hover(world, lngLat))
      );
    } else {
      this.subs.push(
        this.surface.primitives.events.on("shape:click", ({ worldX, worldY }) => {
          const world = { x: worldX, y: worldY };
          this.click(world, unprojectWorld(world));
        })
      );
    }
    this.paintedScale = 0;
    this.schedule(true);
  }
  onUnmount() {
    for (const off of this.subs) off();
    this.subs.length = 0;
    if (this.timer !== null) clearTimeout(this.timer);
    this.timer = null;
    this.offLog?.();
    this.offLog = null;
    this.projector?.destroy();
    this.projector = null;
    this.specs?.clear();
    this.specs = null;
    for (const e of this.entries.values()) e.specIds = [];
    if (this.draft) this.draft.specIds = [];
    this.hovered = null;
  }
  /** Called by the canvas every frame: keeps labels sharp as the zoom crosses a tier. */
  tickAnimations(dt) {
    this.surface.primitives.tickAnimations?.(dt);
    const scale = this.ctx?.camera.scale ?? 1;
    const tier = Math.min(8, 2 ** Math.max(0, Math.ceil(Math.log2(scale))));
    if (tier === this.labelTier) return;
    this.labelTier = tier;
    const dpr = typeof window === "undefined" ? 1 : window.devicePixelRatio || 1;
    this.surface.primitives.setLabelsResolution(dpr * tier);
  }
  hitTest(worldX, worldY) {
    return this.featureAt(worldX, worldY) ? {} : null;
  }
  /** The id of the feature at a world point, or `null`. Points beat lines beat areas; later beats earlier. */
  featureAt(worldX, worldY) {
    const scale = this.ctx?.camera.scale ?? 1;
    const tol = (this.options.hitTolerancePx ?? GEO_FEATURES_LAYER_DEFAULTS.hitTolerancePx) / scale;
    let best = null;
    let order = 0;
    for (const [id, e] of this.entries) {
      order++;
      const p = e.prepared;
      let rank = -1;
      if (p.kind === "point") {
        const km2 = e.feature.properties?.radiusKm;
        const r = typeof km2 === "number" ? radiusKmToWorld(km2, p.lat) : 0;
        if (Math.hypot(worldX - p.at.x, worldY - p.at.y) <= Math.max(r, tol)) rank = 0;
      } else if (p.kind === "lines") {
        if (p.lines.some((l) => distanceToLine(worldX, worldY, l) <= tol)) rank = 1;
      } else if (p.polygons.some((rings) => pointInPolygon(worldX, worldY, rings))) {
        rank = 2;
      }
      if (rank < 0) continue;
      if (!best || rank < best.rank || rank === best.rank && order > best.order) best = { id, rank, order };
    }
    return best?.id ?? null;
  }
  /** Number of specs currently published — for tests and diagnostics. */
  get publishedCount() {
    let n = 0;
    for (const e of this.entries.values()) n += e.specIds.length;
    return n;
  }
  // ─── Internals ──────────────────────────────────────────────────────────
  warnOnce(key, message) {
    if (this.warned.has(key)) return;
    this.warned.add(key);
    console.warn(`GeoFeaturesLayer "${this.id}": ${message}`);
  }
  /** Validate, project and store one feature. `false` when it is unusable. */
  ingest(feature) {
    const id = String(feature.id);
    if (feature.id === void 0 || feature.id === null || id === "") {
      this.warnOnce(`noid:${this.warned.size}`, "a feature has no id and was dropped.");
      return false;
    }
    if (this.entries.has(id)) {
      this.warnOnce(`dup:${id}`, `id "${id}" appears twice; the later one was dropped.`);
      return false;
    }
    const why = validateGeometry(feature.geometry);
    if (why) {
      this.warnOnce(`geom:${id}`, `feature "${id}" dropped \u2014 ${why}.`);
      return false;
    }
    for (const problem of provenanceProblems(feature.properties)) this.warnOnce(`prov:${id}:${problem}`, `feature "${id}" \u2014 ${problem}.`);
    const prepared = prepare(feature.geometry);
    this.entries.set(id, { feature, prepared, labelAt: this.labelPoint(prepared), specIds: [] });
    if (this.specs) this.stale.add(id);
    return true;
  }
  /** Ids to republish on the next pass (when not repainting everything). */
  stale = /* @__PURE__ */ new Set();
  repaintAll = false;
  schedule(all) {
    if (all) this.repaintAll = true;
    if (!this.specs || this.timer !== null) return;
    this.timer = setTimeout(() => {
      this.timer = null;
      this.publish();
    }, this.options.republishDebounceMs ?? GEO_FEATURES_LAYER_DEFAULTS.republishDebounceMs);
  }
  /** The visual-centre label point of a feature (pole of inaccessibility / line midpoint), or `null`. */
  labelPoint(p) {
    if (p.kind === "point") return p.at;
    if (p.kind === "lines") {
      const line = p.lines.reduce((a, b2) => length(b2) > length(a) ? b2 : a, p.lines[0] ?? []);
      return midpoint(line);
    }
    let largest = null;
    let area = -1;
    for (const rings of p.polygons) {
      const a = Math.abs(signedArea(rings[0]));
      if (a > area) {
        area = a;
        largest = rings;
      }
    }
    if (!largest) return null;
    const b = boundsOf(largest[0]);
    const precision = Math.max(b.w, b.h) / 200 || 1e-9;
    const [x, y] = polylabel(
      largest.map((ring) => openRing(ring).map((q) => [q.x, q.y])).map((r) => [...r, r[0]]),
      precision
    );
    return { x, y };
  }
  /** Journal ops that have just been applied, unless there is no log or a replay is running. */
  record(ops) {
    const log = this.ctx?.log;
    if (!log || log.replaying) return;
    log.recordData(this.id, ops, "geo-features");
  }
  /** Move an existing entry to draw-order position `index` (the `Map` keeps insertion order). */
  moveTo(key, index) {
    const entry = this.entries.get(key);
    if (!entry || index < 0) return;
    const rest = [...this.entries].filter(([k]) => k !== key);
    rest.splice(Math.min(index, rest.length), 0, [key, entry]);
    this.entries.clear();
    for (const [k, v] of rest) this.entries.set(k, v);
  }
  /**
   * Replay recorded ops — forward in order, or their inverses in reverse. Nothing
   * written here is recorded again (the log is replaying), and each change is
   * announced so an app listening to `feature:change` follows undo and redo.
   */
  applyOps(ops, direction) {
    const list = direction === "forward" ? ops : [...ops].reverse();
    for (const op of list) {
      const forward = direction === "forward";
      if (op.kind === "add" || op.kind === "remove") {
        const insert = op.kind === "add" === forward;
        const key = String(op.feature.id);
        if (insert) {
          if (this.ingest(op.feature)) {
            this.moveTo(key, op.index);
            this.events.emit("feature:change", { kind: "add", id: key });
          }
        } else if (this.entries.has(key)) {
          this.retire(key);
          this.entries.delete(key);
          this.events.emit("feature:change", { kind: "remove", id: key });
        }
      } else {
        const index = [...this.entries.keys()].indexOf(op.id);
        const target = forward ? op.after : op.before;
        if (index >= 0) {
          this.retire(op.id);
          this.entries.delete(op.id);
        }
        if (this.ingest(target)) {
          this.moveTo(op.id, index);
          this.events.emit("feature:change", { kind: "update", id: op.id });
        }
      }
    }
    this.schedule(false);
  }
  /** Take every spec an entry published off the map (also used for the draft). */
  retireEntry(e) {
    for (const specId of e.specIds) {
      this.specs?.delete(specId);
      this.projector?.unproject(specId);
    }
    e.specIds = [];
  }
  /** Take every spec a feature published off the map. */
  retire(id) {
    const e = this.entries.get(id);
    if (!e) return;
    for (const specId of e.specIds) {
      this.specs?.delete(specId);
      this.projector?.unproject(specId);
    }
    e.specIds = [];
  }
  publish() {
    if (!this.specs) return;
    const scale = this.ctx?.camera.scale ?? 1;
    const all = this.repaintAll || scale !== this.paintedScale;
    const ids = all ? [...this.entries.keys()] : [...this.stale];
    if (all && this.draft) this.retireEntry(this.draft);
    this.repaintAll = false;
    this.stale.clear();
    this.paintedScale = scale;
    const t0 = performance.now();
    for (const id of ids) {
      this.retire(id);
      const e = this.entries.get(id);
      if (e) this.paint(id, e, scale);
    }
    if (all && this.draft) this.paint(DRAFT_ID, this.draft, scale);
    this.events.emit("publish", { features: ids.length, specs: this.publishedCount, durationMs: performance.now() - t0 });
  }
  /** Build and publish every spec for one feature at `scale`. */
  paint(id, e, scale) {
    const o = this.options;
    const u = 1 / scale;
    const kind = kindOf(e.prepared);
    const props = id === DRAFT_ID ? { ...e.feature.properties, confirmed: false } : e.feature.properties;
    const style = resolveStyle(kind, props, o.defaults?.[kind], o.unconfirmed);
    const label = this.labelFor(e, scale);
    let labelled = false;
    const put = (suffix, spec, centre) => {
      const specId = `${this.id}:${id}:${suffix}`;
      this.specs.set(specId, spec);
      this.projector?.project(specId);
      e.specIds.push(specId);
      if (centre && label && e.labelAt && !labelled) {
        labelled = true;
        this.surface.primitives.setDecoration(specId, "label", {
          kind: "label",
          // The label's `offset` is screen pixels, so the world gap is multiplied by the scale.
          style: { ...label, offset: { x: (e.labelAt.x - centre.x) * scale, y: (e.labelAt.y - centre.y) * scale } }
        });
      }
      return specId;
    };
    const stroke = (s) => ({
      color: s.stroke,
      alpha: s.strokeOpacity,
      width: s.strokeWidthPx * u,
      join: "round",
      cap: "round",
      ...s.dash ? { dashArray: [s.dash[0] * u, s.dash[1] * u] } : {}
    });
    const p = e.prepared;
    if (p.kind === "polygons") {
      p.polygons.forEach((rings, j) => {
        if (style.fillOpacity > 0) {
          const ring = keyholeRing(rings[0], rings.slice(1));
          if (ring.length >= 3) {
            const c = centred(ring);
            put(
              `fill${j}`,
              {
                kind: "path",
                x: c.cx,
                y: c.cy,
                closed: true,
                points: c.points,
                fill: [{ kind: "solid", color: style.fill, alpha: style.fillOpacity }]
              },
              { x: c.cx, y: c.cy }
            );
          }
        }
        rings.forEach((ring, k) => {
          const c = centred(openRing(ring));
          put(
            `ring${j}.${k}`,
            { kind: "path", x: c.cx, y: c.cy, closed: true, points: c.points, stroke: stroke(style) },
            { x: c.cx, y: c.cy }
          );
        });
      });
    } else if (p.kind === "lines") {
      p.lines.forEach((line, j) => {
        const c = centred(line);
        put(`line${j}`, { kind: "path", x: c.cx, y: c.cy, points: c.points, stroke: stroke(style) }, { x: c.cx, y: c.cy });
      });
    } else {
      const props2 = e.feature.properties ?? {};
      const radius = typeof props2.radiusKm === "number" ? radiusKmToWorld(props2.radiusKm, p.lat) : style.pointRadiusPx * u;
      const unc = typeof props2.uncertaintyKm === "number" ? radiusKmToWorld(props2.uncertaintyKm, p.lat) : 0;
      if (unc > 0) {
        put("uncertainty", {
          kind: "circle",
          x: p.at.x,
          y: p.at.y,
          radius: unc,
          fill: [{ kind: "solid", color: style.fill, alpha: o.uncertaintyFillOpacity ?? GEO_FEATURES_LAYER_DEFAULTS.uncertaintyFillOpacity }],
          stroke: { color: style.fill, alpha: 0.6, width: 1.5 * u, dashArray: [5 * u, 4 * u] }
        });
      }
      put(
        "point",
        {
          kind: "circle",
          x: p.at.x,
          y: p.at.y,
          radius,
          fill: [{ kind: "solid", color: style.fill, alpha: style.fillOpacity }],
          stroke: stroke(style)
        },
        p.at
      );
    }
  }
  /** The label style for a feature at `scale`, or `null` when it has no text or is out of its zoom band. */
  labelFor(e, scale) {
    const o = this.options;
    const text = e.feature.properties?.[o.labelKey ?? GEO_FEATURES_LAYER_DEFAULTS.labelKey];
    if (text === void 0 || text === null || String(text) === "") return null;
    if (o.labelMinZoom !== void 0 && scale < o.labelMinZoom) return null;
    if (o.labelMaxZoom !== void 0 && scale > o.labelMaxZoom) return null;
    const color = typeof o.labelColor === "number" ? o.labelColor : parseHex(o.labelColor) ?? GEO_FEATURES_LAYER_DEFAULTS.labelColor;
    return {
      content: {
        kind: "text",
        text: String(text),
        fontFamily: "system-ui, -apple-system, sans-serif",
        fontSize: o.labelFontPx ?? GEO_FEATURES_LAYER_DEFAULTS.labelFontPx,
        fontWeight: "600",
        fill: color
      },
      ...o.labelBackground ?? GEO_FEATURES_LAYER_DEFAULTS.labelBackground ? { background: { fill: 16777215, fillAlpha: 0.85, radius: 3, padding: [2, 5] } } : {},
      placement: "center"
    };
  }
  click(world, lngLat) {
    const id = this.featureAt(world.x, world.y);
    if (!id) return;
    this.events.emit("feature:click", { id, feature: this.entries.get(id).feature, lngLat, world });
  }
  hover(world, lngLat) {
    const id = this.featureAt(world.x, world.y);
    if (id === this.hovered) return;
    this.hovered = id;
    this.events.emit("feature:hover", { id, feature: id ? this.entries.get(id).feature : null, lngLat, world });
  }
};
function length(line) {
  let n = 0;
  for (let i = 0; i + 1 < line.length; i++) n += Math.hypot(line[i + 1].x - line[i].x, line[i + 1].y - line[i].y);
  return n;
}
function midpoint(line) {
  if (line.length === 0) return null;
  let left = length(line) / 2;
  for (let i = 0; i + 1 < line.length; i++) {
    const a = line[i];
    const b = line[i + 1];
    const seg = Math.hypot(b.x - a.x, b.y - a.y);
    if (left <= seg && seg > 0) return { x: a.x + (b.x - a.x) * left / seg, y: a.y + (b.y - a.y) * left / seg };
    left -= seg;
  }
  return line[line.length - 1];
}
function parseHex(v) {
  if (typeof v !== "string") return void 0;
  const m = /^#?([0-9a-f]{6})$/i.exec(v.trim());
  return m ? parseInt(m[1], 16) : void 0;
}

// src/geo/geodesy.ts
var EARTH_RADIUS_KM = 6371.0088;
var RAD2 = Math.PI / 180;
var DEG2 = 180 / Math.PI;
function haversineKm(a, b) {
  const dLat = (b[1] - a[1]) * RAD2;
  const dLng = (b[0] - a[0]) * RAD2;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * RAD2) * Math.cos(b[1] * RAD2) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}
function initialBearing(a, b) {
  const \u03C61 = a[1] * RAD2;
  const \u03C62 = b[1] * RAD2;
  const \u0394\u03BB = (b[0] - a[0]) * RAD2;
  const y = Math.sin(\u0394\u03BB) * Math.cos(\u03C62);
  const x = Math.cos(\u03C61) * Math.sin(\u03C62) - Math.sin(\u03C61) * Math.cos(\u03C62) * Math.cos(\u0394\u03BB);
  return (Math.atan2(y, x) * DEG2 % 360 + 360) % 360;
}
function destinationPoint(from, bearingDeg, km2) {
  const \u03B4 = km2 / EARTH_RADIUS_KM;
  const \u03B8 = bearingDeg * RAD2;
  const \u03C61 = from[1] * RAD2;
  const \u03BB1 = from[0] * RAD2;
  const \u03C62 = Math.asin(Math.sin(\u03C61) * Math.cos(\u03B4) + Math.cos(\u03C61) * Math.sin(\u03B4) * Math.cos(\u03B8));
  const \u03BB2 = \u03BB1 + Math.atan2(Math.sin(\u03B8) * Math.sin(\u03B4) * Math.cos(\u03C61), Math.cos(\u03B4) - Math.sin(\u03C61) * Math.sin(\u03C62));
  return [(\u03BB2 * DEG2 + 540) % 360 - 180, \u03C62 * DEG2];
}
function polylineLengthKm(line) {
  let km2 = 0;
  for (let i = 0; i + 1 < line.length; i++) km2 += haversineKm(line[i], line[i + 1]);
  return km2;
}
function sphericalRingAreaKm2(ring) {
  const n = ring.length;
  if (n < 3) return 0;
  const last = ring[n - 1];
  const first = ring[0];
  const count = last[0] === first[0] && last[1] === first[1] ? n - 1 : n;
  let sum = 0;
  for (let i = 0; i < count; i++) {
    const p = ring[i];
    const q = ring[(i + 1) % count];
    sum += (q[0] - p[0]) * RAD2 * (2 + Math.sin(p[1] * RAD2) + Math.sin(q[1] * RAD2));
  }
  return Math.abs(sum * EARTH_RADIUS_KM * EARTH_RADIUS_KM / 2);
}
function sphericalPolygonAreaKm2(rings) {
  if (rings.length === 0) return 0;
  let area = sphericalRingAreaKm2(rings[0]);
  for (let i = 1; i < rings.length; i++) area -= sphericalRingAreaKm2(rings[i]);
  return Math.max(0, area);
}
function distanceToSegmentKm(p, a, b) {
  const dAB = haversineKm(a, b);
  if (dAB === 0) return haversineKm(p, a);
  const \u03B413 = haversineKm(a, p) / EARTH_RADIUS_KM;
  const \u03B813 = initialBearing(a, p) * RAD2;
  const \u03B812 = initialBearing(a, b) * RAD2;
  const xt = Math.asin(Math.sin(\u03B413) * Math.sin(\u03B813 - \u03B812));
  const at = Math.acos(Math.max(-1, Math.min(1, Math.cos(\u03B413) / Math.cos(xt))));
  const alongSign = Math.cos(\u03B813 - \u03B812) < 0 ? -1 : 1;
  const along = at * EARTH_RADIUS_KM * alongSign;
  if (along < 0) return haversineKm(p, a);
  if (along > dAB) return haversineKm(p, b);
  return Math.abs(xt) * EARTH_RADIUS_KM;
}
function distanceToPolylineKm(p, line) {
  if (line.length === 0) return Infinity;
  if (line.length === 1) return haversineKm(p, line[0]);
  let best = Infinity;
  for (let i = 0; i + 1 < line.length; i++) best = Math.min(best, distanceToSegmentKm(p, line[i], line[i + 1]));
  return best;
}

// src/geo/query.ts
var toPts = (ring) => ring.map((p) => ({ x: p[0], y: p[1] }));
function bounds(g) {
  let w = Infinity;
  let s = Infinity;
  let e = -Infinity;
  let n = -Infinity;
  const add = (p) => {
    if (p[0] < w) w = p[0];
    if (p[0] > e) e = p[0];
    if (p[1] < s) s = p[1];
    if (p[1] > n) n = p[1];
  };
  switch (g.type) {
    case "Point":
      add(g.coordinates);
      break;
    case "LineString":
      g.coordinates.forEach(add);
      break;
    case "MultiLineString":
      g.coordinates.forEach((l) => l.forEach(add));
      break;
    case "Polygon":
      g.coordinates.forEach((r) => r.forEach(add));
      break;
    case "MultiPolygon":
      g.coordinates.forEach((poly) => poly.forEach((r) => r.forEach(add)));
      break;
  }
  return [w, s, e, n];
}
function createMatcher(g, km2 = 0, radiusKm = 0) {
  const [w, s, e, n] = bounds(g);
  const reach = km2 + (g.type === "Point" ? radiusKm : 0);
  const dLat = reach / 111.195;
  const maxLat = Math.min(89.9, Math.max(Math.abs(s), Math.abs(n)) + dLat);
  const dLng = reach / (111.195 * Math.max(0.01, Math.cos(maxLat * Math.PI / 180)));
  const inBox = (p) => p[0] >= w - dLng && p[0] <= e + dLng && p[1] >= s - dLat && p[1] <= n + dLat;
  switch (g.type) {
    case "Point": {
      const c = g.coordinates;
      return (p) => inBox(p) && haversineKm(p, c) <= reach;
    }
    case "LineString": {
      const line = g.coordinates;
      return (p) => km2 > 0 && inBox(p) && distanceToPolylineKm(p, line) <= km2;
    }
    case "MultiLineString": {
      const lines = g.coordinates;
      return (p) => km2 > 0 && inBox(p) && lines.some((l) => distanceToPolylineKm(p, l) <= km2);
    }
    case "Polygon":
    case "MultiPolygon": {
      const polys = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
      const pts = polys.map((rings) => rings.map(toPts));
      return (p) => {
        if (!inBox(p)) return false;
        const at = { x: p[0], y: p[1] };
        if (pts.some((rings) => pointInPolygon(at.x, at.y, rings))) return true;
        if (km2 <= 0) return false;
        return polys.some((rings) => rings.some((ring) => distanceToPolylineKm(p, ring) <= km2));
      };
    }
  }
}

// src/tools/AreaQueryBehaviour.ts
var AreaQueryBehaviour = class extends Behaviour {
  kind = "area-query";
  layer = null;
  features = null;
  off = null;
  constructor(opts) {
    super({ ...opts, shortcuts: opts.shortcuts ?? [] });
  }
  /**
   * The ids of the nodes that match, without selecting them. Empty for an unknown
   * feature id. A line or point query needs `km > 0` (a line has no inside).
   */
  query(q) {
    const layer = this.layer;
    if (!layer) return [];
    const matcher = this.matcherFor(q);
    if (!matcher) return [];
    const ids = [];
    for (const node of layer.store.nodes()) {
      const at = node.position;
      if (!at) continue;
      if (matcher(unprojectWorld(at))) ids.push(node.id);
    }
    return ids;
  }
  /**
   * Select the nodes that match, **replacing** the selection, and return their ids.
   * Does nothing (returns `[]`) while the behaviour is disabled.
   */
  select(q) {
    if (!this._enabled || !this.layer) return [];
    const ids = this.query(q);
    const selector = this.clickSelectId ? this.ctx?.behaviours.get(this.clickSelectId) : void 0;
    if (selector && typeof selector.selectMultiple === "function") {
      selector.selectMultiple(ids.map((id) => ({ id, type: "shape" })));
    } else {
      for (const id of ids) this.layer.store.setNodeState(id, "selected", true);
    }
    return ids;
  }
  // ─── Lifecycle ──────────────────────────────────────────────────────────
  onRegister(ctx) {
    const layer = ctx.layers.get(this._options.targetLayerId);
    const features = ctx.layers.get(this._options.featuresLayerId);
    if (!layer) throw new Error(`AreaQueryBehaviour "${this.id}": layer "${this._options.targetLayerId}" not found. Add the GraphLayer first.`);
    if (!features) throw new Error(`AreaQueryBehaviour "${this.id}": features layer "${this._options.featuresLayerId}" not found. Add the GeoFeaturesLayer first.`);
    this.layer = layer;
    this.features = features;
    this.off = features.events.on("feature:change", ({ kind, id }) => {
      if (!this._options.autoQuery || !this._enabled || id === null) return;
      if (kind === "add" || kind === "update") this.select({ featureId: id, km: this._options.withinKm ?? 0 });
    });
  }
  onDestroy() {
    this.off?.();
    this.off = null;
    this.layer = null;
    this.features = null;
  }
  // ─── Internals ──────────────────────────────────────────────────────────
  get clickSelectId() {
    return this._options.clickSelectId;
  }
  matcherFor(q) {
    if ("featureId" in q) {
      const feature = this.features?.getFeature(q.featureId);
      if (!feature) return null;
      const radius = feature.properties?.radiusKm;
      return createMatcher(feature.geometry, q.km ?? 0, typeof radius === "number" ? radius : 0);
    }
    const geometry = "point" in q ? { type: "Point", coordinates: q.point } : { type: "LineString", coordinates: q.line };
    return createMatcher(geometry, q.km);
  }
};

// src/tools/PointerCollector.ts
var PointerCollector = class {
  constructor(kind) {
    this.kind = kind;
  }
  vertices = [];
  cursorAt = null;
  /** The vertices placed so far. */
  get points() {
    return this.vertices;
  }
  /** Where the pointer is now, or `null` before it has moved. */
  get cursor() {
    return this.cursorAt;
  }
  /** Whether anything has been placed. */
  get active() {
    return this.vertices.length > 0;
  }
  /**
   * Place a vertex. A click within `minSeparationKm` of the last vertex is ignored
   * — the two clicks of a double-click land on the same spot, and must not make a
   * zero-length edge. For a circle the second click finishes it and is returned.
   */
  click(p, minSeparationKm = 0) {
    const last = this.vertices[this.vertices.length - 1];
    if (last && haversineKm(last, p) <= minSeparationKm) return null;
    this.vertices.push(p);
    if (this.kind === "circle" && this.vertices.length === 2) return this.finish();
    return null;
  }
  /** The pointer moved. */
  move(p) {
    this.cursorAt = p;
  }
  /** Finish the shape if it has enough vertices; `null` (and no change) if not. */
  finish() {
    const pts = this.vertices;
    if (this.kind === "polygon" && pts.length >= 3) return this.done({ kind: "polygon", points: [...pts] });
    if (this.kind === "line" && pts.length >= 2) return this.done({ kind: "line", points: [...pts] });
    if (this.kind === "circle" && pts.length >= 2) {
      return this.done({ kind: "circle", points: [pts[0]], radiusKm: haversineKm(pts[0], pts[1]) });
    }
    if (this.kind === "circle" && pts.length === 1 && this.cursorAt) {
      const radiusKm = haversineKm(pts[0], this.cursorAt);
      if (radiusKm > 0) return this.done({ kind: "circle", points: [pts[0]], radiusKm });
    }
    return null;
  }
  /** Drop the last vertex. */
  undoLast() {
    this.vertices.pop();
  }
  /** Abandon the shape. */
  cancel() {
    this.vertices = [];
    this.cursorAt = null;
  }
  /**
   * The shape as it would be if it finished now, pointer included — for the
   * dashed preview. `null` until there is something to show.
   */
  preview() {
    const pts = this.cursorAt ? [...this.vertices, this.cursorAt] : [...this.vertices];
    if (this.vertices.length === 0) return null;
    if (this.kind === "circle") {
      const radiusKm = this.cursorAt ? haversineKm(this.vertices[0], this.cursorAt) : 0;
      return { geometry: "point", points: [this.vertices[0]], ...radiusKm > 0 ? { radiusKm } : {} };
    }
    if (this.kind === "line" || pts.length < 3) return pts.length >= 2 ? { geometry: "line", points: pts } : { geometry: "point", points: pts };
    return { geometry: "polygon", points: pts };
  }
  done(shape) {
    this.cancel();
    return shape;
  }
};

// src/tools/GeoToolBehaviour.ts
var SAME_SPOT_PX = 4;
var GeoToolBehaviour = class extends Behaviour {
  map = null;
  features = null;
  collector = null;
  release = null;
  subs = [];
  keyHandler = null;
  listeners = /* @__PURE__ */ new Set();
  /** Whether the tool is live: enabled, with a known tool set. */
  get live() {
    const tool = this.currentTool();
    return this._enabled && tool != null && this.shapeOf(tool) !== null;
  }
  /** Whether a shape is partly drawn. */
  get drawing() {
    return this.collector?.active === true;
  }
  /** Subscribe to changes of the tool or of the shape in progress — for a toolbar. Returns the unsubscribe. */
  subscribe(cb) {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }
  // ─── Lifecycle ──────────────────────────────────────────────────────────
  onRegister(ctx) {
    const map = ctx.layers.get(this._options.mapLayerId);
    const features = ctx.layers.get(this._options.featuresLayerId);
    if (!map) throw new Error(`${this.constructor.name} "${this.id}": map layer "${this._options.mapLayerId}" not found. Add the MapLayer first.`);
    if (!features) {
      throw new Error(`${this.constructor.name} "${this.id}": features layer "${this._options.featuresLayerId}" not found. Add the GeoFeaturesLayer first.`);
    }
    this.map = map;
    this.features = features;
    this.subs.push(
      map.events.on("map:click", ({ lngLat }) => this.click(lngLat)),
      map.events.on("map:pointer", ({ phase, lngLat }) => {
        if (phase === "move") this.move(lngLat);
        else if (phase === "dblclick") this.doubleClick();
      })
    );
    this.sync();
  }
  onEnable() {
    this.sync();
  }
  onDisable() {
    this.sync();
  }
  onOptionsChanged() {
    this.sync();
  }
  onDestroy() {
    this.stop();
    for (const off of this.subs) off();
    this.subs.length = 0;
    this.listeners.clear();
    this.map = null;
    this.features = null;
  }
  // ─── Core ───────────────────────────────────────────────────────────────
  /** Bring the map hold, the key listener and the collector in line with "is a tool live?". */
  sync() {
    const tool = this.currentTool();
    const kind = this.live && tool != null ? this.shapeOf(tool) : null;
    if (!kind) {
      this.stop();
      this.notify();
      return;
    }
    if (!this.release) this.release = this.map?.suspendGestures() ?? null;
    this.installKeys();
    if (this.collector?.kind !== kind) {
      this.collector = new PointerCollector(kind);
      this.afterReset();
      this.showDraft();
    }
    this.notify();
  }
  /** Called when the collector is replaced (a different tool). */
  afterReset() {
  }
  /** Give everything back: map gestures, key listener, draft. Safe to call at any time, repeatedly. */
  stop() {
    this.release?.();
    this.release = null;
    this.removeKeys();
    this.collector = null;
    this.features?.setDraft(null);
  }
  click(lngLat) {
    if (!this.live || !this.collector) return;
    this.beforeInput();
    const shape = this.collector.click(lngLat, this.samespotKm(lngLat));
    this.showDraft();
    this.notify();
    if (shape) this.onShape(shape);
  }
  move(lngLat) {
    if (!this.live || !this.collector) return;
    this.collector.move(lngLat);
    if (this.collector.active) {
      this.showDraft();
      this.notify();
    }
  }
  doubleClick() {
    if (!this.live || !this.collector) return;
    const shape = this.collector.finish();
    this.showDraft();
    this.notify();
    if (shape) this.onShape(shape);
  }
  onKey(e) {
    if (!this.live || !this.collector) return;
    const t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
    if (e.key === "Enter") {
      e.preventDefault();
      const shape = this.collector.finish();
      this.showDraft();
      this.notify();
      if (shape) this.onShape(shape);
    } else if (e.key === "Backspace") {
      e.preventDefault();
      this.collector.undoLast();
      this.showDraft();
      this.notify();
    } else if (e.key === "Escape") {
      e.preventDefault();
      if (this.collector.active || this.hasFrozen()) {
        this.collector.cancel();
        this.clearFrozen();
        this.showDraft();
        this.notify();
      } else {
        this.setOptions({ tool: null });
      }
    }
  }
  /** Hook: a subclass keeping a finished result on screen clears it on the next input. */
  beforeInput() {
  }
  hasFrozen() {
    return false;
  }
  clearFrozen() {
  }
  /** Hook: a finished result a subclass wants kept as the draft. */
  frozenDraft() {
    return null;
  }
  /** Push the shape as it stands to the features layer as the draft. */
  showDraft() {
    const features = this.features;
    if (!features) return;
    const frozen = this.frozenDraft();
    if (frozen) {
      features.setDraft(frozen);
      return;
    }
    const preview = this.collector?.preview();
    if (!preview) {
      features.setDraft(null);
      return;
    }
    const name = this.draftName?.(preview);
    const properties = { ...name ? { name } : {}, ...preview.radiusKm ? { radiusKm: preview.radiusKm } : {} };
    const coordinates = preview.points;
    const geometry = preview.geometry === "point" ? { type: "Point", coordinates: coordinates[0] } : preview.geometry === "line" ? { type: "LineString", coordinates } : { type: "Polygon", coordinates: [[...coordinates, coordinates[0]]] };
    features.setDraft({ type: "Feature", id: "draft", properties, geometry });
  }
  /** Kilometres that `SAME_SPOT_PX` screen pixels span at this latitude and zoom. */
  samespotKm(at) {
    const scale = this.ctx?.camera.scale ?? 1;
    return SAME_SPOT_PX / scale / (worldUnitsPerMetre(at[1]) * 1e3);
  }
  /** Tell subscribers the tool or the shape in progress changed. */
  notify() {
    for (const cb of [...this.listeners]) cb();
  }
  installKeys() {
    if (this.keyHandler || typeof window === "undefined") return;
    this.keyHandler = (e) => this.onKey(e);
    window.addEventListener("keydown", this.keyHandler);
  }
  removeKeys() {
    if (this.keyHandler && typeof window !== "undefined") window.removeEventListener("keydown", this.keyHandler);
    this.keyHandler = null;
  }
};

// src/tools/DrawGeoFeatureBehaviour.ts
var SHAPES = { polygon: "polygon", line: "line", circle: "circle" };
var DrawGeoFeatureBehaviour = class extends GeoToolBehaviour {
  kind = "draw-geo-feature";
  counter = 0;
  constructor(opts) {
    super({ ...opts, shortcuts: opts.shortcuts ?? [] });
  }
  currentTool() {
    return this._options.tool;
  }
  shapeOf(tool) {
    return SHAPES[tool] ?? null;
  }
  onShape(shape) {
    const features = this.features;
    if (!features) return;
    const o = this._options;
    const id = `${o.idPrefix ?? "feature-"}${Date.now().toString(36)}${(this.counter++).toString(36)}`;
    const properties = {
      ...o.properties,
      ...o.author ? { author: o.author } : {},
      reportedAt: (/* @__PURE__ */ new Date()).toISOString(),
      tool: shape.kind
    };
    let geometry;
    if (shape.kind === "circle") {
      properties.radiusKm = Math.round(shape.radiusKm * 1e3) / 1e3;
      geometry = { type: "Point", coordinates: shape.points[0] };
    } else if (shape.kind === "line") {
      geometry = { type: "LineString", coordinates: shape.points };
    } else {
      geometry = { type: "Polygon", coordinates: [[...shape.points, shape.points[0]]] };
    }
    features.setDraft(null);
    features.addFeature({ type: "Feature", id, properties, geometry });
    this.notify();
  }
};

// src/tools/MeasureBehaviour.ts
var SHAPES2 = { distance: "line", area: "polygon" };
var km = (v) => v < 10 ? v.toFixed(2) : v < 100 ? v.toFixed(1) : Math.round(v).toLocaleString("en-US");
function distanceReadout(points) {
  if (points.length < 2) return "0 km";
  const last = points[points.length - 1];
  const prev = points[points.length - 2];
  const bearing = Math.round(initialBearing(prev, last)) % 360;
  return `${km(polylineLengthKm(points))} km \xB7 ${String(bearing).padStart(3, "0")}\xB0`;
}
function areaReadout(ring) {
  return `${km(sphericalRingAreaKm2(ring))} km\xB2`;
}
var MeasureBehaviour = class extends GeoToolBehaviour {
  kind = "measure";
  frozen = null;
  constructor(opts) {
    super({ ...opts, shortcuts: opts.shortcuts ?? [] });
  }
  /** The text of the measurement on screen, or `undefined` for none — for a toolbar or a test. */
  get reading() {
    if (this.frozen) {
      const name = this.frozen.properties?.name;
      return typeof name === "string" ? name : void 0;
    }
    const preview = this.collector?.preview();
    return preview ? this.draftName(preview) : void 0;
  }
  currentTool() {
    return this._options.tool;
  }
  shapeOf(tool) {
    return SHAPES2[tool] ?? null;
  }
  draftName(preview) {
    if (this._options.tool === "area") return preview.geometry === "polygon" ? areaReadout(preview.points) : void 0;
    return preview.points.length >= 2 ? distanceReadout(preview.points) : void 0;
  }
  onShape(shape) {
    const ring = shape.points;
    const area = shape.kind === "polygon";
    this.frozen = {
      type: "Feature",
      id: "draft",
      properties: { name: area ? areaReadout(ring) : distanceReadout(ring) },
      geometry: area ? { type: "Polygon", coordinates: [[...ring, ring[0]]] } : { type: "LineString", coordinates: ring }
    };
    this.showDraft();
    this.notify();
  }
  afterReset() {
    this.frozen = null;
  }
  beforeInput() {
    this.frozen = null;
  }
  hasFrozen() {
    return this.frozen !== null;
  }
  clearFrozen() {
    this.frozen = null;
  }
  frozenDraft() {
    return this.frozen;
  }
  stop() {
    this.frozen = null;
    super.stop();
  }
};

// src/features/export.ts
function downloadGeoJSON(collection, name = "features") {
  const file = /\.(geo)?json$/i.test(name) ? name : `${name}.geojson`;
  const blob = new Blob([JSON.stringify(collection, null, 2)], { type: "application/geo+json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = file;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
  return file;
}

export { AreaQueryBehaviour, BLANK_STYLE, BLANK_STYLE_DARK, DrawGeoFeatureBehaviour, GEO_FEATURES_LAYER_DEFAULTS, GeoFeaturesLayer, GeoPositionBehaviour, MapLayer, MeasureBehaviour, OPENFREEMAP_STYLES, PointerCollector, WORLD_SIZE, areaReadout, computeTint, destinationPoint, distanceReadout, distanceToPolylineKm, distanceToSegmentKm, downloadGeoJSON, greatCircleSamples, haversineKm, initialBearing, lngLatFix, lngLatFixes, parseReliability, polylineLengthKm, projectLngLat, provenanceProblems, sphericalPolygonAreaKm2, sphericalRingAreaKm2, unprojectWorld, worldUnitsPerMetre };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map