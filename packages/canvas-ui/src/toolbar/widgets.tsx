import type { ComponentType } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, LocateFixed } from 'lucide-react';
import type { Canvas, CommandArgSpec } from '@invana/canvas';
import { useCommandStates, useZoom } from '@invana/canvas-react';

import { ToolbarControls, type ToolbarIcon } from '../components';
import { DevInfoToggleButton, type DevInfoToggleButtonProps } from '../toolbars/DevInfoToggleButton';
import { ExportImageToolbar, type ExportImageToolbarProps } from '../toolbars/ExportImageToolbar';
import { ExportStateToolbar, type ExportStateToolbarProps } from '../toolbars/ExportStateToolbar';
import { MiniMapToggleButton, type MiniMapToggleButtonProps } from '../toolbars/MiniMapToggleButton';
import { CHROME_TOOLBAR_WIDGETS } from './chromeWidgets';
import { DEFAULT_TOOLBAR_ICONS } from './icons';

/** Props every toolbar widget receives. */
export interface ToolbarWidgetProps {
  /** The canvas the panel sits on. */
  canvas: Canvas;
  /** The spec's `options` bag (JSON). */
  options?: Record<string, unknown>;
}

/**
 * A toolbar **widget**: live UI that a `{ type: 'widget', widget: name }`
 * item names. Register app widgets via `<GraphCanvasApp widgets={…}>` (the app registry).
 *
 * A widget may describe its `options` bag with a static {@link ToolbarWidgetOptionsSpec}
 * — the same `CommandArgSpec` vocabulary a command's `args` use — so the Studio's
 * toolbar editor shows a field per described key instead of raw JSON.
 * Keys it doesn't describe (and every key of an undescribed widget) stay JSON.
 */
export type ToolbarWidget = ComponentType<ToolbarWidgetProps> & {
  /** Describes the widget's `options`, one entry per key. */
  optionsSpec?: ToolbarWidgetOptionsSpec;
};

/** A widget's option descriptor: `CommandArgSpec` per `options` key. */
export type ToolbarWidgetOptionsSpec = Readonly<Record<string, CommandArgSpec>>;

/**
 * Each widget's {@link ToolbarWidget.optionsSpec}, by name — what the toolbar
 * editor needs to turn widget options into fields. Undescribed widgets are left out.
 */
export function controlWidgetOptionsSpecs(
  widgets: Readonly<Record<string, ToolbarWidget>>,
): Readonly<Record<string, ToolbarWidgetOptionsSpec>> {
  const out: Record<string, ToolbarWidgetOptionsSpec> = {};
  for (const [name, widget] of Object.entries(widgets)) if (widget.optionsSpec) out[name] = widget.optionsSpec;
  return out;
}

/** Live zoom level, e.g. `125%`. */
function ZoomReadoutWidget({ canvas }: ToolbarWidgetProps) {
  const { zoom } = useZoom(canvas);
  return <span className="px-2 text-sm tabular-nums text-muted-foreground">{Math.round(zoom * 100)}%</span>;
}

/** Default `pan-pad` step, in screen px. */
const PAN_STEP = 80;

/** One pan-pad cell: its grid slot, glyph, label and `camera.pan` offset (the content moves by it). */
const PAN_CELLS: ReadonlyArray<{ key: string; slot: string; icon: ToolbarIcon; label: string; dx: number; dy: number }> = [
  { key: 'up', slot: 'col-start-2 row-start-1', icon: ArrowUp, label: 'Pan up', dx: 0, dy: 1 },
  { key: 'left', slot: 'col-start-1 row-start-2', icon: ArrowLeft, label: 'Pan left', dx: 1, dy: 0 },
  { key: 'right', slot: 'col-start-3 row-start-2', icon: ArrowRight, label: 'Pan right', dx: -1, dy: 0 },
  { key: 'down', slot: 'col-start-2 row-start-3', icon: ArrowDown, label: 'Pan down', dx: 0, dy: -1 },
];

/**
 * A 3×3 **pan pad**: arrows run `camera.pan` (one `options.step`, default 80 px,
 * per click) and the centre runs `camera.reset`.
 */
