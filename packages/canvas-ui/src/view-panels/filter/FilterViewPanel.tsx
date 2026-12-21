// FilterViewPanel — rules on node fields, and what happens to the nodes that
// don't match them.
//
// | Piece | Does |
// |---|---|
// | Rule rows | `type.field` · operator · value · ×. The field picker lists each node type's `data` keys as found in the graph (`filterFields`), or the host's `fields`; the operators follow the field's kind |
// | *Add rule* | a draft row, saved once it has a value — so a half-written rule never dims anything |
// | *Dim \| Hide* | `graph.filterMode`: the rest dimmed (the canonical `dimmed` state) or hidden (never a person's own hides) |
// | Status line | `graph.filterCount`: "6 of 10 match · the others dimmed" — of the nodes drawn apart from the filter |
//
// The filter is the graph layer's `filter` option, saved with the board; every
// change goes through `graph.filter` as one undoable `edit:filter:*` step. A
// rule's value is committed on Enter or when the field loses focus, so typing
// `40` is one undo step, not two. Picks (field, operator) commit at once.
//
// Like the other view panels it takes the live canvas as a prop; the Legend's
// type switches compose with it — a type hidden there leaves the count.

import { activeRules, filterFields, FILTER_OPS, NUMERIC_FILTER_OPS } from '@invana/graph';
import type { FilterField, FilterOp, FilterRule, FilterTypeFields, FilterValue, GraphCanvas, GraphFilter, GraphLayer } from '@invana/graph';
import { useCommandStates } from '@invana/canvas-react';
import { Input } from '@invana/forms';
import { Button, EmptyState, RichSelect, SegmentedControl, cn, type RichSelectOption } from '@invana/ui';
import { Plus, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

export interface FilterViewPanelProps {
  /** The live canvas (null until it is ready). */
  canvas: GraphCanvas | null;
  /** GraphLayer whose filter this edits. Default `'graph'`. */
  layerId?: string;
  /**
   * The fields the rule picker offers, per node type. Default: discovered from
   * the graph's node `data` (`filterFields`). A host that knows its model
   * passes it here, so a field no loaded node carries yet is still offered.
   */
  fields?: readonly FilterTypeFields[];
  className?: string;
}

/** How each operator reads in the panel. */
const OP_LABEL: Record<FilterOp, string> = {
  '=': '=',
  '!=': '≠',
  '>': '>',
  '>=': '≥',
  '<': '<',
  '<=': '≤',
  contains: 'contains',
  in: 'in',
};

/** The operators a field of `kind` offers. */
function opsFor(kind: FilterField['kind'] | undefined): readonly FilterOp[] {
  if (kind === 'number') return FILTER_OPS;
  if (kind === 'boolean') return ['=', '!='];
  return FILTER_OPS.filter((op) => !NUMERIC_FILTER_OPS.includes(op));
}

/** A field picker value: type and path, joined. */
const keyOf = (type: string | undefined, path: string): string => `${type ?? ''}\u0000${path}`;
const splitKey = (key: string): { type: string | undefined; path: string } => {
  const [type = '', path = ''] = key.split('\u0000');
  return { type: type === '' ? undefined : type, path };
};

/** `type.field`, or the bare field for a rule on every type. */
const fieldLabel = (type: string | undefined, path: string): string => (type ? `${type}.${path}` : path);

/** A typed value from what was typed, by the field's kind and the operator. */
function parseValue(text: string, op: FilterOp, kind: FilterField['kind'] | undefined): FilterValue {
  const t = text.trim();
  if (op === 'in') return t.split(',').map((s) => s.trim()).filter((s) => s !== '');
  if (kind === 'boolean') return t === 'true';
  if ((kind === 'number' || NUMERIC_FILTER_OPS.includes(op)) && t !== '' && Number.isFinite(Number(t))) return Number(t);
  return t;
}

/** A value as the text its input shows. */
const valueText = (value: FilterValue | undefined): string =>
  value === undefined ? '' : Array.isArray(value) ? value.join(', ') : String(value);

/** A fresh rule id, unique within the filter. */
function newRuleId(rules: readonly FilterRule[]): string {
  const ids = new Set(rules.map((r) => r.id));
  let n = rules.length + 1;
  while (ids.has(`r${n}`)) n += 1;
  return `r${n}`;
}

/** The layer's filter, with its defaults. */
function readFilter(layer: GraphLayer): Required<GraphFilter> {
  const f = layer.filter;
  return { mode: f?.mode ?? 'dim', match: f?.match ?? 'all', rules: f?.rules ?? [] };
}

/** Rules on node fields that dim or hide the nodes that do not match. */
export function FilterViewPanel({ canvas, layerId = 'graph', ...rest }: FilterViewPanelProps) {
  // The command hooks need a live canvas: until there is one (a region renders
  // before the engine is ready), say so instead of mounting them.
  const layer = canvas?.layers.get<GraphLayer>(layerId) ?? undefined;
  if (!canvas || !layer) return <EmptyState title="No graph here" description="A filter needs a graph layer." />;
  return <FilterBody canvas={canvas} layer={layer} layerId={layerId} {...rest} />;
}

interface FilterBodyProps extends Omit<FilterViewPanelProps, 'canvas'> {
  canvas: GraphCanvas;
  layer: GraphLayer;
  layerId: string;
}

/** The panel once the canvas and its graph layer exist. */
function FilterBody({ canvas, layer, layerId, fields: hostFields, className }: FilterBodyProps) {
  const args = { layerId };
  const { states, run } = useCommandStates(
    [
      { command: 'graph.filterMode', args },
      { command: 'graph.filterCount', args },
      { command: 'graph.filterClear', args },
    ],
    canvas,
  );
  const [modeState, countState, clearState] = states;

  // The filter as saved: re-read on every view change (an edit, an undo, an import).
  const [filter, setFilter] = useState(() => readFilter(layer));
  useEffect(() => {
    const read = () => setFilter(readFilter(layer));
    read();
    const offs = [canvas.store.view.subscribe(read), layer.events.on('filter:changed', read)];
    return () => {
      for (const off of offs) off();
    };
  }, [canvas, layer]);

  // The fields on offer: the host's, else the graph's, re-read once per frame of data changes.
  const [found, setFound] = useState<readonly FilterTypeFields[]>([]);
  useEffect(() => {
    if (hostFields) return;
    let frame = 0;
    const scan = (): void => {
      frame = 0;
      setFound(filterFields(layer.store.nodes()).filter((t) => t.type !== ''));
    };
    const schedule = (): void => {
      if (!frame) frame = requestAnimationFrame(scan);
    };
    scan();
    const off = layer.events.on('data:changed', schedule);
    return () => {
      off();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [layer, hostFields]);
  const fields = hostFields ?? found;

  const fieldIndex = useMemo(() => {
    const out = new Map<string, FilterField>();
    for (const t of fields) for (const f of t.fields) out.set(keyOf(t.type, f.path), f);
    return out;
  }, [fields]);
  const fieldOptions = useMemo<RichSelectOption[]>(
    () =>
      fields.flatMap((t) =>
        t.fields.map((f) => ({
          value: keyOf(t.type, f.path),
          label: fieldLabel(t.type, f.path),
          description: `${f.kind} · on ${f.count.toLocaleString()} of ${t.count.toLocaleString()}`,
        })),
      ),
    [fields],
  );

  // A rule being written: kept here until it has a value.
  const [draft, setDraft] = useState<FilterRule | null>(null);

  const write = (rules: readonly FilterRule[]): void => {
    run('graph.filter', { layerId, rules });
  };
  const patchRule = (id: string, patch: Partial<FilterRule>): void => {
    write(filter.rules.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };
  const removeRule = (id: string): void => write(filter.rules.filter((r) => r.id !== id));

  const addRule = (): void => {
    const first = fields[0];
    const field = first?.fields[0];
    setDraft({
      id: newRuleId(filter.rules),
      ...(first ? { type: first.type } : {}),
      field: field?.path ?? '',
      op: field?.kind === 'number' ? '>' : '=',
      value: '',
    });
  };
  const commitDraft = (rule: FilterRule): void => {
    setDraft(null);
    write([...filter.rules, rule]);
  };

  const count = countState?.value as string | null | undefined;
  const ruleCount = activeRules(filter).length;
  const mode = (modeState?.value as string | null | undefined) ?? filter.mode;

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <div className="flex items-center gap-2">
        <SegmentedControl
          size="sm"
          aria-label="What happens to the nodes that do not match"
          options={[
            { value: 'dim', label: 'Dim' },
            { value: 'hide', label: 'Hide' },
          ]}
          value={mode}
          onValueChange={(value) => run('graph.filterMode', { layerId, value })}
        />
        <div className="flex-1" />
        <Button variant="ghost" size="sm" disabled={!clearState?.enabled} onClick={() => run('graph.filterClear', args)}>
          Clear
        </Button>
      </div>

      {filter.rules.length === 0 && !draft ? (
        <EmptyState
          title="No rules"
          description="Add a rule on a field — routes > 40, iso = IE — to dim or hide the nodes that don't match."
          actions={
            <Button variant="outline" size="sm" onClick={addRule} disabled={fields.length === 0} className="gap-1.5 [&_svg]:size-3.5">
              <Plus /> Add rule
            </Button>
          }
        />
      ) : (
        <ul className="flex flex-col gap-1.5" aria-label="Rules">
          {filter.rules.map((rule) => (
            <RuleRow
              key={rule.id}
              rule={rule}
              field={fieldIndex.get(keyOf(rule.type, rule.field))}
              fieldOptions={fieldOptions}
              fieldIndex={fieldIndex}
              onChange={(patch) => patchRule(rule.id, patch)}
              onRemove={() => removeRule(rule.id)}
            />
          ))}
          {draft && (
            <RuleRow
              key={draft.id}
              rule={draft}
              draft
              field={fieldIndex.get(keyOf(draft.type, draft.field))}
              fieldOptions={fieldOptions}
              fieldIndex={fieldIndex}
              onChange={(patch) => {
                const next = { ...draft, ...patch };
                if ('value' in patch && valueText(next.value) !== '') commitDraft(next);
                else setDraft(next);
              }}
              onRemove={() => setDraft(null)}
            />
          )}
          <li>
            <Button variant="ghost" size="sm" onClick={addRule} disabled={!!draft || fields.length === 0} className="gap-1.5 [&_svg]:size-3.5">
              <Plus /> Add rule
            </Button>
          </li>
        </ul>
      )}

      <p className="text-muted-foreground text-xs" role="status">
        {ruleCount === 0 || count == null
          ? 'Every node shows.'
          : `${count} match · the others ${mode === 'hide' ? 'hidden' : 'dimmed'}`}
      </p>
    </div>
  );
}

interface RuleRowProps {
  rule: FilterRule;
  /** The rule's field as discovered, when it is. */
  field: FilterField | undefined;
  fieldOptions: RichSelectOption[];
  fieldIndex: ReadonlyMap<string, FilterField>;
  /** A rule not saved yet: its value input takes focus. */
  draft?: boolean;
  onChange: (patch: Partial<FilterRule>) => void;
  onRemove: () => void;
}

/** One rule: `type.field` · operator · value · ×. */
function RuleRow({ rule, field, fieldOptions, fieldIndex, draft, onChange, onRemove }: RuleRowProps) {
  const label = fieldLabel(rule.type, rule.field);
  const options = field || fieldOptions.some((o) => o.value === keyOf(rule.type, rule.field))
    ? fieldOptions
    : [{ value: keyOf(rule.type, rule.field), label, description: 'not in the graph' }, ...fieldOptions];
  const ops = opsFor(field?.kind);
  const [text, setText] = useState(() => valueText(rule.value));
  useEffect(() => setText(valueText(rule.value)), [rule.value]);

  const commitText = (): void => {
    if (text === valueText(rule.value)) return;
    onChange({ value: parseValue(text, rule.op, field?.kind) });
  };

  return (
    <li className="flex items-center gap-1">
      <RichSelect
        appearance="inline"
        options={options}
        value={keyOf(rule.type, rule.field)}
        onChange={(v) => {
          const { type, path } = splitKey(v as string);
          const next = fieldIndex.get(v as string);
          const nextOps = opsFor(next?.kind);
          onChange({
            ...(type ? { type } : { type: undefined }),
            field: path,
            ...(nextOps.includes(rule.op) ? {} : { op: nextOps[0]! }),
          });
        }}
        triggerAriaLabel="Field"
        renderValue={() => <span className="truncate font-mono text-xs">{label}</span>}
        className="min-w-0 flex-1 justify-start"
      />
      <RichSelect
        appearance="inline"
        options={ops.map((op) => ({ value: op, label: OP_LABEL[op] }))}
        value={rule.op}
        onChange={(v) => {
          const op = v as FilterOp;
          onChange({ op, value: parseValue(valueText(rule.value), op, field?.kind) });
        }}
        triggerAriaLabel="Operator"
        renderValue={() => <span className="font-mono text-xs">{OP_LABEL[rule.op]}</span>}
        className="shrink-0"
      />
      {field?.kind === 'boolean' ? (
        <RichSelect
          appearance="inline"
          options={[
            { value: 'true', label: 'true' },
            { value: 'false', label: 'false' },
          ]}
          value={valueText(rule.value)}
          placeholder="value"
          onChange={(v) => onChange({ value: v === 'true' })}
          triggerAriaLabel="Value"
          className="w-20 shrink-0"
        />
      ) : (
        <Input
          aria-label="Value"
          autoFocus={draft}
          value={text}
          placeholder={rule.op === 'in' ? 'a, b, c' : field?.values.slice(0, 2).join(', ') || 'value'}
          onChange={(e) => setText(e.target.value)}
          onBlur={commitText}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commitText();
            if (e.key === 'Escape') setText(valueText(rule.value));
          }}
          className="h-7 w-24 shrink-0 font-mono text-xs"
        />
      )}
      <Button variant="ghost" size="icon-xs" aria-label={draft ? 'Discard rule' : `Remove rule ${label}`} onClick={onRemove}>
        <X />
      </Button>
    </li>
  );
}
