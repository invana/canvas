/**
 * **Annotator — write on the data, with the assistant.** `<ExplorerApp>` opens in
 * Annotate mode on Valjean and the characters who share a scene with him, with the
 * Annotations panel on its list: yours, a colleague's, and the assistant's, each
 * assistant note carrying its source (*Answer 1*).
 *
 * | Do | Result |
 * |---|---|
 * | *Annotate* · *Highlight* · *Group* in the row | a note on a record, a highlight, a named group |
 * | a card on the board | select it for its format bar: colour, delete (yours only) |
 * | Legend · Pinned · the node card | the rest of the Explorer's rail, beside the annotations |
 *
 * The story is the host: it keeps the annotations in state.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useMemo, useState } from 'react';
import { useGraphCanvas } from '@invana/canvas-react';
import { ExplorerApp, useAnnotations, type Annotation, type AnnotationView } from '@invana/canvas-ui';
import { ANNOTATIONS, aroundValjean } from '../ExplorerApp/annotationFixtures';

const meta: Meta = { title: 'canvas-ui/apps/Showcase/Annotator', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

/** Opens the board in Annotate, on the annotations list — what a click would do. */
function OpenAnnotate() {
  const canvas = useGraphCanvas();
  const ctx = useAnnotations();
  useEffect(() => {
    const t = setTimeout(() => {
      void canvas.commands.run('app.mode', { value: 'annotate' });
      ctx.openPanel({ kind: 'list' });
    }, 50);
    return () => clearTimeout(t);
    // Once, on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}

export const Annotator: Story = {
  render: function Render() {
    const data = useMemo(aroundValjean, []);
    const [annotations, setAnnotations] = useState<Annotation[]>(ANNOTATIONS);
    const [view, setView] = useState<AnnotationView>({ density: 'full', hidden: {} });
    return (
      <div className="h-screen">
        <ExplorerApp
          data={data}
          defaultPanel="annotations"
          annotations={annotations}
          annotationActor={{ id: 'me', canWrite: true, canSaveView: true }}
          annotationView={view}
          onAnnotationViewChange={setView}
          onAnnotationCreate={(d) =>
            setAnnotations((l) => [...l, { ...d, id: `a${l.length + 1}`, author: { id: 'me', name: 'You', kind: 'person', initials: 'Y' }, meta: 'Just now' } as Annotation])
          }
          onAnnotationUpdate={(id, patch) => setAnnotations((l) => l.map((a) => (a.id === id ? { ...a, ...patch } : a)))}
          onAnnotationDelete={(id) => setAnnotations((l) => l.filter((a) => a.id !== id))}
        >
          <OpenAnnotate />
        </ExplorerApp>
      </div>
    );
  }
};
