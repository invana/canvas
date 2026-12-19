import { describe, expect, it } from 'vitest';
import { minimapFill } from '../../src/layer/MiniMapLayer';

const palette = { muted: 0x64748b, cardBg: 0x1e293b };

describe('minimapFill', () => {
  it('draws a numeric fill as it is (control)', () => {
    expect(minimapFill(0x3b82f6, undefined, palette)).toEqual({ color: 0x3b82f6, alpha: 1 });
  });

  it('draws a solid paint, a role and a hue-stroked frame in their own colours, never the old green', () => {
    expect(minimapFill({ kind: 'solid', color: 0x2563eb, alpha: 0.12 }, 0x2563eb, palette)).toEqual({ color: 0x2563eb, alpha: 0.12 });
    expect(minimapFill('cardBg', undefined, palette)).toEqual({ color: 0x1e293b, alpha: 1 });
    expect(minimapFill({ kind: 'linear', stops: [] }, 0xea580c, palette)).toEqual({ color: 0xea580c, alpha: 1 });
    expect(minimapFill(undefined, undefined, palette).color).toBe(0x64748b);
    expect(minimapFill(undefined, undefined, undefined).color).not.toBe(0x4caf50);
  });
});
