/**
 * Types for the CreateNodeBehaviour editor.
 *
 * Engine-agnostic by design: `@invana/graph` (where `CreateNodeBehaviour` and
 * its options live) is **not** imported for values — canvas-ui mirrors the
 * editable option shape here as {@link CreateNodeOptions}, a plain serialisable
 * patch the consumer applies via `setOptions`. The mirror is structural, not
 * derived; keep it in sync with `CreateNodeBehaviourOptions` by hand.
 */

/**
 * The serialisable subset of `CreateNodeBehaviourOptions` this editor produces.
 *
 * `CreateNodeBehaviour`'s own options are `throughGroups` and `throughTypes`; its `createNode` /
 * `onNodeCreate` **callbacks** are out of scope (not serialisable) and the base
 * `targetLayerId` / `enabled` / `shortcuts` are owned by the host. The base
 * `modes` gate is what ties it to the modeller's Add tool.
 */
export interface CreateNodeOptions {
  /** A click on an expanded group frame places the node inside it. Default `false`. */
  throughGroups?: boolean;
  /** Node types a click places a node on, as if a frame (an empty model's frame). Default `[]`. */
  throughTypes?: string[];
  /** Interaction modes the behaviour is live in (`BehaviourOptions.modes`); `undefined` = every mode. */
  modes?: string[];
}

/** Flat form-field shape, mirroring {@link CreateNodeOptions}. */
export interface CreateNodeFields {
  /** Mirrors {@link CreateNodeOptions.throughGroups}. */
  throughGroups?: boolean;
  /** {@link CreateNodeOptions.throughTypes} as comma-separated text — the form generator has no list field. */
  throughTypes?: string;
  /** Ticked modes; empty = every mode. */
  modes?: string[];
}

/**
 * react-hook-form state shape. `<ObjectField name="options" …>` registers each
 * leaf under `options.<field>`, so the form's values nest under an `options` key.
 */
export interface CreateNodeFormState {
  options: CreateNodeFields;
}
