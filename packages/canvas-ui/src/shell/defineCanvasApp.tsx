/**
 * `defineCanvasApp` — a standard app is the shell plus its defaults. It has no
 * logic of its own: `defineCanvasApp(defaults)` returns a component that draws
 * `<GraphCanvasApp>` with those defaults under the caller's props. `extends`
 * builds on another app's defaults, one level deep — composition, never a
 * subclass.
 *
 * ```tsx
 * const TriageApp = defineCanvasApp({
 *   id: 'triage',
 *   extends: ExplorerApp,
 *   app: { panels: [{ id: 'layers', hidden: true }] },
 * });
 * <TriageApp data={graph} layout="framed" overrides={{ regions: { … } }} />
 * ```
 */

import { mergeConfig, type CanvasConfigOverride } from '@invana/canvas';
import { useMemo } from 'react';

import { resolveToolbarItem } from '../toolbar/catalog';
import { GraphCanvasApp, type GraphCanvasAppProps } from './GraphCanvasApp';
import { mergeAppSpec, type AppLayout, type AppSpec } from './appSpec';

/** An app's defaults: its JSON, its config, and the code its JSON names. */
export interface CanvasAppDefaults {
  /** The app's name (`'explorer'`) — how a board's `kind: "canvas"` panel names it. */
  id: string;
  /** The app these defaults build on. That app must not extend another (one level). */
  extends?: CanvasApp;
  /** The app's JSON — layout, region toolbars, panels, menus. */
  app?: AppSpec;
  /** Canvas config under the caller's `config`; toolbar items merge by key. */
  config?: CanvasConfigOverride;
  /** Panel components the app's panels name. */
  panels?: GraphCanvasAppProps['panels'];
  /** Commands the app's items and menus run. */
  commands?: GraphCanvasAppProps['commands'];
  /** Icons the app's items name. */
  icons?: GraphCanvasAppProps['icons'];
  /** Widgets the app's items name. */
  widgets?: GraphCanvasAppProps['widgets'];
}

/** A defined app's props: the shell's, less `app` (the defaults are the app), plus a `layout` shortcut. */
export interface CanvasAppProps extends Omit<GraphCanvasAppProps, 'app'> {
  /** The layout, over the app's; the same as `overrides.layout`, which wins. */
  layout?: AppLayout;
}

/** A standard app: the component, with the defaults it was made from (flattened when it extends). */
export interface CanvasApp {
  (props: CanvasAppProps): ReturnType<typeof GraphCanvasApp>;
  /** The app's name. */
  readonly id: string;
  /** The defaults, its parent's merged in. */
  readonly defaults: Readonly<Omit<CanvasAppDefaults, 'extends'>>;
  /** The app it extends, if any. */
  readonly parent?: CanvasApp;
  displayName?: string;
}

/** Registries merge by name, the second over the first; `undefined` when both are. */
function byName<T extends object>(base: T | undefined, over: T | undefined): T | undefined {
  return base && over ? { ...base, ...over } : (over ?? base);
}

/** Configs merge where defaults meet overrides, toolbar items by key. */
function configOver(base: CanvasConfigOverride | undefined, over: CanvasConfigOverride | undefined): CanvasConfigOverride | undefined {
  return base && over ? mergeConfig(mergeConfig({}, base, resolveToolbarItem), over, resolveToolbarItem) : (over ?? base);
}

/** The child's defaults over its parent's. */
function flatten(defaults: CanvasAppDefaults): CanvasApp['defaults'] {
  const { extends: parent, ...own } = defaults;
  if (!parent) return own;
  if (parent.parent) {
    throw new Error(`defineCanvasApp('${defaults.id}'): '${parent.id}' already extends '${parent.parent.id}'; an app extends one level only`);
  }
  const base = parent.defaults;
  return {
    id: own.id,
    app: mergeAppSpec(base.app ?? {}, own.app),
    config: configOver(base.config, own.config),
    panels: byName(base.panels, own.panels),
    commands: byName(base.commands, own.commands),
    icons: byName(base.icons, own.icons),
    widgets: byName(base.widgets, own.widgets),
  };
}

/**
 * Make a standard app from its defaults. The returned component draws
 * `<GraphCanvasApp>`: the app's JSON as `app`, the caller's `overrides` merged
 * over it by key, `config` merged by key over the app's, and the caller's
 * panels, commands, icons and widgets by name over the app's.
 */
export function defineCanvasApp(defaults: CanvasAppDefaults): CanvasApp {
  const flat = flatten(defaults);
  const app = flat.app ?? {};

  function DefinedCanvasApp({ layout, overrides, config, panels, commands, icons, widgets, ...rest }: CanvasAppProps) {
    // The root asks for stable references: each merge re-runs only when its caller prop changes.
    const appOverrides = useMemo(() => (layout ? { layout, ...overrides } : overrides), [layout, overrides]);
    const appConfig = useMemo(() => configOver(flat.config, config), [config]);
    const appPanels = useMemo(() => byName(flat.panels, panels), [panels]);
    const appCommands = useMemo(() => byName(flat.commands, commands), [commands]);
    const appIcons = useMemo(() => byName(flat.icons, icons), [icons]);
    const appWidgets = useMemo(() => byName(flat.widgets, widgets), [widgets]);
    return (
      <GraphCanvasApp
        {...rest}
        app={app}
        overrides={appOverrides}
        config={appConfig}
        panels={appPanels}
        commands={appCommands}
        icons={appIcons}
        widgets={appWidgets}
      />
    );
  }

  return Object.assign(DefinedCanvasApp, {
    id: flat.id,
    defaults: flat,
    ...(defaults.extends ? { parent: defaults.extends } : {}),
    displayName: `CanvasApp(${flat.id})`,
  }) as CanvasApp;
}
