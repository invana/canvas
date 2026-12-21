#!/usr/bin/env node
/**
 * check-type-icons — the canvas's type icon set is the pinned one, and the pin is the spec's.
 *
 * 1. `packages/canvas-ui/src/apps/modeller/typeIcons.data.ts` (generated) holds exactly the
 *    names of `type-icon-names.mjs`, in order, and the fallback.
 * 2. When a product-docs checkout sits beside this repo (or `INVANA_PRODUCT_DOCS` names one),
 *    each one whose `model/spec.md` has the **Set** row lists the same names in the same order.
 *    None found: said, not failed (CI has no product-docs checkout).
 *
 *   node scripts/check-type-icons.mjs
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TYPE_ICON_FALLBACK, TYPE_ICON_NAMES } from './type-icon-names.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

const data = readFileSync(join(root, 'packages/canvas-ui/src/apps/modeller/typeIcons.data.ts'), 'utf8');
const set = data.slice(data.indexOf('TYPE_ICONS'), data.indexOf('TYPE_ICON_FALLBACK'));
const generated = [...set.matchAll(/name: '([a-z0-9-]+)'/g)].map((m) => m[1]);
const fallback = data.slice(data.indexOf('TYPE_ICON_FALLBACK')).match(/name: '([a-z0-9-]+)'/)?.[1];
if (!same(generated, TYPE_ICON_NAMES)) failures.push('typeIcons.data.ts is not the pinned set: run node scripts/generate-type-icons.mjs');
if (fallback !== TYPE_ICON_FALLBACK) failures.push(`typeIcons.data.ts falls back to ${fallback}, not ${TYPE_ICON_FALLBACK}`);
if (TYPE_ICON_NAMES.includes(TYPE_ICON_FALLBACK)) failures.push(`${TYPE_ICON_FALLBACK} is the fallback and cannot be in the set`);

const named = process.env.INVANA_PRODUCT_DOCS;
const parent = dirname(root);
const roots = named ? [named] : readdirSync(parent).filter((d) => d.startsWith('invana-product-docs')).map((d) => join(parent, d));
let read = 0;
for (const docs of roots) {
  const spec = join(docs, 'specs/products/model/spec.md');
  if (!existsSync(spec)) continue;
  const row = readFileSync(spec, 'utf8').match(/^\| Set \| (.*?) — /m);
  if (!row) continue; // a branch from before the type icons
  read += 1;
  const names = [...row[1].matchAll(/`([a-z0-9-]+)`/g)].map((m) => m[1]);
  if (!same(names, TYPE_ICON_NAMES)) failures.push(`${spec} lists a different set than scripts/type-icon-names.mjs`);
}

if (failures.length) {
  for (const f of failures) console.error(`✗ ${f}`);
  process.exit(1);
}
console.log(`✓ type icons intact — ${TYPE_ICON_NAMES.length} names + ${TYPE_ICON_FALLBACK}${read ? `, as ${read} product-docs spec${read > 1 ? 's list' : ' lists'} them` : '; no product-docs checkout beside the repo to compare'}`);
