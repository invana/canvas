// TemplateViewPanel — how one node type is drawn: which structure and styling template it
// uses, and which data goes into which slot. One editor, two halves.
//
// **Structure** — the type's `NodeTypeBinding`: the structure and styling template, and the
// slot → data-field map (title ← `data.name`). A structure swap changes a node's *size*, so
// it applies on **Save to the type**, never per keystroke.
// **Style** — the styling template the type uses: colour roles and typography. A repaint, never
// a relayout, so it previews live as it is edited, and **Discard** puts it back.
//
// The panel writes to the layer (`canvas.update`) and hands what it saved to `onSave`, so a
// host persists it with the type — the model, not the board. It reads the layer's templates
// back from `serializeDefinition`, so it needs no registry of its own.

import type { Canvas } from '@invana/canvas';
import {
  BUILT_IN_STRUCTURES,
  BUILT_IN_STYLINGS,
  type GraphCanvas,
  type GraphLayer,
  type NodeStylingTemplate,
  type NodeTypeBinding,
} from '@invana/graph';
import { Button, Eyebrow, cn } from '@invana/ui';
import { Check, Undo2 } from 'lucide-react';
import { type ReactNode, useCallback, useMemo, useRef, useState } from 'react';

import { NodeStructureEditorPanel } from '../../editor-panels/node-structure';
import { NodeStylingEditorPanel } from '../../editor-panels/node-styling';

/** What Save hands the host. */
export interface TemplateSave {
  /** The node type edited. */
  type: string;
  /** Its binding: templates and the slot → field map. */
  binding: NodeTypeBinding;
  /** The styling template the binding names, as edited. */
  styling: NodeStylingTemplate | undefined;
}

export interface TemplateViewPanelProps {
  /** The live canvas engine. */
  canvas: Canvas | null;
  /** GraphLayer whose node types are edited. Default `'graph'`. */
  layerId?: string;
  /** The type to edit. Omitted, the panel offers the types on the board and starts on the first. */
  type?: string;
  /** Saved: the host stores it with the type. */
  onSave?: (save: TemplateSave) => void | Promise<void>;
  /** Extra classes on the panel root. */
  className?: string;
}

/** A layer's templates, as `serializeDefinition` reports them. */
interface Definition {
  nodeTypes?: Record<string, NodeTypeBinding>;
  nodeStructureTemplates?: Record<string, unknown>;
  nodeStylingTemplates?: Record<string, NodeStylingTemplate>;
}

/** A type with no binding yet draws as a circle. */
const FALLBACK: NodeTypeBinding = { structure: 'circle', styling: 'circle', bindings: {} };

