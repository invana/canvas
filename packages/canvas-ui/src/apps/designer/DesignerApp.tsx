/**
 * `<DesignerApp>` — the node-template designer as one shell app: the types on the
 * left, the Template panel on the right, the graph between as the live preview.
 *
 * ```tsx
 * <DesignerApp data={graph} onSave={({ type, binding }) => store(type, binding)} />
 * <DesignerApp data={graph} layout="floating" />
 * ```
 *
 * Nothing here draws an editor: the list is the `template-list` panel and the
 * editor the `template` panel (structure applies on **Save to the type**, style
 * previews live). The app only holds which type is picked and hands it to both.
 * `onSave` is the host's: it stores what was saved with the type.
 */

import type { CanvasConfig } from '@invana/canvas';
import type { GraphCanvas, GraphData } from '@invana/graph';
import { useMemo, useState } from 'react';

import { CanvasMessageBar, GraphStatusBar } from '../../components';
import { GraphCanvasApp } from '../../shell';
import type { AppSpec } from '../../shell/appSpec';
import { GraphControlsToolbar } from '../../toolbars';
import type { TemplateSave } from '../../view-panels/template';
import { DESIGNER_APP, DESIGNER_FLOATING } from './presets';

export interface DesignerAppProps {
  /** The graph the templates are previewed on. */
  data: GraphData;
  /** Canvas config under the app's. */
  config?: CanvasConfig;
  /** `'framed'` (default) or `'floating'` — the one prop that moves the controls over the canvas. */
  layout?: 'framed' | 'floating';
  /** A host's changes to the app's JSON, merged by name. */
  overrides?: AppSpec;
  /** Header title, framed. Default `'Designer'`. */
  title?: string;
  /** Saved: the host stores the binding and styling with the type. */
  onSave?: (save: TemplateSave) => void | Promise<void>;
  onReady?: (canvas: GraphCanvas | null) => void;
  /** For a host that gives no height of its own; default fills the parent. */
  height?: number;
}

export function DesignerApp({ data, config, layout = 'framed', overrides, title = 'Designer', onSave, onReady, height }: DesignerAppProps) {
  const [type, setType] = useState<string | undefined>(undefined);
  const framed = layout === 'framed';
  const app = useMemo<AppSpec>(() => {
    const base = framed ? DESIGNER_APP : DESIGNER_FLOATING;
    return {
      ...base,
      left: base.left ? { ...base.left, options: { type, onPick: setType } } : base.left,
      panels: (base.panels ?? []).map((p) =>
        p.id === 'template' ? { ...p, options: { ...(type ? { type } : {}), ...(onSave ? { onSave } : {}) } } : p,
      ),
    };
  }, [framed, type, onSave]);

  return (
    <GraphCanvasApp
      data={data}
      {...(config ? { config } : {})}
      app={app}
      {...(overrides ? { overrides } : {})}
      {...(height !== undefined ? { height } : {})}
      {...(onReady ? { onReady } : {})}
      {...(framed
        ? {
            header: { title, center: <GraphControlsToolbar sections={{ layout: false }} /> },
            footer: { left: <GraphStatusBar />, right: <CanvasMessageBar /> },
          }
        : { showHeader: false })}
    />
  );
}
