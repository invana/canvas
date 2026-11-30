/**
 * **Board density** — how much chrome a canvas on a board draws.
 *
 * A canvas on a board starts `quiet` (the graph and its legend chip) and grows:
 * `hover` (a small dock while the pointer is over the panel), `on` (the
 * condensed row and the icon rail) and `full` (the app's whole layout, when it
 * is maximised). Every toolbar item names the lowest density it shows in
 * (`ToolbarItemBase.density`, default `'on'`); {@link CanvasDensityProvider}
 * says which density the canvas below it is at, and the toolbars read it.
 *
 * With no provider — a canvas that is not on a board — nothing is filtered.
 */

import { createContext, createElement, useContext, type ReactNode } from 'react';
import type { CanvasDensity, ToolbarItemSpec } from '@invana/canvas';

import { tidyDividers } from './tidyDividers';

/** From least to most chrome. */
export const DENSITY_ORDER: readonly CanvasDensity[] = ['quiet', 'hover', 'on', 'full'];

/** The density an item shows in when it names none. */
export const DEFAULT_ITEM_DENSITY: CanvasDensity = 'on';

const rank = (density: CanvasDensity | undefined, fallback: CanvasDensity): number => {
  const at = density === undefined ? -1 : DENSITY_ORDER.indexOf(density);
  return at === -1 ? DENSITY_ORDER.indexOf(fallback) : at;
};

/**
 * Whether an item that shows from `itemDensity` up is drawn at `current`. An item
 * naming no density, or one this build does not know, shows from `'on'`; a
 * `current` that is not a density shows everything.
 */
export function showsAtDensity(itemDensity: CanvasDensity | undefined, current: CanvasDensity | null | undefined): boolean {
  if (current === null || current === undefined) return true;
  return rank(itemDensity, DEFAULT_ITEM_DENSITY) <= rank(current, 'full');
}

/** The items drawn at `current`, with the dividers that would now lead, trail or double up removed. */
export function itemsAtDensity(items: readonly ToolbarItemSpec[], current: CanvasDensity | null | undefined): ToolbarItemSpec[] {
  if (current === null || current === undefined) return [...items];
  return tidyDividers(items.filter((item) => showsAtDensity(item.density, current)));
}

/** What sets the density of a canvas on a board. */
export interface BoardDensityInput {
  /** The panel's own density: what it shows at rest, with Controls off or on. */
  density: Exclude<CanvasDensity, 'full'>;
  /** The app's whole layout is drawn over the board. */
  maximised: boolean;
  /** The panel is 480px wide or less: it stays quiet. */
  narrow: boolean;
  /** The pointer is over the panel. */
  pointerOver: boolean;
}

/** The density a canvas on a board is at: maximised is `full`; narrow stays `quiet`; `hover` is `quiet` until the pointer is over it. */
export function boardDensity({ density, maximised, narrow, pointerOver }: BoardDensityInput): CanvasDensity {
  if (maximised) return 'full';
  if (narrow) return 'quiet';
  if (density === 'hover') return pointerOver ? 'hover' : 'quiet';
  return density;
}

const CanvasDensityContext = createContext<CanvasDensity | null>(null);

/** Props of {@link CanvasDensityProvider}. */
export interface CanvasDensityProviderProps {
  /** The density of the canvas below. `null` is no density: every item shows. */
  density: CanvasDensity | null;
  children?: ReactNode;
}

/** Says which {@link CanvasDensity} the canvas below is at. A board panel wraps its app in it. */
export function CanvasDensityProvider({ density, children }: CanvasDensityProviderProps): ReactNode {
  return createElement(CanvasDensityContext.Provider, { value: density }, children);
}

/** The density of the canvas this renders in, or `null` outside a board. */
export function useCanvasDensity(): CanvasDensity | null {
  return useContext(CanvasDensityContext);
}
