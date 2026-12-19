/**
 * The app as JSON — the left section's merge, and the Modeller's menus.
 *
 * A host's `left` merges over an app's by key (options too) and `null` removes it; every row of
 * `MODELLER_MENUS` names an item the catalog has, so none is silently dropped.
 */
import { describe, expect, it } from 'vitest';

import { MODELLER_ADD_TYPE_COMMAND, MODELLER_MENUS } from '../src/apps/modeller/presets';
import { catalogItems } from '../src/toolbar/catalog';
import { mergeAppSpec, type AppSpec } from '../src/shell/appSpec';
import { templateRows } from '../src/view-panels/template-list';

const base: AppSpec = { layout: 'framed', left: { component: 'template-list', title: 'Templates', options: { type: 'a', limit: 5 } } };

describe('the left section', () => {
  it('an override changes the fields it names and merges options by key', () => {
    const merged = mergeAppSpec(base, { left: { component: 'template-list', options: { type: 'b' } } });
    expect(merged.left).toMatchObject({ title: 'Templates', options: { type: 'b', limit: 5 } });
  });

  it('null removes it, and an app that names none has none', () => {
    expect(mergeAppSpec(base, { left: null }).left).toBeUndefined();
    expect(mergeAppSpec({ layout: 'framed' }, { layout: 'floating' }).left).toBeUndefined();
  });

  it('the list reads nothing from a missing layer', () => {
    expect(templateRows(undefined)).toEqual([]);
  });
});

describe('MODELLER_MENUS', () => {
  it('every row resolves to an item the catalog or the entry itself defines', () => {
    for (const [menu, entries] of Object.entries(MODELLER_MENUS)) {
      expect(catalogItems(entries).length, `${menu} menu dropped a row`).toBe(entries.length);
    }
  });

  it('a key the catalog lacks is dropped, so the check above can fail', () => {
    expect(catalogItems(['no-such-item'])).toEqual([]);
  });

  it('writes nothing to the schema by default: no delete row, and the add row runs only the host command', () => {
    const items = Object.values(MODELLER_MENUS).flatMap((m) => catalogItems(m));
    expect(items.map((i) => i.key)).not.toContain('erase');
    // *Node type here* names the command `addType` registers; without `addType` it is unregistered, so the row is left out.
    const addHere = items.filter((i) => i.key === 'add-here');
    expect(addHere.every((i) => 'command' in i && i.command === MODELLER_ADD_TYPE_COMMAND)).toBe(true);
  });
});