function PanPadWidget({ canvas, options }: ToolbarWidgetProps) {
  const step = typeof options?.step === 'number' ? options.step : PAN_STEP;
  const { states, run } = useCommandStates([{ command: 'camera.pan' }, { command: 'camera.reset' }], canvas);
  const panEnabled = states[0]?.enabled ?? false;
  return (
    <div className="grid grid-cols-3 grid-rows-3 place-items-center">
      {PAN_CELLS.map((c) => (
        <div key={c.key} className={c.slot}>
          <ToolbarControls
            items={[{
              type: 'button',
              key: c.key,
              icon: c.icon,
              label: c.label,
              disabled: !panEnabled,
              onClick: () => void run('camera.pan', { dx: c.dx * step, dy: c.dy * step }),
            }]}
          />
        </div>
      ))}
      <div className="col-start-2 row-start-2">
        <ToolbarControls
          items={[{
            type: 'button',
            key: 'reset',
            icon: LocateFixed,
            label: 'Reset view',
            disabled: !states[1]?.enabled,
            onClick: () => void run('camera.reset'),
          }]}
        />
      </div>
    </div>
  );
}
PanPadWidget.optionsSpec = {
  step: { kind: 'number', label: 'Step (px)', description: 'How far one arrow click pans.', default: PAN_STEP },
} satisfies ToolbarWidgetOptionsSpec;

// UI-rich controls (a hover-card form, a control that mounts its own layer) are
// widgets: the spec names them, their `options` are the component's props.

/**
 * Export-as-image trigger + hover card. `options` → `ExportImageToolbarProps`,
 * with the trigger icon named by `options.icon` from the icon registry.
 */
function ExportImageWidget({ canvas, options }: ToolbarWidgetProps) {
  const { icon, ...rest } = (options ?? {}) as ExportImageToolbarProps & { icon?: string };
  const triggerIcon = icon ? DEFAULT_TOOLBAR_ICONS[icon] : undefined;
  return <ExportImageToolbar {...rest} {...(triggerIcon ? { triggerIcon } : {})} canvas={canvas} />;
}
// The JSON-able `ExportImageToolbarProps`; `defaultValue` (a settings object) stays JSON.
ExportImageWidget.optionsSpec = {
  formats: { kind: 'strings', label: 'Formats', description: 'Offered formats, in order: png, jpg, webp, svg.', default: ['png', 'jpg', 'webp', 'svg'] },
  filename: { kind: 'string', label: 'Filename', default: 'canvas' },
  label: { kind: 'string', label: 'Label', default: 'Export' },
  icon: { kind: 'string', label: 'Icon', description: 'An icon-registry name, e.g. `image`.', default: 'download' },
  triggerText: { kind: 'string', label: 'Trigger text' },
  align: {
    kind: 'enum',
    label: 'Card alignment',
    default: 'end',
    options: [
      { value: 'start', label: 'Start' },
      { value: 'center', label: 'Center' },
      { value: 'end', label: 'End' },
    ],
  },
  openDelay: { kind: 'number', label: 'Open delay (ms)', default: 120 },
  closeDelay: { kind: 'number', label: 'Close delay (ms)', default: 200 },
} satisfies ToolbarWidgetOptionsSpec;

/** Save / load state JSON trigger + hover card. `options` → `ExportStateToolbarProps`. */
function ExportStateWidget({ canvas, options }: ToolbarWidgetProps) {
  return <ExportStateToolbar {...(options as ExportStateToolbarProps | undefined)} canvas={canvas} />;
}

/** Minimap on/off (mounts the `MiniMapLayer`). `options` → `MiniMapToggleButtonProps`. */
function MiniMapToggleWidget({ canvas, options }: ToolbarWidgetProps) {
  return <MiniMapToggleButton {...(options as MiniMapToggleButtonProps | undefined)} canvas={canvas} />;
}

/** Dev-info overlay on/off. `options` → `DevInfoToggleButtonProps`. */
function DevInfoToggleWidget({ canvas, options }: ToolbarWidgetProps) {
  return <DevInfoToggleButton {...(options as DevInfoToggleButtonProps | undefined)} canvas={canvas} />;
}

