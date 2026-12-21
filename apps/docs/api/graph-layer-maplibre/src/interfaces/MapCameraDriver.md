# Interface: MapCameraDriver

How a follow camera moves the map — structurally the `TrackingCameraDriver` of
`@invana/graph`, declared here so this package needs no dependency on it.

## Methods

### centerOn()

> **centerOn**(`x`, `y`): `void`

Centre the map on a world point, keeping the zoom.

#### Parameters

##### x

`number`

##### y

`number`

#### Returns

`void`

***

### onUserGesture()

> **onUserGesture**(`cb`): () => `void`

Subscribe to the user taking the map back (pressing on it). Returns the unsubscribe.

#### Parameters

##### cb

() => `void`

#### Returns

() => `void`
