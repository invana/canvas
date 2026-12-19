import { useEffect, type ReactNode } from 'react';
import type { Canvas, ToolbarItemSpec, ToolbarSpec } from '@invana/canvas';
import { useCommandStates, useToolbarSlot, useResolvedCanvas, type CommandRef } from '@invana/canvas-react';
import { cn } from '@invana/ui';

import { ToolbarControls, type ToolbarIcon, type ToolbarControl, type TooltipSide } from '../components';
import { APP_PANEL_COMMAND } from './commands';
import { tidyDividers } from './tidyDividers';
import { useAppRegistry } from '../registry/AppRegistry';

export interface UseToolbarItemsOptions {
  /** Explicit canvas; defaults to the context canvas. */
  canvas?: Canvas | null;
  /** The toolbar's face for every button: icon only, icon and text, or text only. Default: as each item sets. */
  display?: ToolbarDisplay;
}

/** A toolbar's `display` (`ToolbarSpec.display`). */
type ToolbarDisplay = NonNullable<ToolbarSpec['display']>;

/** Stand-in glyph for an item whose icon name isn't registered — the button shows its text instead. */
const NoIcon: ToolbarIcon = () => null;

/** Suffix on the label of a control whose command isn't registered. */
const UNAVAILABLE = ' (unavailable)';

/**
 * Where the commands that aren't built into the engine usually come from — for
 * the dev warning. (`history.*` is built into every `Canvas`; a `GraphCanvas`
 * upgrades it to graph edits and adds `clipboard.*`.)
 */
const PROVIDER_HINTS: ReadonlyArray<[prefix: string, hint: string]> = [
  ['clipboard.', 'use a GraphCanvas, or mount <GraphClipboardProvider> on a plain Canvas'],
  ['theme.toggle', 'mount <CanvasThemeSync> inside a <ThemeProvider>'],
];

/** How long a command may stay unregistered before the dev warning — providers register in a later effect. */
const UNAVAILABLE_GRACE_MS = 1000;

/** Per canvas, the command names already warned about. */
const warnedUnavailable = new WeakMap<Canvas, Set<string>>();

/** Dev build? The literal lets the consumer's bundler drop the warning in production. */
function isDevBuild(): boolean {
  try {
    return (process as { env: { NODE_ENV?: string } }).env.NODE_ENV !== 'production';
  } catch {
    return false;
  }
}

declare const process: unknown;

/**
 * Dev builds: warn once per (canvas, command) about a spec naming a command
 * that is still unregistered {@link UNAVAILABLE_GRACE_MS} after it was drawn.
 */
function useWarnUnavailable(canvas: Canvas, missing: readonly string[]): void {
  const key = missing.join('\n');
  useEffect(() => {
    if (!key || !isDevBuild()) return;
    const timer = setTimeout(() => {
      const warned = warnedUnavailable.get(canvas) ?? new Set<string>();
      warnedUnavailable.set(canvas, warned);
      for (const name of key.split('\n')) {
        if (warned.has(name) || canvas.commands.has(name)) continue;
        warned.add(name);
        const hint = PROVIDER_HINTS.find(([prefix]) => name.startsWith(prefix))?.[1];
        console.warn(
          `[canvas-ui] control bound to command "${name}", which isn't registered on this canvas — it draws disabled.${hint ? ` To enable it, ${hint}.` : ''}`,
        );
      }
    }, UNAVAILABLE_GRACE_MS);
    return () => clearTimeout(timer);
  }, [canvas, key]);
}

/** Renders a runtime slot's node (see `Toolbar` children). */
function SlotContent({ name, canvas }: { name: string; canvas: Canvas }) {
  return <>{useToolbarSlot(name, canvas)}</>;
}

/** Whether a command's value counts as on: anything but `null`, `undefined`, `false`, `''` and `0`. */
function truthy(value: unknown): boolean {
  return value !== null && value !== undefined && value !== false && value !== '' && value !== 0;
}

/** The command a command-bound item reads and runs; a `panel` item reads `app.panel`. */
function boundRef(it: ToolbarItemSpec): CommandRef | null {
  if (it.type === 'command' || it.type === 'toggle' || it.type === 'choice') return { command: it.command, args: it.args };
  if (it.type === 'panel') return { command: APP_PANEL_COMMAND, args: { value: it.panel } };
  return null;
}

/** The face a toolbar's `display` asks for: icon only, icon and text, or text only. */
function face(
  display: ToolbarDisplay | undefined,
  icon: ToolbarIcon | undefined,
  label: string,
  text: string | undefined,
): { icon: ToolbarIcon; text?: string } {
  if (display === 'text') return { icon: NoIcon, text: text ?? label };
  if (display === 'icon-text') return { icon: icon ?? NoIcon, text: text ?? label };
  if (display === 'icon' && icon) return { icon };
  // No icon to draw: the button shows its text instead.
  const shown = text ?? (icon ? undefined : label);
  return { icon: icon ?? NoIcon, ...(shown !== undefined ? { text: shown } : {}) };
}

