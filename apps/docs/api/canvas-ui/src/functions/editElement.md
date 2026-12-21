# Function: editElement()

> **editElement**(`canvas`, `target`, `opts?`): `void`

Open `target`'s editor in the canvas's Element panel: it becomes the
inspected element (`ClickInspectBehaviour`) and the panel draws its editor
instead of its read-only view. Opening the panel itself is the host's — a
board runs its panel command after this.

`isNew` is for an element just drawn (a drawing tool's `onNodeCreate` /
`onEdgeCreate`): its editor asks for the type first and will not apply
without one, and its *Cancel* takes the element off the board.

## Parameters

### canvas

`Canvas`

### target

`InspectTarget`

### opts?

#### inspectBehaviourId?

`string`

#### isNew?

`boolean`

## Returns

`void`
