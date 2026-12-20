import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Input } from '@invana/forms';
import { cn } from '@invana/ui';

/** A box on screen, CSS pixels relative to the canvas host. */
export interface InlineNameFieldRect {
  x: number;
  y: number;
  width: number;
  height?: number;
}

export interface InlineNameFieldProps {
  /**
   * Where the field sits — the slot over the element it names, in screen
   * pixels relative to the canvas host (pair with canvas-react's
   * `useElementScreenRect`). The field is as wide as `width`, never narrower
   * than 140 px; `height` is left to the kit's `sm` field.
   */
  rect: InlineNameFieldRect;
  /** The text the field opens with. Default empty. */
  defaultValue?: string;
  /** Said in the empty field. Default `Name`. */
  placeholder?: string;
  /** The field's accessible name. Default `Name`. */
  label?: string;
  /**
   * Enter, or a blur with a name typed: keep `name` (trimmed, non-empty).
   * Return `null` to accept — the host then closes the field by unmounting it —
   * or a refusal: the field stays open (marked invalid) so the name can be
   * fixed. A promise holds the field busy until it settles.
   */
  onKeep: (name: string) => string | null | Promise<string | null>;
  /** Esc, or a blur with nothing typed: drop what is being named. */
  onDrop: () => void;
  /**
   * Every edit. A host that may unmount the field while the name is still
   * open (its element scrolled off screen) keeps the draft with this and hands
   * it back as `defaultValue` when the field mounts again.
   */
  onChange?: (value: string) => void;
  /**
   * Whether a blur to `next` (the element focus moves to) leaves the field open,
   * neither keeping nor dropping: a control the host draws beside the field (an
   * icon picker and its popover). Default: every blur keeps or drops.
   */
  keepOpenOnBlurTo?: (next: Element | null) => boolean;
  className?: string;
}

/** The narrowest the field draws, px: a short name stays readable at a far zoom. */
const MIN_WIDTH = 140;

/**
 * **An inline name field over the canvas** — the kit's `Input`, placed on a
 * screen rect (a just-placed node's title slot), focused on mount. Enter keeps
 * the name, Esc drops, and a blur keeps a typed name or drops an empty field
 * (a blur into a control `keepOpenOnBlurTo` accepts leaves it open).
 * A refusal from `onKeep` leaves it open and marked invalid; saying the
 * refusal is the host's (the Modeller's hint strip).
 *
 * Dumb: no engine, no store — `rect` in, `onKeep` / `onDrop` out. Render it in
 * a positioned layer over the canvas host (`absolute inset-0`). Its `left`,
 * `top` and `width` are the only inline styles: runtime coordinates.
 */
export function InlineNameField({
  rect,
  defaultValue = '',
  placeholder = 'Name',
  label = 'Name',
  onKeep,
  onDrop,
  onChange,
  keepOpenOnBlurTo,
  className,
}: InlineNameFieldProps) {
  const input = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState(defaultValue);
  const [refused, setRefused] = useState(false);
  // Set while `onKeep` runs, and once the field has kept or dropped, so a blur after Enter / Esc does nothing.
  const settled = useRef(false);
  const busy = useRef(false);

  useEffect(() => {
    input.current?.focus();
    input.current?.select();
  }, []);

  const keep = async (): Promise<void> => {
    const name = value.trim();
    if (!name || busy.current || settled.current) return;
    busy.current = true;
    try {
      const refusal = await onKeep(name);
      if (refusal) {
        setRefused(true);
      } else {
        settled.current = true;
      }
    } finally {
      busy.current = false;
    }
  };
  const drop = (): void => {
    if (settled.current) return;
    settled.current = true;
    onDrop();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') {
      e.preventDefault();
      void keep();
    } else if (e.key === 'Escape') {
      // Handled here: the board's own Esc (put the tool down) waits for the next press.
      e.preventDefault();
      e.stopPropagation();
      drop();
    }
  };
  const onBlur = (e: { relatedTarget: Element | null }): void => {
    if (busy.current || settled.current) return;
    if (keepOpenOnBlurTo?.(e.relatedTarget)) return;
    if (value.trim()) void keep();
    else drop();
  };

  return (
    <Input
      ref={input}
      inputSize="sm"
      aria-label={label}
      aria-invalid={refused || undefined}
      placeholder={placeholder}
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        setRefused(false);
        onChange?.(e.target.value);
      }}
      onKeyDown={onKeyDown}
      onBlur={onBlur}
      className={cn('pointer-events-auto absolute bg-background font-bold shadow-sm', className)}
      style={{ left: rect.x, top: rect.y, width: Math.max(MIN_WIDTH, rect.width) }}
    />
  );
}