/**
 * Resolve toolbar-item **specs** into live {@link ToolbarControl}s — the one
 * spec → pixels mapping behind both `<Toolbars>` (floating, saved) and the
 * `*Toolbar`s (header content). Commands resolve against the canvas's
 * `commands` registry (enabled / active / value / options stay live), icons
 * and widgets against the app's registry (`useAppRegistry`), and slots against
 * `<Toolbar>` children.
 *
 * - `hidden` items are left out, and so is an item whose `when` command's value
 *   is falsy or whose `hiddenWhen` command's value is truthy; dividers left
 *   leading, trailing or doubled go with them.
 * - An item is disabled when `disabled` is set, its `disabledWhen` command's
 *   value is truthy, or its own command reports `isEnabled() === false`; its
 *   tooltip then reads `disabledReason`. A `shortcut` shows beside the tooltip.
 * - A `link` opens its `href`; a `panel` toggles that panel through `app.panel`
 *   and draws pressed while it is open, with its `badge` command's value.
 * - A `command` / `toggle` / `panel` whose command isn't registered draws
 *   disabled with " (unavailable)" on its label; dev builds also warn once,
 *   naming the provider that usually registers it. A `choice` over an
 *   unregistered command has no options, so it draws nothing (and warns too).
 *
 * Returns plain `ToolbarControl`s, so a caller can still apply icon overrides,
 * append its own items, or filter before handing them to `<ToolbarControls>`.
 * `items` may be rebuilt every render.
 */
