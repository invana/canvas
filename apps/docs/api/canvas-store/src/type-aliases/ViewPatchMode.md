# Type Alias: ViewPatchMode

> **ViewPatchMode** = `"undoable"` \| `"record"` \| `"skip"`

How the log treats one view-store patch:

- `'undoable'` — recorded; plain undo / redo applies it (a Studio `edit:*`).
- `'record'` — recorded, but plain undo steps over it (selection, focus). A
  `revertTo` / `replayTo` still applies it, so a playbook step keeps its view.
- `'skip'` — not recorded (camera frames, hover, layout progress, programmatic
  config).
