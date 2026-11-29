import type { ToolbarAnchor, ToolbarRegion, ToolbarSpec } from '@invana/canvas';

/** A shell row that draws placed toolbars — the header or the footer. */
export type ToolbarRow = 'header' | 'footer';

/** The row a region sits in, or `null` for a region over the canvas. */
export function rowOf(region: ToolbarRegion | undefined): ToolbarRow | null {
  if (region?.startsWith('header-')) return 'header';
  if (region?.startsWith('footer-')) return 'footer';
  return null;
}

/** Where a toolbar over the canvas anchors: its region, `'top-left'` by default. */
export function anchorOf(spec: ToolbarSpec): ToolbarAnchor {
  return rowOf(spec.region) ? 'top-left' : ((spec.region as ToolbarAnchor | undefined) ?? 'top-left');
}
