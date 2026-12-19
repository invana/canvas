import { Fragment, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Button, Kbd, NavHorizontal, NavVertical, RichSelect, Separator, ToggleGroup, ToggleGroupItem, cn, type RichSelectOption } from '@invana/ui';

import { Tooltipped } from './Tooltipped';
import { ACTIVE_CLASS, ACTIVE_MENU_ITEM_CLASS, ACTIVE_SEGMENT_STYLE } from './styles';
import type { ToolbarIcon, TooltipSide } from './types';
import type { ToolbarButtonControl, ToolbarControl, ToolbarLinkControl, ToolbarSelectControl, ToolbarToggleControl } from './ToolbarControl';
import { iconButtonSize, useToolbarSize, type ToolbarSize } from './toolbarSize';

export interface ToolbarControlsProps {
  /** The declarative item list to compile into controls. */
  items: ToolbarControl[];
  /** Layout direction of the underlying design-kit Nav shell. Default `'horizontal'`. */
  orientation?: 'horizontal' | 'vertical';
  /**
   * Default tooltip side for button/toggle/select items that don't set their
   * own. Defaults to `'bottom'` (horizontal) / `'right'` (vertical), matching
   * the design-kit Nav tooltip conventions.
   */
  tooltipSide?: TooltipSide;
  /** Forwarded to the Nav shell container. */
  className?: string;
  /**
   * Render the items alone, without the Nav shell — for a control that sits
   * inside another toolbar row (a widget's one toggle), where a second,
   * full-width shell would stretch the row. Default `false`. The row draws the
   * border, so a dropdown here is the kit's inline (borderless) trigger.
   */
  bare?: boolean;
  /** Control size. Default: the region's (`ToolbarSizeContext`, `'md'`). */
  size?: ToolbarSize;
}

/**
 * A disabled control is muted, not clickable, and still focusable — native
 * `disabled` would drop it from the tab order and silence its tooltip, which
 * is where it says why.
 */
const MUTED_CLASS = 'aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:hover:bg-transparent';

/** Tooltip content: the reason while disabled, else the label; the shortcut beside it. */
function tip(label: string, disabled: boolean, reason?: string, shortcut?: string): ReactNode {
  const text = disabled && reason ? reason : label;
  if (!shortcut) return text;
  return (
    <span className="flex items-center gap-2">
      {text}
      <Kbd>{shortcut}</Kbd>
    </span>
  );
}

/** The accessible name: the label, then why it is disabled. */
function nameOf(label: string, disabled: boolean, reason?: string): string {
  return disabled && reason ? `${label} (${reason})` : label;
}

/** Render an icon-button / labelled-button (shared by `button` + `toggle`). */
function renderButton(
  key: string,
  opts: {
    icon: ToolbarIcon;
    iconClass?: string;
    label: string;
    text?: string;
    active?: boolean;
    /** A toggle: announces `aria-pressed`. */
    pressable?: boolean;
    disabled?: boolean;
    disabledReason?: string;
    shortcut?: string;
    badge?: string;
    onClick: () => void;
    tooltipSide: TooltipSide;
    size: ToolbarSize;
  },
): ReactNode {
  const { icon: Icon, iconClass, label, text, active = false, pressable = false, disabled = false, disabledReason, shortcut, badge, onClick, tooltipSide, size } = opts;
  const name = nameOf(label, disabled, disabledReason);
  return (
    <Tooltipped key={key} label={tip(label, disabled, disabledReason, shortcut)} side={tooltipSide}>
      <Button
        variant="ghost"
        size={text ? 'sm' : iconButtonSize(size)}
        aria-label={badge ? `${name} (${badge})` : name}
        aria-disabled={disabled || undefined}
        {...(pressable ? { 'aria-pressed': active } : {})}
        onClick={disabled ? undefined : onClick}
        className={cn(MUTED_CLASS, active && ACTIVE_CLASS, badge && 'relative overflow-visible')}
      >
        <Icon className={iconClass} />
        {text ?? null}
        {badge ? (
          <span
            aria-hidden="true"
            className="bg-warning text-warning-foreground ring-background pointer-events-none absolute -top-1.5 -right-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] leading-none font-semibold tabular-nums ring-2"
          >
            {badge}
          </span>
        ) : null}
      </Button>
    </Tooltipped>
  );
}

/**
 * Render a `link` item: the kit's ghost `Button` as an anchor. An external one
 * (`target: '_blank'`) carries a small arrow and says so in its name; a
 * disabled one keeps no `href`.
 */
