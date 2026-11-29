import { defineCanvasApp } from '@invana/canvas-ui';

/**
 * A small app made only of defaults: floating, a top-left bar, three panels on
 * the rail, Legend open. The `DefineCanvasApp` stories build on it.
 */
export const DemoApp = defineCanvasApp({
  id: 'demo',
  app: {
    layout: 'floating',
    regions: {
      'top-left': { surface: 'hairline', items: ['layout', 'run-layout', { type: 'divider', key: 'd' }, 'select-mode', 'fit'] },
    },
    panels: [
      { id: 'legend', component: 'legend', title: 'Legend', icon: 'legend' },
      { id: 'styling', component: 'styling', title: 'Styling', icon: 'palette' },
      { id: 'history', component: 'history', title: 'Canvas history', icon: 'history' },
    ],
    defaultPanel: 'legend',
  },
});

/** An app that extends `DemoApp`: framed, History gone, Export added before Styling. */
export const TriageApp = defineCanvasApp({
  id: 'triage',
  extends: DemoApp,
  app: {
    layout: 'framed',
    panels: [
      { id: 'history', hidden: true },
      { id: 'export', component: 'export', title: 'Export', icon: 'download', before: 'styling' },
    ],
  },
});
