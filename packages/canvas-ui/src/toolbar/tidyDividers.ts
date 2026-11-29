import type { ToolbarItemSpec } from '@invana/canvas';

/**
 * Drop the dividers that would lead, trail or double up once items are left
 * out — a group that is hidden takes its separator with it.
 *
 * @internal
 */
export function tidyDividers(items: readonly ToolbarItemSpec[]): ToolbarItemSpec[] {
  const out: ToolbarItemSpec[] = [];
  for (const item of items) {
    if (item.type === 'divider' && (out.length === 0 || out[out.length - 1]!.type === 'divider')) continue;
    out.push(item);
  }
  while (out.length > 0 && out[out.length - 1]!.type === 'divider') out.pop();
  return out;
}
