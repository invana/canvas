# Function: useElementPanel()

> **useElementPanel**(`canvas`, `options?`): [`ElementPanelState`](../interfaces/ElementPanelState.md)

The Element panel's state and acts, for a host's panel bar:

```tsx
const el = useElementPanel(canvas);
<PanelContent header="Element" headerActions={[
  { id: 'focus', label: 'Focus', icon: <Crosshair />, onClick: el.focus },
  ...(mode === 'edit' && !el.editing ? [{ id: 'edit', label: 'Edit', icon: <Pencil />, onClick: el.edit }] : []),
]}>
  <ElementViewPanel canvas={canvas} editable={mode === 'edit'} inlineActions={false} />
</PanelContent>
```

## Parameters

### canvas

`Canvas`

### options?

[`UseElementPanelOptions`](../interfaces/UseElementPanelOptions.md) = `{}`

## Returns

[`ElementPanelState`](../interfaces/ElementPanelState.md)
