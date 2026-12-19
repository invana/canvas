/**
 * The pointer-tool wiring every floating app shares — what Hand means to the
 * behaviours, the key that borrows it, and the cursor that shows it. The tool
 * itself is `tool.active` (the view store's `interaction.viewMode`): the pill,
 * the keys (`<AppToolKeys>`) and ⌘K all write it, and behaviours follow it
 * through their `modes`.
 *
 * | Name | What |
 * |---|---|
 * | {@link NOT_HAND} | a behaviour's `modes`: live in every tool but Hand |
 * | {@link SPACE_HAND} | `<AppToolKeys hold>`: holding Space borrows Hand |
 * | {@link HandCursor} | the open hand over the board while Hand is in hand |
 * | {@link EscapeToSelect} | Esc puts the tool in hand down, back to Select |
 */

import { useEffect } from 'react';
import { useCommandStates, useGraphCanvas } from '@invana/canvas-react';

import { HAND_TOOL } from '../toolbar/PointerTools';

/** Live in every tool but Hand: in Hand a drag only pans. */
export const NOT_HAND: string[] = [`!${HAND_TOOL}`];

/** Holding Space borrows Hand from whatever tool is in hand. */
export const SPACE_HAND = { key: ' ', tool: HAND_TOOL } as const;

const TOOL_REFS = [{ command: 'tool.active' }] as const;

/** The open hand over the board while Hand is in hand; the pan shows the closed one. */
export function HandCursor() {
  const canvas = useGraphCanvas();
  const { states } = useCommandStates(TOOL_REFS, canvas);
  const panning = states[0]?.value === HAND_TOOL;
  useEffect(() => {
    const el = canvas.renderer?.canvasElement;
    if (!el || !panning) return;
    const before = el.style.cursor;
    el.style.cursor = 'grab';
    return () => {
      el.style.cursor = before;
    };
  }, [canvas, panning]);
  return null;
}

/** A keystroke meant for a field or an open overlay (menu, dialog), not the board. */
export function notForTheBoard(e: KeyboardEvent): boolean {
  const el = e.target as HTMLElement | null;
  if (!el) return false;
  if (el.isContentEditable || el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') return true;
  return !!el.closest?.('[role="menu"], [role="listbox"], [role="dialog"], [role="alertdialog"], [data-radix-popper-content-wrapper]');
}

/**
 * Esc puts the tool in hand down — Add, Connect, Hand — back to Select. Not
 * while typing in a field or an overlay holds the key. Renders nothing.
 */
export function EscapeToSelect() {
  const canvas = useGraphCanvas();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented || notForTheBoard(e)) return;
      const tool = canvas.commands.value('tool.active');
      if (tool && tool !== 'select') void canvas.commands.run('tool.active', { value: 'select' });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [canvas]);
  return null;
}