/** One tool's line on the {@link ToolHintWidget}: its name, the host's sentence, an optional icon name. */
export interface ToolHint {
  /** Bold, first, in the tone colour — the tool's name: `Connect`, `Node type`. */
  title: string;
  /** Muted, after it — how to use the tool: `Drag from one type onto another`. */
  text: string;
  /** An icon-registry name drawn before the title, e.g. `hexagon`. */
  icon?: string;
}

/** The `tool-hint` widget's `options` (JSON). */
export interface ToolHintOptions {
  /** The line per `tool.active` value. A tool left out (Select, Hand) draws no strip. */
  hints?: Record<string, ToolHint>;
  /** Said last on a tool's line. Default `Esc to stop`; `''` says nothing. */
  stop?: string;
  /**
   * A command whose `value` is the refusal to say now, or `null` — the host's
   * veto of the last gesture (`already stitched`). While it has one the strip
   * says it in the error tone in place of the hint, with or without a tool in
   * hand; the host clears it after a few seconds.
   */
  refusalCommand?: string;
}

/** The default last words of a tool's line. */
const TOOL_HINT_STOP = 'Esc to stop';

/**
 * The **tool hint strip**: while a tool is in hand (`tool.active`), its name
 * and how to use it — `Connect · Drag from one type onto another · Esc to stop`
 * — in the primary tone; while the host has a refusal (`options.refusalCommand`),
 * that refusal in the error tone instead. Nothing for a tool `options.hints`
 * leaves out, so Select and Hand draw no strip.
 *
 * The strip is a polite live region, always mounted: a refusal is announced
 * when it appears, a tool's line when the tool is picked up. Place it in a
 * toolbar with `surface: false` — the strip is its own surface. One widget
 * serves every board with tools (the Modeller's node and connect tools; a geo
 * board's draw and measure tools).
 */
export function ToolHintWidget({ canvas, options }: ToolbarWidgetProps) {
  const { hints, stop = TOOL_HINT_STOP, refusalCommand } = (options ?? {}) as ToolHintOptions;
  const refs = refusalCommand ? [{ command: 'tool.active' }, { command: refusalCommand }] : [{ command: 'tool.active' }];
  const { states } = useCommandStates(refs, canvas);
  const tool = states[0]?.value ?? null;
  const refusal = refusalCommand ? (states[1]?.value ?? null) : null;
  const hint = tool !== null ? hints?.[tool] : undefined;
  const Icon = hint?.icon ? DEFAULT_TOOLBAR_ICONS[hint.icon] : undefined;
  return (
    <div role="status" aria-live="polite" aria-atomic="true">
      {refusal ? (
        // The tint over an opaque backing, so the board does not show through.
        <div className="pointer-events-auto rounded-md bg-background">
          <div className="flex items-center gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-1.5 text-sm">
            <span className="text-destructive">{refusal}</span>
          </div>
        </div>
      ) : hint ? (
        <div className="pointer-events-auto rounded-md bg-background">
          <div className="flex items-center gap-2 rounded-md border border-primary/40 bg-primary/10 px-3 py-1.5 text-sm">
            {Icon ? <Icon size={14} className="shrink-0 text-primary" /> : null}
            <span className="font-medium text-primary">{hint.title}</span>
            <span className="text-muted-foreground">{stop ? `${hint.text} · ${stop}` : hint.text}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
ToolHintWidget.optionsSpec = {
  hints: { kind: 'json', label: 'Hints', description: 'Tool → { title, text, icon? }: the line while that tool is in hand.' },
  stop: { kind: 'string', label: 'Stop', description: 'Said last on a tool\'s line.', default: TOOL_HINT_STOP },
  refusalCommand: { kind: 'string', label: 'Refusal command', description: 'A command whose value is the refusal to say now, in the error tone.' },
} satisfies ToolbarWidgetOptionsSpec;

/** The default **widget registry** for toolbars. */
export const DEFAULT_TOOLBAR_WIDGETS: Readonly<Record<string, ToolbarWidget>> = {
  'zoom-readout': ZoomReadoutWidget,
  'pan-pad': PanPadWidget,
  'export-image': ExportImageWidget,
  'export-state': ExportStateWidget,
  'minimap-toggle': MiniMapToggleWidget,
  'devinfo-toggle': DevInfoToggleWidget,
  'tool-hint': ToolHintWidget,
  ...CHROME_TOOLBAR_WIDGETS,
};
