/**
 * F39 (RFC feat-2026-12-18 · V24): `fitTransform` with `insets` fits the
 * content inside the inset area; without insets it is the centred fit a plain
 * padding gives (control).
 */
import { describe, expect, it } from 'vitest';
import { fitTransform } from '../../src';

const SCREEN = { width: 1400, height: 1000 };
const RECT = { x: 0, y: 0, width: 2000, height: 1000 };

describe('fitTransform', () => {
  it('centres in the padded screen without insets (control)', () => {
    const t = fitTransform(RECT, SCREEN, 60);
    expect(t.zoom).toBeCloseTo((1400 - 120) / 2000);
    expect(t.x + (RECT.width / 2) * t.zoom).toBeCloseTo(700);
    expect(t.y + (RECT.height / 2) * t.zoom).toBeCloseTo(500);
  });

  it('keeps the content clear of the insets, at the zoom of a canvas that size', () => {
    const insets = { top: 56, right: 56, bottom: 172 };
    const t = fitTransform(RECT, SCREEN, 60, { insets });
    const availW = 1400 - 120 - 56;
    const availH = 1000 - 120 - 56 - 172;
    expect(t.zoom).toBeCloseTo(Math.min(availW / 2000, availH / 1000));
    expect(t.x).toBeGreaterThanOrEqual(60 - 1e-9);
    expect(t.x + RECT.width * t.zoom).toBeLessThanOrEqual(1400 - 60 - 56 + 1e-9);
    expect(t.y).toBeGreaterThanOrEqual(60 + 56 - 1e-9);
    expect(t.y + RECT.height * t.zoom).toBeLessThanOrEqual(1000 - 60 - 172 + 1e-9);
  });

  it('puts the near edge at the inset edge when floored with align start', () => {
    const t = fitTransform({ x: 0, y: 0, width: 2000, height: 1400 }, SCREEN, 60, { insets: { top: 56 }, minZoom: 0.7, align: 'start' });
    expect(t.zoom).toBe(0.7);
    expect(t.x).toBeCloseTo(60);
    expect(t.y).toBeCloseTo(116);
  });
});