export function useToolbarItems(
  items: readonly ToolbarItemSpec[],
  { canvas, display }: UseToolbarItemsOptions = {},
): ToolbarControl[] {
  const resolved = useResolvedCanvas(canvas);
  // Icon and widget names resolve against the app's registry (the built-in catalogs outside an app).
  const { icons: iconMap, widgets: widgetMap } = useAppRegistry();

  // The commands whose values gate items: shown `when`, hidden `hiddenWhen`, disabled `disabledWhen`.
  const gateNames = [...new Set(items.flatMap((it) => [it.when, it.hiddenWhen, it.disabledWhen].filter((n): n is string => !!n)))];
  const { states: gateStates } = useCommandStates(gateNames.map((command) => ({ command })), resolved);
  const on = (name: string | undefined): boolean => name !== undefined && truthy(gateStates[gateNames.indexOf(name)]?.value);

  const visible = tidyDividers(items.filter((it) => !it.hidden && (it.when === undefined || on(it.when)) && !on(it.hiddenWhen)));

  // One ref per command-bound item (command / toggle / choice / panel), in item order.
  const refs: CommandRef[] = visible.flatMap((it) => boundRef(it) ?? []);
  const { states, run } = useCommandStates(refs, resolved);
  // A toggle's or panel's badge reads its own command's value, one ref per badged item.
  const badgeRefs: CommandRef[] = visible.flatMap((it) => ((it.type === 'toggle' || it.type === 'panel') && it.badge ? [{ command: it.badge }] : []));
  const { states: badgeStates } = useCommandStates(badgeRefs, resolved);
  useWarnUnavailable(
    resolved,
    refs.flatMap((r, i) => (states[i]?.available === false ? [r.command] : [])),
  );

  let c = 0;
  let b = 0;
  return visible.flatMap((it: ToolbarItemSpec, i): ToolbarControl[] => {
    const key = it.key ?? `${it.type}-${i}`;
    const st = boundRef(it) ? states[c++] : undefined;
    const unavailable = st?.available === false;
    const suffix = unavailable ? UNAVAILABLE : '';
    const disabled = it.disabled === true || on(it.disabledWhen) || (st !== undefined && !st.enabled);
    const extras = {
      ...(disabled ? { disabled: true } : {}),
      ...(disabled && it.disabledReason ? { disabledReason: it.disabledReason } : {}),
      ...(typeof it.shortcut === 'string' ? { shortcut: it.shortcut } : {}),
    };
    switch (it.type) {
      case 'command': {
        const active = st?.active ?? false;
        const iconName = (active ? it.activeIcon : undefined) ?? it.icon;
        // An unregistered command still draws (disabled), but says why.
        const label = `${(active ? it.activeLabel : undefined) ?? it.label}${suffix}`;
        const text = (active ? it.activeText : undefined) ?? it.text;
        return [{
          type: 'button',
          key,
          ...face(display, iconName ? iconMap[iconName] : undefined, label, text),
          label,
          ...extras,
          onClick: () => void run(it.command, it.args),
        }];
      }
      case 'toggle':
      case 'panel': {
        const activeIcon = it.activeIcon ? iconMap[it.activeIcon] : undefined;
        const badge = it.badge ? badgeStates[b++]?.value : null;
        const label = `${it.label}${suffix}`;
        const ref = boundRef(it)!;
        return [{
          type: 'toggle',
          key,
          ...face(display, it.icon ? iconMap[it.icon] : undefined, label, 'text' in it ? it.text : undefined),
          ...(truthy(badge) ? { badge: String(badge) } : {}),
          ...(activeIcon ? { activeIcon } : {}),
          label,
          ...(it.activeLabel !== undefined ? { activeLabel: `${it.activeLabel}${suffix}` } : {}),
          active: st?.active ?? false,
          ...extras,
          onToggle: () => void run(ref.command, ref.args),
        }];
      }
      case 'link':
        return [{
          type: 'link',
          key,
          href: it.href,
          ...(it.target ? { target: it.target } : {}),
          ...face(display, it.icon ? iconMap[it.icon] : undefined, it.label, it.text),
          label: it.label,
          ...extras,
        }];
      case 'choice': {
        const options = it.options ?? st?.options ?? [];
        if (options.length === 0) return [];
        const optionIcons: Record<string, ToolbarIcon> = {};
        for (const o of options) {
          const Icon = o.icon ? iconMap[o.icon] : undefined;
          if (Icon) optionIcons[o.value] = Icon;
        }
        return [{
          type: 'select',
          key,
          label: it.label,
          value: (st?.value as string | undefined) ?? options[0]!.value,
          options: Object.fromEntries(options.map((o) => [o.value, o.label])),
          ...(options.some((o) => o.description)
            ? { descriptions: Object.fromEntries(options.flatMap((o) => (o.description ? [[o.value, o.description]] : []))) }
            : {}),
          ...(Object.keys(optionIcons).length > 0 ? { icons: optionIcons, triggerLabelOnly: true } : {}),
          ...(it.display ? { display: it.display } : {}),
          ...extras,
          onChange: (value: string) => void run(it.command, { ...(it.args as object | undefined), value }),
        }];
      }
      case 'divider':
        return [{ type: 'divider', key }];
      case 'text':
        return [{
          type: 'custom',
          key,
          render: () => (
            <span
              className={cn(
                'px-2 text-sm whitespace-nowrap',
                it.muted ? 'text-muted-foreground font-normal' : 'text-foreground font-semibold',
              )}
            >
              {it.text}
            </span>
          ),
        }];
      case 'widget': {
        const Widget = widgetMap[it.widget];
        return Widget
          ? [{ type: 'custom', key, render: () => <Widget canvas={resolved} {...(it.options ? { options: it.options } : {})} /> }]
          : [];
      }
      case 'slot':
        return [{ type: 'custom', key, render: () => <SlotContent name={it.slot} canvas={resolved} /> }];
      default:
        return [];
    }
  });
}

export interface ToolbarItemsProps extends UseToolbarItemsOptions {
  /** The control specs to draw — a `*_TOOLBAR_ITEMS` preset or your own. */
  items: readonly ToolbarItemSpec[];
  /** Flow. Default `'horizontal'`. */
  orientation?: 'horizontal' | 'vertical';
  /** Side tooltips open on. */
  tooltipSide?: TooltipSide;
  /** Plain `ToolbarControl`s appended after the specs (closures, custom renders). */
  extra?: readonly ToolbarControl[];
  /** Class on the `<ToolbarControls>` root. */
  className?: string;
}

/**
 * Draw toolbar-item specs as a toolbar row, **in place** — no floating panel,
 * nothing written to the canvas definition. Use it wherever a `ReactNode` goes
 * (a `GraphCanvasApp` header slot, a side rail, your own chrome):
 *
 * ```tsx
 * <GraphCanvasApp header={{ right: <ToolbarItems items={GRAPH_TOOLBAR_ITEMS} /> }} … />
 * ```
 *
 * To float the same items over the canvas *and* save them with it, use
 * `<Toolbar items={…}>` instead.
 */
export function ToolbarItems({ items, orientation = 'horizontal', tooltipSide, extra, className, ...opts }: ToolbarItemsProps): ReactNode {
  const resolved = useToolbarItems(items, opts);
  const all = extra && extra.length > 0 ? [...resolved, ...extra] : resolved;
  return (
    <ToolbarControls
      items={all}
      orientation={orientation}
      {...(tooltipSide ? { tooltipSide } : {})}
      {...(className ? { className } : {})}
    />
  );
}
