# Type Alias: CanonicalStateName

> **CanonicalStateName** = `"hovered"` \| `"selected"` \| `"highlighted"` \| `"dimmed"` \| `"disabled"` \| `"proposed"` \| `"staged"` \| `"added"` \| `"drift"` \| `"collapsed"` \| `"pinned"`

/**
 * Canonical interaction-state names with sensible defaults baked into the
 * GraphLayer's resolver. State styling lives on the layer-level
 * [NodeOption.state](../interfaces/NodeOption.md#state) / per-node `GraphNode.state` catalogue —
 * `default` is intentionally absent (it's the absence of any active state,
 * not a state itself).
 *
 * The state-config map is open-keyed: consumers can declare additional
 * named states (e.g. `'pinned'`, `'flagged'`, `'error'`, `'focused'`)
 * directly on `options.node.state` / `node.state` with the same shape —
 * they compose via the same merge rules. The canonical set below is
 * deliberately small; reach for it only when the named driver applies.
 *
 * ### Driver → state map
 *
 * Each canonical state has a distinct *driver* (what causes the state to
 * be written) and *lifetime* (when it clears). The visual treatments
 * overlap (most are stroke rings of various colours), but the semantics
 * do not — a single node can carry several states simultaneously (e.g.
 * `selected + hover`) and a behaviour should only write the states it
 * owns.
 *
 * | State         | Driver                                    | Lifetime                          | Cardinality       |
 * | ------------- | ----------------------------------------- | --------------------------------- | ----------------- |
 * | `hovered`     | Mouse / touch pointer-over                | Transient — clears on pointer-out | ≤ 1 per layer     |
 * | `selected`    | Click / lasso / brush — user's chosen set | Sticky until explicitly cleared   | 0–N per layer     |
 * | `highlighted` | 1-hop neighbours of the hovered / selected | Transient — clears with the driver | 0–N per layer    |
 * | `dimmed`      | Complement of the focal-emphasis set      | Transient — clears with the driver | 0–N per layer    |
 * | `disabled`    | Data flag — "not interactive"             | Sticky — owned by the data feed   | 0–N per layer     |
 * | `proposed`    | The assistant suggests the element        | Sticky until accepted or rejected | 0–N per layer     |
 * | `staged`      | The element is in the draft               | Sticky until saved or reverted    | 0–N per layer     |
 * | `added`       | Expand brought the element in             | Transient — the host clears it    | 0–N per layer     |
 * | `drift`       | The host marks the element as drifted     | Sticky — owned by the host        | 0–N per layer     |
 *
 * ### Sticky chosen set — `selected`
 *
 * `selected` is the click / lasso / brush state — what the user *chose*.
 * Persists until explicitly deselected. **Multi-select doesn't need its
 * own state**: it's just the same `selected` state applied to every
 * member of `selectedIds: Set<string>`. One node selected → one ring;
 * ten nodes selected → ten rings.
 *
 * `selected` can co-exist with `hovered` — clicking a node doesn't stop
 * it from being hovered.
 *
 * ### Focal-emphasis flow — `highlighted` + `dimmed`
 *
 * Written together by a focal-emphasis behaviour (typically driven by
 * hover or selection). When the user hovers / selects a node:
 * - its 1-hop neighbours go `highlighted` — *supporting cast*,
 * - everyone else goes `dimmed` — *pushed back so the focal set pops*.
 *
 * Both clear together when emphasis ends. Drop the pair if the product
 * never needs the "fade everyone except the focal subgraph" interaction.
 *
 * ### Data-driven — `disabled`
 *
 * Sticky and owned by the data feed (not by an interaction behaviour).
 * `disabled` means "this node isn't interactive". Visually overlaps
 * `dimmed` but they're semantically distinct:
 * - `dimmed` says *"you're focusing elsewhere"* (transient, behaviour).
 * - `disabled` says *"you can't interact with me"* (sticky, data).
 * Conflating them would couple interaction code to data code — keep them
 * separate even if the visual treatment is similar.
 *
 * **Today `disabled` is a visual state only — nothing enforces it.** Naming
 * it in `states[]` applies whatever `state.disabled` overlay you author and
 * nothing more: the node stays pickable, hoverable and selectable. No
 * behaviour consults it, and no picking path filters on it. To actually stop
 * interaction, exclude the node's `type` on the behaviours that shouldn't
 * respond to it (`excludeNodeTypes` on `HoverActivateBehaviour` /
 * `ClickSelectBehaviour`), or veto it with their `enable` predicate. Making
 * this state load-bearing would mean routing it through the same behaviours —
 * a change worth its own RFC, not an assumption to build on.
