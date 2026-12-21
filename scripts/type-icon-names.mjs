/**
 * The type icon set, pinned: the product spec's **Set** row of `ontology_type_icons` in
 * `model/spec.md`, in its order. The spec lives in the product-docs repo, which CI does not
 * check out, so canvas keeps this one copy: `generate-type-icons.mjs` draws these, and
 * `check-type-icons.mjs` holds the generated set (and the spec, when a product-docs checkout
 * sits beside this repo) to it. The engine pins the same list in
 * `engine/tests/backend/ontology/test_type_icons.py`; changing the set changes all three.
 */
export const TYPE_ICON_NAMES = [
  'plane', 'route', 'map-pin', 'globe', 'flag', 'building', 'building-2', 'landmark', 'house', 'store', 'factory',
  'warehouse', 'user', 'users', 'briefcase', 'newspaper', 'megaphone', 'message-square', 'mail', 'phone', 'hash',
  'tag', 'file-text', 'book', 'calendar', 'handshake', 'badge-dollar-sign', 'wallet', 'credit-card', 'shopping-cart',
  'package', 'truck', 'ship', 'database', 'server', 'network', 'shield', 'heart-pulse', 'graduation-cap', 'cpu', 'key',
];

/** What a type with no icon draws; never in the set. */
export const TYPE_ICON_FALLBACK = 'hexagon';
