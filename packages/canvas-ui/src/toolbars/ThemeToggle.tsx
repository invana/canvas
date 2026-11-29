import { Moon, Sun } from 'lucide-react';

import { ToolbarControls } from '../components';
import type { GraphCanvasAppControlContext } from '../shell/GraphCanvasAppRoot';

export interface ThemeToggleProps {
  /** The app control context — supplies `themeKind` + `toggleTheme`. */
  ctx: GraphCanvasAppControlContext;
}

/**
 * Light/dark toggle for `<GraphCanvasApp>`, built from its control context — a
 * sun/moon `<ToolbarControls>` button. Drop it in a `header.right` slot:
 *
 * ```tsx
 * header={{ right: (ctx) => <ThemeToggle ctx={ctx} /> }}
 * ```
 */
export function ThemeToggle({ ctx }: ThemeToggleProps) {
  return (
    <ToolbarControls
      orientation="horizontal"
      items={[
        {
          type: 'toggle',
          key: 'theme',
          icon: Sun,
          activeIcon: Moon,
          label: 'Switch to dark theme',
          activeLabel: 'Switch to light theme',
          active: ctx.themeKind === 'dark',
          onToggle: ctx.toggleTheme,
        },
      ]}
    />
  );
}
