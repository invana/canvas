/**
 * The Modeller's one floating card — what a host shows beside the rail for
 * the selection or a pending connection (a type, an edge type, a stitch, the
 * form a connect drag opens), drawn on the kit's `FloatingPanel` so every
 * card wears one header: icon · title · aside · ✕, the body, the footer.
 */

import { cn, FloatingPanel } from '@invana/ui';
import { type ReactNode, useEffect, useRef } from 'react';

import { notForTheBoard } from '../tools';

/**
 * A host card, by its parts — the board draws the chrome (D12), the host the
 * content. Passed as `<ModellerApp card>`; `null` closes it.
 *
 * | Part | Drawn | Example |
 * |---|---|---|
 * | `icon` | first in the header | the model's colour dot |
 * | `title` | bold, after the icon | `airport` and a muted `AirRoutes · node type` |
 * | `aside` | after the title, muted | a `relationship` badge, an *Add to assistant* chip |
 * | `body` | under the header; scrolls when the card meets the board's foot | key/value rows, sections, a form |
 * | `footer` | under the body, over a rule | *Open type* · *Open AirRoutes*; a form's Cancel · Save |
 */
export interface ModellerCard {
  /** What the card is about — `airport`; a muted second run (`AirRoutes · node type`) may follow it. */
  title: ReactNode;
  /** Before the title — a colour dot, a type icon. */
  icon?: ReactNode;
  /** After the title — a badge, a chip. */
  aside?: ReactNode;
  /** The card's content. A `<form>` in it takes the focus on open (its first field). */
  body: ReactNode;
  /** Under the body — links out, a form's actions (`<Button form={id} type="submit">`). */
  footer?: ReactNode;
  /** `sm` 320 px for an inspector, `md` 384 px for a form. Default `sm`. */
  size?: 'sm' | 'md';
  /** The card's accessible name (`role="region"`) — `airport, selected`. */
  label: string;
  /** Its ✕, and Esc on the board or in the card. The host sets `card` to `null`. */
  onClose: () => void;
}

/**
 * The card's width per size, in px as the design states them (D14). Not the
 * spacing scale: the kit's rem is 13 px, so `w-80` draws 260 px and no step
 * lands on 320 or 384.
 */
const WIDTH: Record<NonNullable<ModellerCard['size']>, string> = { sm: 'w-[320px]', md: 'w-[384px]' };

/** A form's fields, in order — the first enabled one takes the focus. */
const FIELD = 'input:not([type="hidden"]):not([disabled]), textarea:not([disabled]), select:not([disabled]), [role="combobox"]:not([disabled])';

/**
 * Draws a {@link ModellerCard} on the kit's `FloatingPanel`: content height up
 * to the board's foot, then its body scrolls. Esc closes it — pressed in the
 * card, or on the board (the canvas, or nothing focused) — unless a field or an
 * open overlay took the key (`defaultPrevented`, a menu, a dialog). On
 * open (and on a new `label`) a form in the body hands its first field the
 * focus.
 */
export function ModellerCardPanel({ card }: { card: ModellerCard }): ReactNode {
  const { title, icon, aside, body, footer, size = 'sm', label, onClose } = card;
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      const el = ref.current;
      const target = e.target as HTMLElement | null;
      if (!el || !target) return;
      const inCard = el.contains(target);
      // The board: the canvas cell the card floats in, or nothing focused at all.
      const board = el.parentElement?.parentElement;
      const onBoard = target === document.body || !!board?.contains(target);
      if (inCard ? !!target.closest('[role="dialog"], [role="alertdialog"]') : !onBoard || notForTheBoard(e)) return;
      closeRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const field = ref.current?.querySelector('form')?.querySelector<HTMLElement>(FIELD);
    field?.focus({ preventScroll: true });
  }, [label]);

  return (
    <FloatingPanel
      ref={ref}
      role="region"
      aria-label={label}
      title={
        <span className="flex min-w-0 items-center gap-2 text-foreground normal-case tracking-normal">
          {icon}
          <span className="min-w-0 truncate">{title}</span>
        </span>
      }
      aside={aside}
      onClose={onClose}
      footer={footer}
      className={cn('max-h-full', WIDTH[size])}
      bodyClassName="p-3 text-sm"
    >
      {body}
    </FloatingPanel>
  );
}