/** The Template editor: pick a type, edit its structure and style, save to the type. */
export function TemplateViewPanel({ canvas, layerId = 'graph', type, onSave, className }: TemplateViewPanelProps): ReactNode {
  const layer = canvas?.layers.get<GraphLayer>(layerId) ?? undefined;
  const definition = (layer?.serializeDefinition() ?? {}) as Definition;

  // Bumped by Discard and by Save: the editors remount on the type as it now stands.
  const [revision, setRevision] = useState(0);

  // The types on the board, read again after a save — not per keystroke, a board can be large.
  const types = useMemo(() => {
    const seen = new Set<string>(Object.keys(definition.nodeTypes ?? {}));
    if (layer) for (const n of layer.store.nodes()) if (n.type) seen.add(n.type);
    return [...seen].sort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [layer, revision]);

  const [picked, setPicked] = useState<string | null>(null);
  const current = type ?? picked ?? types[0] ?? null;

  const [draft, setDraft] = useState<{ binding?: NodeTypeBinding; styling?: NodeStylingTemplate }>({});
  const [saving, setSaving] = useState(false);

  // What the type was when it was picked or last saved. Style previews live, so the layer
  // no longer holds it once an edit starts: Discard puts back from here, not from the layer.
  const snapshot = useMemo(
    () => ({
      binding: current ? (definition.nodeTypes?.[current] ?? FALLBACK) : FALLBACK,
      stylings: { ...BUILT_IN_STYLINGS, ...definition.nodeStylingTemplates } as Record<string, NodeStylingTemplate>,
    }),
    // Read when the type or the revision changes — before any edit of it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [layer, current, revision],
  );
  const baseline = snapshot.binding;
  // The Style half follows the styling the Structure half has chosen, saved or not.
  const styleName = draft.binding?.styling ?? baseline.styling;
  const styleBase = snapshot.stylings[styleName];
  const structureKind = (definition.nodeStructureTemplates?.[draft.binding?.structure ?? baseline.structure] as { kind?: string } | undefined)?.kind
    ?? (BUILT_IN_STRUCTURES[draft.binding?.structure ?? baseline.structure] as { kind?: string } | undefined)?.kind;
  const structures = Object.keys(definition.nodeStructureTemplates ?? BUILT_IN_STRUCTURES);
  const stylings = Object.keys(definition.nodeStylingTemplates ?? BUILT_IN_STYLINGS);
  // The styling templates previewed since the snapshot — the ones Discard puts back.
  const touched = useRef(new Set<string>());

  const patch = useCallback(
    (layers: Record<string, unknown>): void => {
      (canvas as GraphCanvas | null)?.update({ layers: { [layerId]: layers } } as never);
    },
    [canvas, layerId],
  );

  // Styling previews live: a repaint, never a relayout.
  const onStyling = useCallback(
    (styling: NodeStylingTemplate): void => {
      setDraft((d) => ({ ...d, styling }));
      touched.current.add(styling.name);
      patch({ nodeStylingTemplates: { [styling.name]: styling } });
    },
    [patch],
  );
  const onBinding = useCallback((binding: NodeTypeBinding): void => setDraft((d) => ({ ...d, binding })), []);

  if (!layer) return <p className="text-muted-foreground p-3 text-sm">No graph layer to read the templates from.</p>;
  if (!current) return <p className="text-muted-foreground p-3 text-sm">No node types on this board yet.</p>;

  const dirty = draft.binding !== undefined || draft.styling !== undefined;
  const save = async (): Promise<void> => {
    const binding = draft.binding ?? baseline;
    const styling = draft.styling?.name === binding.styling ? draft.styling : snapshot.stylings[binding.styling];
    setSaving(true);
    try {
      patch({ nodeTypes: { [current]: binding }, ...(styling ? { nodeStylingTemplates: { [styling.name]: styling } } : {}) });
      await onSave?.({ type: current, binding, styling });
      touched.current.clear();
      setDraft({});
      setRevision((n) => n + 1);
    } finally {
      setSaving(false);
    }
  };
  const discard = (): void => {
    // Style was previewed live: put each template it touched back as the snapshot held it.
    for (const name of touched.current) {
      const original = snapshot.stylings[name];
      if (original) patch({ nodeStylingTemplates: { [name]: original } });
    }
    touched.current.clear();
    setDraft({});
    setRevision((n) => n + 1);
  };

  return (
    <div className={cn('flex min-h-0 flex-col gap-3 overflow-y-auto p-3 text-sm', className)}>
      {!type && types.length > 1 && (
        <label className="flex items-center gap-2">
          <Eyebrow>Type</Eyebrow>
          <select
            className="border-border bg-background h-7 min-w-0 flex-1 rounded-md border px-2"
            value={current}
            onChange={(e) => {
              discard();
              setPicked(e.target.value);
            }}
          >
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
      )}
      <section className="flex flex-col">
        <Eyebrow>Structure: which data goes where</Eyebrow>
        <NodeStructureEditorPanel
          key={`structure:${current}:${revision}`}
          defaults={baseline}
          structures={structures}
          stylings={stylings}
          onSubmit={onBinding}
          onChange={onBinding}
          submitLabel={null}
        />
      </section>
      {styleBase && (
        <section className="flex flex-col">
          <Eyebrow>Style</Eyebrow>
          <NodeStylingEditorPanel
            key={`styling:${current}:${styleName}:${revision}`}
            defaults={styleBase}
            {...(structureKind === 'card' || structureKind === 'simple' ? { variant: structureKind } : {})}
            onSubmit={onStyling}
            onChange={onStyling}
            submitLabel={null}
          />
        </section>
      )}
      <div className="flex gap-1.5">
        <Button size="sm" onClick={() => void save()} disabled={!dirty || saving} className="gap-1.5 [&_svg]:size-3.5">
          <Check /> Save to the type
        </Button>
        <Button size="sm" variant="outline" onClick={discard} disabled={!dirty || saving} className="gap-1.5 [&_svg]:size-3.5">
          <Undo2 /> Discard
        </Button>
      </div>
    </div>
  );
}
