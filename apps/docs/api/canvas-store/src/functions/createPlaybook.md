# Function: createPlaybook()

> **createPlaybook**\<`S`\>(`log`, `env`, `opts?`): [`Playbook`](../../../canvas/src/interfaces/Playbook.md)\<`S`\>

`canvas.playbook` — the **script** (RFC
`feat-2026-09-28-an-analysis-cannot-be-recorded-or-replayed`, G8 / F13): a
list of JSON [StepSpec](../../../canvas/src/interfaces/StepSpec.md)s and a position.

- **`addStep` only appends** (D-8); the canvas does not change until a step
  is moved to.
- **`next` plays** the following step: validates it (a bad step writes
  nothing and throws [PlaybookStepError](../classes/PlaybookStepError.md)), writes its `data`,
  `settings` and `view` as **one** log entry carrying the step's `stepId`,
  `title` and `actor`, then runs its `do` verbs in order (each awaited) and
  waits for the canvas to settle. A step already played and then stepped
  back over is **replayed** from its recorded entries rather than re-run —
  unless a change made meanwhile cut those entries off, in which case it is
  played afresh.
- **`previous` reverts** the current step: every entry recorded since the
  step started is taken back, view intent included.
- **`goTo`** moves step by step to any step.

Moves are serialised: a `next` called while one is still settling waits for
it. History is untouched as a model: the playbook only calls the ordinary
canvas methods and the log's `revertTo` / `replayTo`.

## Type Parameters

### S

`S` = `Record`\<`string`, `unknown`\>

## Parameters

### log

[`OperationLog`](../../../canvas/src/interfaces/OperationLog.md)

### env

[`PlaybookEnv`](../interfaces/PlaybookEnv.md)\<`S`\>

### opts?

[`PlaybookOptions`](../interfaces/PlaybookOptions.md)\<`S`\> = `{}`

## Returns

[`Playbook`](../../../canvas/src/interfaces/Playbook.md)\<`S`\>
