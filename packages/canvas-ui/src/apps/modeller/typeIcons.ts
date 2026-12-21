/**
 * The Modeller's node type icons: the set a type's icon is picked from, as path data the
 * canvas ships, so every board, the lens and a host's picker draw the same picture for a
 * name with no network.
 *
 * | Export | What | Who reads it |
 * |---|---|---|
 * | `TYPE_ICONS` | the set, `{ name, path }`, in the product spec's order | a host's icon picker (e.g. `IconInput`'s `icons`) |
 * | `TYPE_ICON_FALLBACK` | `hexagon`: what a type with none draws | the picker's trigger while none is set |
 * | `TYPE_ICON_SET` | the set and the fallback as `GraphLayerOptions.iconSet`, keyed `lucide/<name>` | the Modeller's layers |
 *
 * A host passes a type's icon as `data.icon: 'lucide/<name>'` and leaves it out when none is
 * set. The pictures are generated once from Lucide (`scripts/generate-type-icons.mjs`).
 */
import { TYPE_ICON_FALLBACK, TYPE_ICONS, type TypeIcon } from './typeIcons.data';

export { TYPE_ICON_FALLBACK, TYPE_ICONS, type TypeIcon };

/** An icon's id as templates and `data.icon` carry it: `plane` → `lucide/plane`. */
export const typeIconId = (name: string): string => `lucide/${name}`;

const markup = (path: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;

/** The set and its fallback as a layer's `iconSet`: `lucide/<name>` → SVG markup. */
export const TYPE_ICON_SET: Readonly<Record<string, string>> = Object.fromEntries(
  [...TYPE_ICONS, TYPE_ICON_FALLBACK].map((icon) => [typeIconId(icon.name), markup(icon.path)]),
);
