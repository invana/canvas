import type { CommandName, ToolbarItemSpec } from '@invana/canvas';
import type { GraphCanvasCommandMap } from '@invana/graph';

/**
 * A command name a control spec may name: every engine and graph command
 * (offered for completion), or any other string — an app's own commands, or a
 * name registered by a provider. Persisted specs keep plain `string`.
 */
export type ToolbarCommandName = CommandName<GraphCanvasCommandMap>;

/** `T` with its `command` field (when it has one) typed as {@link ToolbarCommandName}. */
type WithCommandName<T> = T extends { command: string } ? Omit<T, 'command'> & { command: ToolbarCommandName } : T;

/**
 * A {@link ToolbarItemSpec} as an author writes it: the same JSON, with the
 * `command` field completing the known command names.
 */
export type AuthoredToolbarItemSpec = WithCommandName<ToolbarItemSpec>;

/**
 * Identity helper for authoring control specs in code — `defineToolbarItems([…])`
 * gives the `command` fields name completion (engine + graph commands) without
 * narrowing what's accepted. Returns the items unchanged, typed as the
 * persisted `ToolbarItemSpec[]`.
 */
export function defineToolbarItems(items: readonly AuthoredToolbarItemSpec[]): readonly ToolbarItemSpec[] {
  return items as readonly ToolbarItemSpec[];
}
