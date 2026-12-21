# Type Alias: ThemeMode

> **ThemeMode** = `"system"` \| `"document"` \| `"light"` \| `"dark"`

Mode selector.

- `'system'` — follows `prefers-color-scheme` (the OS appearance setting).
- `'document'` — follows the **host page**: the `data-theme` attribute (or a
  `light`/`dark` class) on `<html>`, which is what design-kit theme switchers
  write. Use it when the canvas should track an app-level theme picker rather
  than the OS — and the family travels too, not just the light/dark kind.
- `'light'` / `'dark'` — pin the kind, ignoring both.
