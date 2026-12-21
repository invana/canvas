# Interface: TrackingCameraDriver

Moves the camera for [TrackingBehaviour](../classes/TrackingBehaviour.md)'s follow mode.

## Methods

### centerOn()

> **centerOn**(`x`, `y`): `void`

Centre the view on a world point, keeping the zoom. Called once per frame while following.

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

Subscribe to the user taking the camera back (a drag or pan gesture). Returns the unsubscribe.

#### Parameters

##### cb

() => `void`

#### Returns

() => `void`
