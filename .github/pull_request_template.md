<!-- Fill every section; write "n/a — why" instead of deleting one. Standard: the invana-sdlc `pr-authoring` skill.
     Title: a conventional commit (`feat(canvas-ui): …`) — squash merges make it the commit on main and the release notes. -->

## Summary

<!-- One or two lines: what this PR does and why. Stacked? Say the merge order first ("Merge #N first"). -->

## Design doc

<!-- The RFC this lands (docs/rfcs/{feat,fix}/…, rule 15) and its rows, e.g. "rows F1–F3". A design-plan
doc if it scopes the landing. "n/a — trivial mechanical edit" when rule 15 doesn't apply. -->

## Changes by package

| Package | Change |
|---|---|
| `@invana/…` |  |

## Public API

<!-- Changes to api/*.surface.txt (pnpm check-api-surface): exports added / removed / renamed.
A removal or rename is breaking: mark the title `!` and add a BREAKING CHANGE footer with the migration. -->

## Impact / dependencies

<!-- Who could break: dependent packages in this repo (layering in CLAUDE.md), Studio (invana) and the
design-kit Storybook, serialised state (view definition, FreeformStructure JSON), stories, docs. -->

## Rules this PR touches

- [ ] Boundaries hold (`pnpm check-boundaries`: renderer, state, core purity)
- [ ] Every new component / layer / behaviour / layout / hook has its own story (rule 11) — list them
- [ ] Every new behaviour / layer / layout ships its settings editor and `kind` (rule 12)
- [ ] No hand-rolled CSS in React UI (rule 13)
- [ ] TSDoc on new public API (rule 9)

## Verification

- [ ] `pnpm check-types`
- [ ] `pnpm lint` (incl. boundaries, API surface, node-import, type-icons)
- [ ] Tests for the packages touched (none in `packages/canvas`, rule 10)
- [ ] Stories opened in Storybook (which)

## Not in this PR

<!-- Follow-ups and known gaps. -->