function renderLink(key: string, item: ToolbarLinkControl, tooltipSide: TooltipSide, size: ToolbarSize): ReactNode {
  const { icon: Icon, label, text, href, target, disabled = false, disabledReason, shortcut } = item;
  const external = target === '_blank';
  const name = `${nameOf(label, disabled, disabledReason)}${external ? ' (opens in a new tab)' : ''}`;
  return (
    <Tooltipped key={key} label={tip(label, disabled, disabledReason, shortcut)} side={item.tooltipSide ?? tooltipSide}>
      <Button asChild variant="ghost" size={text ? 'sm' : iconButtonSize(size)} className={cn(MUTED_CLASS, external && 'relative')}>
        <a
          aria-label={name}
          {...(disabled ? { 'aria-disabled': true, role: 'link', tabIndex: 0 } : { href, ...(external ? { target, rel: 'noopener noreferrer' } : {}) })}
        >
          <Icon />
          {text ?? null}
          {external ? <ArrowUpRight aria-hidden="true" className="text-muted-foreground absolute top-0.5 right-0.5 size-2.5" /> : null}
        </a>
      </Button>
    </Tooltipped>
  );
}

/** Render a `select` item as a design-kit `RichSelect` (was `OptionPicker`). */
function renderSelect(key: string, item: ToolbarSelectControl, tipSide: TooltipSide, inline: boolean): ReactNode {
  const { label, value, options, icons, descriptions, onChange, align = 'start', tooltip, renderTrigger, triggerLabelOnly, disabled } = item;
  const richOptions: RichSelectOption[] = Object.keys(options).map((k) => ({
    value: k,
    label: options[k] ?? k,
    icon: icons?.[k],
    ...(descriptions?.[k] ? { description: descriptions[k] } : {}),
  }));
  return (
    <RichSelect
      key={key}
      options={richOptions}
      value={value}
      onChange={(v) => onChange(v as string)}
      label={label}
      align={align}
      tooltip={(disabled && item.disabledReason) || tooltip || label}
      tooltipSide={item.tooltipSide ?? tipSide}
      disabled={disabled}
      {...(inline ? { appearance: 'inline' as const } : {})}
      renderValue={
        renderTrigger
          ? () => renderTrigger()
          : (selected) => {
              const only = selected[0];
              const ActiveIcon = only?.icon as ToolbarIcon | undefined;
              return (
                <span className="flex items-center gap-1.5">
                  {ActiveIcon && <ActiveIcon size={16} className={item.iconClass} />}
                  {triggerLabelOnly ? label : `${label}: ${only?.label ?? value}`}
                </span>
              );
            }
      }
      renderOption={(option, { selected }) => {
        const Icon = option.icon as ToolbarIcon | undefined;
        return (
          <span className={cn('flex items-center gap-1.5', selected && ACTIVE_MENU_ITEM_CLASS)}>
            {Icon && <Icon size={14} />}
            {option.description ? (
              <span className="flex flex-col">
                <span>{option.label}</span>
                <span className="text-muted-foreground text-xs font-normal">{option.description}</span>
              </span>
            ) : (
              option.label
            )}
          </span>
        );
      }}
    />
  );
}

/**
 * Render a `select` item as a segmented single-select `ToggleGroup` (the
 * B / I / U style) instead of a dropdown. Each option becomes a
 * `ToggleGroupItem`: its per-option icon when present (icon-only, full label on
 * hover via {@link Tooltipped}), otherwise the option label text. The active
 * segment carries the design-kit toggle's own on-state styling.
 */
function renderSegmented(key: string, item: ToolbarSelectControl, tipSide: TooltipSide): ReactNode {
  const { label, value, options, icons, onChange, tooltip, disabled } = item;
  const side = item.tooltipSide ?? tipSide;
  return (
    <ToggleGroup
      key={key}
      type="single"
      value={value}
      // Ignore the empty deselect emitted when clicking the active segment.
      onValueChange={(v) => v && onChange(v)}
      size="sm"
      disabled={disabled}
      aria-label={tooltip ?? label}
      className={item.className}
    >
      {Object.keys(options).map((k) => {
        const optLabel = options[k] ?? k;
        const Icon = icons?.[k] as ToolbarIcon | undefined;
        return (
          <Tooltipped key={k} label={optLabel} side={side}>
            <ToggleGroupItem
              value={k}
              size="sm"
              aria-label={optLabel}
              style={k === value ? ACTIVE_SEGMENT_STYLE : undefined}
            >
              {Icon ? <Icon className={item.iconClass} /> : optLabel}
            </ToggleGroupItem>
          </Tooltipped>
        );
      })}
    </ToggleGroup>
  );
}

