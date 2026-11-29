import type { ToolbarItemSpec } from '@invana/canvas';

/**
 * Join non-empty item groups with dividers — no leading, trailing or doubled
 * divider. For the `*Toolbar` components' optional sections.
 *
 * @internal
 */
export function joinGroups(groups: readonly (readonly ToolbarItemSpec[])[]): ToolbarItemSpec[] {
  const present = groups.filter((g) => g.length > 0);
  return present.flatMap((g, i) => (i === 0 ? [...g] : [{ type: 'divider', key: `d${i}` } as ToolbarItemSpec, ...g]));
}
