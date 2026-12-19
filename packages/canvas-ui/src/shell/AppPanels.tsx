/**
 * The app's **open panel**: one at a time, in either layout, held by the
 * `app.panel` command (`run({ value: id })` toggles it, its `value` is the open
 * id) so a rail, a header item, a menu or ⌘K open it alike. Beside the rail when
 * the app has one; otherwise a tab in the right section.
 */

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import type { Canvas, CommandOption, PanelSpec, ToolbarRegion } from '@invana/canvas';
import { APP_MODE_COMMAND, inAppMode, useAppMode } from '@invana/canvas-react';
import { X } from 'lucide-react';
import { cn, TabbedPanel, type TabConfig } from '@invana/ui';

import { AppPanel } from '../registry/AppPanel';
import { useAppRegistry } from '../registry/AppRegistry';
import { APP_PANEL_COMMAND } from '../toolbar/commands';
import type { AppLeft } from './appSpec';

/**
 * Hold the open panel and register `app.panel` on `canvas` — only when the app
 * has panels, so a host that registers its own controller keeps it.
 */
export function useAppPanel(canvas: Canvas | null, panels: readonly PanelSpec[], defaultPanel?: string): [string | null, (id: string | null) => void] {
  const [open, setOpen] = useState<string | null>(defaultPanel ?? null);
  const latest = useRef({ open, panels });
  latest.current = { open, panels };

  const hasPanels = panels.length > 0;
  useEffect(() => {
    if (!canvas || !hasPanels) return;
    return canvas.commands.register(APP_PANEL_COMMAND, {
      label: 'Panel',
      category: 'View',
      value: () => latest.current.open,
      isActive: (_c, args) => (args as { value?: string } | undefined)?.value === latest.current.open,
      options: (): CommandOption[] => latest.current.panels.map((p) => ({ value: p.id, label: p.title, icon: p.icon })),
      run: (_c, args) => {
        const value = (args as { value?: string | null } | undefined)?.value ?? null;
        setOpen(value === latest.current.open ? null : value);
      },
    });
  }, [canvas, hasPanels]);
  useEffect(() => canvas?.commands.invalidate(), [canvas, open]);
  return [open, setOpen];
}

/**
 * A command's value, re-read on every registry or view change. Safe before the
 * engine is ready — the shell's layout sits outside `<Canvas>`, so the canvas
 * hooks (which need one) can't run there.
 */
function useCommandValue(canvas: Canvas | null, command: string | undefined): string | null {
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!canvas) return () => {};
      const offs = [canvas.commands.subscribe(onChange), canvas.store.view.subscribe(onChange)];
      return () => {
        for (const off of offs) off();
      };
    },
    [canvas],
  );
  const read = (): string | null => (canvas && command && canvas.commands.has(command) ? canvas.commands.value(command) : null);
  return useSyncExternalStore(subscribe, read, read);
}

/** The open panel, if it is offered now: in the app's mode, and its `when` command on. */
export function useShownPanel(canvas: Canvas | null, panels: readonly PanelSpec[], open: string | null): PanelSpec | null {
  const panel = panels.find((p) => p.id === open) ?? null;
  const mode = useCommandValue(canvas, APP_MODE_COMMAND);
  const when = useCommandValue(canvas, panel?.when);
  if (!panel || !inAppMode(panel.modes, mode)) return null;
  if (panel.when && !when) return null;
  return panel;
}

/** Where the open panel sits for each rail region: beside the rail, on the canvas side. */
const BESIDE_RAIL: Partial<Record<ToolbarRegion, string>> = {
  'top-right': 'top-2 right-12',
  right: 'top-2 right-12',
  'bottom-right': 'bottom-2 right-12',
  'top-left': 'top-2 left-12',
  left: 'top-2 left-12',
  'bottom-left': 'bottom-2 left-12',
};

/** Where a card sits on a board with no rail: the canvas's top right. */
const AT_EDGE = 'top-2 right-2';

/**
 * The open panel floating beside the rail — drawn over the canvas, in its main
 * cell. With `card`, the host's card is drawn there instead of the panel (it
 * brings its own chrome and width); `edge` puts it at the canvas's top right,
 * for a board with no rail.
 */
export function FloatingAppPanel({
  canvas,
  panel,
  rail,
  card,
  edge = false,
}: {
  canvas: Canvas;
  panel: PanelSpec;
  rail: ToolbarRegion;
  card?: ReactNode;
  edge?: boolean;
}): ReactNode {
  const at = edge ? AT_EDGE : (BESIDE_RAIL[rail] ?? BESIDE_RAIL['top-right']);
  if (card != null) {
    return <div className={cn('pointer-events-auto absolute z-[6] flex max-h-[calc(100%-1rem)]', at)}>{card}</div>;
  }
  return (
    <div className={cn('pointer-events-auto absolute z-[6] flex max-h-[calc(100%-1rem)]', at)} style={{ width: panel.width ?? 300 }}>
      <AppPanel spec={panel} canvas={canvas} onClose={() => void canvas.commands.run(APP_PANEL_COMMAND, { value: panel.id })} className="w-full" />
    </div>
  );
}

/**
 * The framed layout's panels: a tab per panel offered now, the open one
 * active; picking a tab opens it, closing the strip closes it.
 */
export function FramedAppPanels({ canvas, panels, open }: { canvas: Canvas; panels: readonly PanelSpec[]; open: string }): ReactNode {
  const { panels: components } = useAppRegistry();
  const mode = useAppMode(canvas);
  const run = (value: string | null) => void canvas.commands.run(APP_PANEL_COMMAND, { value });
  const tabs: TabConfig[] = panels
    .filter((p) => inAppMode(p.modes, mode))
    .map((p) => {
      const Body = components[p.component];
      return {
        value: p.id,
        label: p.title,
        content: Body ? (
          <Body canvas={canvas} options={p.options ?? {}} close={() => run(p.id)} />
        ) : (
          <p className="text-muted-foreground p-3 text-sm">No panel is registered as “{p.component}”.</p>
        ),
      };
    });
  return (
    <TabbedPanel
      tabs={tabs}
      activeTab={open}
      onTabChange={(value) => {
        if (value !== open) run(value);
      }}
      headerActions={[{ name: 'Close panel', icon: X, onClick: () => run(open) }]}
      overflow
    />
  );
}

/** The body a left section names, or a line saying the registry lacks it. */
export function AppLeftBody({ canvas, left }: { canvas: Canvas; left: AppLeft }): ReactNode {
  const { panels } = useAppRegistry();
  const Body = panels[left.component];
  return Body ? (
    <Body canvas={canvas} options={left.options ?? {}} close={() => {}} />
  ) : (
    <p className="text-muted-foreground p-3 text-sm">No panel is registered as “{left.component}”.</p>
  );
}

/** The left section floating: a panel at the top left, under the tools. Its body is {@link AppLeftBody}. */
export function FloatingAppLeft({ canvas, left }: { canvas: Canvas; left: AppLeft }): ReactNode {
  return (
    <div
      className="pointer-events-auto absolute left-2 top-14 z-[5] flex max-h-[calc(100%-4.5rem)] flex-col overflow-hidden rounded-md border bg-card/95 backdrop-blur"
      style={{ width: left.width ?? 240 }}
    >
      {left.title ? <div className="border-b px-3 py-2 text-sm font-medium">{left.title}</div> : null}
      <div className="min-h-0 flex-1 overflow-y-auto">
        <AppLeftBody canvas={canvas} left={left} />
      </div>
    </div>
  );
}