/**
 * Data-driven toolbar renderer — the single building block every `*Toolbar`
 * preset is assembled from. Compiles a {@link ToolbarControl}[] into design-kit
 * chrome (`@invana/ui` `Button` / `RichSelect` / `Separator`, with a shared
 * {@link Tooltipped}) inside a `NavHorizontal` / `NavVertical` shell:
 *
 * - `button` → a ghost `Button` (icon-only, or icon + `text`), with `disabled`.
 * - `toggle` → a ghost `Button` with the nav-item `active` treatment (`aria-pressed`); icon/label flip.
 * - `link` → the ghost `Button` as an anchor; an external one carries an arrow.
 * - A disabled `button` / `toggle` / `link` is muted (`aria-disabled`) and stays
 *   focusable, its tooltip reading `disabledReason`; a `shortcut` shows beside the tooltip.
 * - `select` → a `RichSelect` dropdown, or a segmented `ToggleGroup` when
 *   `display: 'segmented'` (optionally with a custom `renderTrigger`).
 * - `divider` → a cross-axis `Separator`.
 * - `custom` → the item's own `render()` output.
 *
 * It's a dumb component (no engine import): feed it control specs resolved by
 * `useToolbarItems` (or draw those directly with `<ToolbarItems>`), or a
 * hand-built item array off the raw hooks.
 */
export function ToolbarControls({
  items,
  orientation = 'horizontal',
  tooltipSide,
  className,
  bare = false,
  size: sizeProp,
}: ToolbarControlsProps) {
  const regionSize = useToolbarSize();
  const size = sizeProp ?? regionSize;
  const tipSide: TooltipSide = tooltipSide ?? (orientation === 'vertical' ? 'right' : 'bottom');

  const nodes: ReactNode[] = items.map((item, i) => {
    const key = item.key ?? `${item.type}-${i}`;
    switch (item.type) {
      case 'button': {
        const it: ToolbarButtonControl = item;
        return renderButton(key, {
          icon: it.icon,
          ...(it.iconClass !== undefined ? { iconClass: it.iconClass } : {}),
          label: it.label,
          ...(it.text !== undefined ? { text: it.text } : {}),
          ...(it.disabled !== undefined ? { disabled: it.disabled } : {}),
          ...(it.disabledReason !== undefined ? { disabledReason: it.disabledReason } : {}),
          ...(it.shortcut !== undefined ? { shortcut: it.shortcut } : {}),
          onClick: it.onClick,
          tooltipSide: it.tooltipSide ?? tipSide,
          size,
        });
      }
      case 'toggle': {
        const it: ToolbarToggleControl = item;
        const Icon = it.active ? it.activeIcon ?? it.icon : it.icon;
        const label = it.active ? it.activeLabel ?? it.label : it.label;
        return renderButton(key, {
          icon: Icon,
          ...(it.iconClass !== undefined ? { iconClass: it.iconClass } : {}),
          label,
          ...(it.text !== undefined ? { text: it.text } : {}),
          active: it.active,
          pressable: true,
          ...(it.badge ? { badge: it.badge } : {}),
          ...(it.disabled !== undefined ? { disabled: it.disabled } : {}),
          ...(it.disabledReason !== undefined ? { disabledReason: it.disabledReason } : {}),
          ...(it.shortcut !== undefined ? { shortcut: it.shortcut } : {}),
          onClick: it.onToggle,
          tooltipSide: it.tooltipSide ?? tipSide,
          size,
        });
      }
      case 'link':
        return renderLink(key, item, tipSide, size);
      case 'select':
        return item.display === 'segmented'
          ? renderSegmented(key, item, tipSide)
          : renderSelect(key, item, tipSide, bare);
      case 'divider':
        return (
          <Separator
            key={key}
            orientation={orientation === 'vertical' ? 'horizontal' : 'vertical'}
            className={
              orientation === 'vertical'
                ? cn(size === 'sm' ? 'w-4' : 'w-6', 'self-center')
                : cn(size === 'sm' ? 'h-4' : 'h-6', 'self-center')
            }
          />
        );
      case 'custom':
        return <Fragment key={key}>{item.render()}</Fragment>;
    }
  });

  const content = <>{nodes}</>;
  if (bare) return content;
  return orientation === 'vertical' ? (
    <NavVertical top={content} className={className} />
  ) : (
    <NavHorizontal left={content} className={className} />
  );
}
