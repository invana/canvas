import { hexToNumber, numberToHex } from '../../../shared/color';
import type { LanesLayerFields, LanesLayerOptions } from './types';

/** Map a `LanesLayerOptions`-shaped patch to the flat form fields. */
export function optionsToForm(o: LanesLayerOptions = {}): LanesLayerFields {
  return {
    lanes: o.lanes?.map((l) => `${l.key}: ${l.title}`).join('\n'),
    laneBy: o.laneBy,
    padding: o.padding,
    headerHeight: o.headerHeight,
    emptyWidth: o.emptyWidth,
    color: typeof o.color === 'number' ? numberToHex(o.color) : undefined,
    fillAlpha: o.fillAlpha,
  };
}

/** Inverse of {@link optionsToForm}. Only fields the form set are included. */
export function formToOptions(f: LanesLayerFields): LanesLayerOptions {
  const out: LanesLayerOptions = {};
  if (f.lanes !== undefined) {
    out.lanes = f.lanes
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const at = line.indexOf(':');
        const key = (at < 0 ? line : line.slice(0, at)).trim();
        return { key, title: at < 0 ? key : line.slice(at + 1).trim() };
      });
  }
  if (f.laneBy) out.laneBy = f.laneBy;
  if (f.padding !== undefined) out.padding = f.padding;
  if (f.headerHeight !== undefined) out.headerHeight = f.headerHeight;
  if (f.emptyWidth !== undefined) out.emptyWidth = f.emptyWidth;
  if (f.color) out.color = hexToNumber(f.color);
  if (f.fillAlpha !== undefined) out.fillAlpha = f.fillAlpha;
  return out;
}
