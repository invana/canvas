import { formToModes, modesToForm } from '../../_shared/modes';
import type { CreateNodeFields, CreateNodeOptions } from './types';

/**
 * Parse a comma-separated type list to trimmed, de-duplicated, non-empty
 * strings; `undefined` when the form never touched the field.
 */
function parseTypeList(text: string | undefined): string[] | undefined {
  if (text === undefined) return undefined;
  return [...new Set(text.split(',').map((s) => s.trim()).filter((s) => s.length > 0))];
}

/**
 * Map a `CreateNodeBehaviourOptions`-shaped patch to the flat
 * {@link CreateNodeFields}: `throughGroups`, `throughTypes` (as
 * comma-separated text) and the base `modes` gate.
 */
export function optionsToForm(o: CreateNodeOptions = {}): CreateNodeFields {
  return {
    throughGroups: o.throughGroups ?? false,
    throughTypes: (o.throughTypes ?? []).join(', '),
    modes: modesToForm(o.modes),
  };
}

/**
 * Inverse of {@link optionsToForm}: fold the flat fields back to a serialisable
 * {@link CreateNodeOptions} patch. An empty `modes` group clears the gate.
 */
export function formToOptions(f: CreateNodeFields): CreateNodeOptions {
  const out: CreateNodeOptions = {};
  if (f.throughGroups !== undefined) out.throughGroups = f.throughGroups;
  const throughTypes = parseTypeList(f.throughTypes);
  if (throughTypes !== undefined) out.throughTypes = throughTypes;
  const modes = formToModes(f.modes);
  if (modes !== undefined) out.modes = modes ?? undefined;
  return out;
}
