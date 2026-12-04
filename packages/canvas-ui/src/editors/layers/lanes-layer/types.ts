/**
 * Types for the LanesLayer editor. Engine-agnostic: the editable shape is
 * mirrored here as a serialisable patch the consumer applies via `setOptions`.
 * Keep it in sync with `LanesLayerOptions` by hand; `graphLayerId` is wiring
 * (read once on mount) and is not editable.
 */

/** The subset of `LanesLayerOptions` this editor produces. */
export interface LanesLayerOptions {
  lanes?: readonly { key: string; title: string }[];
  laneBy?: string;
  padding?: number;
  headerHeight?: number;
  emptyWidth?: number;
  /** `0xRRGGBB`. */
  color?: number;
  fillAlpha?: number;
}

/** Flat form-field shape. The lanes are edited as `key: Title` lines; colour as `#rrggbb`. */
export interface LanesLayerFields {
  /** One lane per line, `key: Title`, left to right. */
  lanes?: string;
  laneBy?: string;
  padding?: number;
  headerHeight?: number;
  emptyWidth?: number;
  color?: string;
  fillAlpha?: number;
}

/** Form state wrapper — the generator reads `options.<field>`. */
export interface LanesLayerFormState {
  options: LanesLayerFields;
}
