import { useEffect, useMemo, useRef, useState } from 'react';
import type { ToolbarItemSpec, ToolbarSpec } from '@invana/canvas';
import { FormField } from '@invana/forms';
import { Alert, AlertDescription, Badge, Button, cn } from '@invana/ui';
import { Plus, Trash2 } from 'lucide-react';
import { FormProvider, useForm, useWatch, type Control, type FieldValues } from 'react-hook-form';

import { ACTIVE_CLASS } from '../../components/styles';
import { ToolbarItemsField } from './ToolbarItemsField';
import { toolbarFields, type ToolbarItemChoices } from './fields';
import { formToPanel, itemToForm, newPanelSpec, panelToForm } from './mapping';
import type { ToolbarFormError, ToolbarFormState } from './types';

export interface ToolbarsEditorPanelProps extends ToolbarItemChoices {
  /** The panels to edit, keyed by id (`definition.toolbars`). */
  panels: Readonly<Record<string, ToolbarSpec>>;
  /**
   * Named item lists the "Insert preset" picker appends from — typically the
   * `*_TOOLBAR_ITEMS` presets. Omit to hide the picker.
   */
  presets?: Readonly<Record<string, readonly ToolbarItemSpec[]>>;
  /**
   * Called with a `toolbars` patch: a spec replaces that panel whole,
   * `null` removes it. Fired by Apply (the edited panel), New panel and Remove.
   */
  onSubmit: (patch: Record<string, ToolbarSpec | null>) => void;
  /** Submit button label. Default `'Apply'`. */
  submitLabel?: string;
  className?: string;
}

/** The first `panel-N` id not in `ids`. */
function nextPanelId(ids: readonly string[]): string {
  let n = ids.length + 1;
  while (ids.includes(`panel-${n}`)) n++;
  return `panel-${n}`;
}

/** The form for one panel — remounted (by `key`) when the selection changes. */
function ToolbarForm({
  spec,
  choices,
  presets,
  submitLabel,
  onApply,
}: {
  spec: ToolbarSpec;
  choices: ToolbarItemChoices;
  presets?: Readonly<Record<string, readonly ToolbarItemSpec[]>>;
  submitLabel: string;
  onApply: (spec: ToolbarSpec) => void;
}) {
  const descriptors = choices.commandArgs;
  const widgetDescriptors = choices.widgetOptions;
  const form = useForm<ToolbarFormState>({ defaultValues: panelToForm(spec, descriptors, widgetDescriptors) });
  const { control, getValues, setValue, setError, clearErrors } = form;
  const positionMode = useWatch({ control, name: 'panel.positionMode' });
  const region = useWatch({ control, name: 'panel.region' });
  // Moving a toolbar between the canvas and the header / footer takes that
  // surface's card default (on over the canvas, off in a row).
  const onCanvas = (r: string | undefined) => !r?.startsWith('header-') && !r?.startsWith('footer-');
  const lastRegion = useRef(region);
  useEffect(() => {
    const from = lastRegion.current;
    lastRegion.current = region;
    if (onCanvas(from) !== onCanvas(region)) setValue('panel.surface', onCanvas(region) ? 'card' : 'none');
  }, [region, setValue]);
  const [errors, setErrors] = useState<ToolbarFormError[]>([]);

  // The preset picker is its own tiny form: its value isn't part of the panel.
  const presetForm = useForm<{ pick: { preset: string } }>({
    defaultValues: { pick: { preset: Object.keys(presets ?? {})[0] ?? '' } },
  });
  const presetFields = useMemo(
    () => [
      {
        name: 'preset',
        type: 'select' as const,
        label: 'Insert preset',
        options: Object.keys(presets ?? {}).map((k) => ({ label: k, value: k })),
      },
    ],
    [presets],
  );

  const insertPreset = () => {
    const items = presets?.[presetForm.getValues('pick.preset')];
    if (!items) return;
    setValue('items', [...getValues('items'), ...items.map((item) => itemToForm(item, descriptors, widgetDescriptors))], {
      shouldDirty: true,
    });
  };

  const apply = () => {
    const { spec: next, errors: found } = formToPanel(getValues(), descriptors, widgetDescriptors);
    setErrors(found);
    // Mark each bad value on its own field too, not only in the summary.
    clearErrors();
    for (const e of found) {
      const path = e.item === null ? `panel.${e.field}` : `items.${e.item}.${e.field}`;
      setError(path as Parameters<typeof setError>[0], { type: 'validate', message: e.message });
    }
    if (found.length === 0) onApply(next);
  };

  // RHF's typed `Control` isn't assignable to ObjectField's `Control<FieldValues>`.
  const c = control as unknown as Control<FieldValues>;

  return (
    <FormProvider {...form}>
      <div className="flex flex-col gap-4">
        <FormField.ObjectField control={c} columns={2} labelPosition="top" name="panel" fields={toolbarFields(positionMode, region)} />

        <ToolbarItemsField control={control} choices={choices} />

        {presets && Object.keys(presets).length > 0 && (
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <FormField.ObjectField
                control={presetForm.control as unknown as Control<FieldValues>}
                columns={1}
                labelPosition="top"
                name="pick"
                fields={presetFields}
              />
            </div>
            <Button type="button" variant="outline" size="sm" onClick={insertPreset}>
              Insert
            </Button>
          </div>
        )}

        {errors.length > 0 && (
          <Alert variant="destructive">
            <AlertDescription>
              {errors.map((e) => (
                <div key={`${e.item}-${e.field}`}>
                  {e.item === null ? 'Panel' : `Item ${e.item + 1}`} · {e.field}: {e.message}
                </div>
              ))}
            </AlertDescription>
          </Alert>
        )}

        <div className="flex justify-end">
          <Button type="button" onClick={apply}>
            {submitLabel}
          </Button>
        </div>
      </div>
    </FormProvider>
  );
}

/**
 * Controlled editor for a canvas's **toolbars** (`definition.toolbars`):
 * pick a panel, edit its position / flow / chrome and its items, then Apply.
 * New panel and Remove act immediately. Pure form — no engine: the pickers are
 * fed the registered names by props, and every change comes back through
 * `onSubmit` as a `toolbars` patch for the host to apply
 * (`canvas.update({ toolbars: patch })`). `ToolbarsEditor` is the
 * connected wrapper that does exactly that.
 *
 * A command's args get a field per key its descriptor (`commandArgs`) names —
 * layer / behaviour / layout ids as pickers over `layers` / `behaviours` /
 * `layouts` — and the rest as JSON. A widget's options work the same way over
 * its descriptor (`widgetOptions`), and a picker's static options are rows. A bad value is marked
 * on its field and listed, and nothing is submitted. Slot items (runtime React content) are shown but
 * not editable, and survive every round-trip; so do command / icon / widget
 * names this canvas doesn't register.
 */
export function ToolbarsEditorPanel({
  panels,
  commands,
  icons,
  widgets,
  widgetOptions,
  commandArgs,
  layers,
  behaviours,
  layouts,
  presets,
  onSubmit,
  submitLabel = 'Apply',
  className,
}: ToolbarsEditorPanelProps) {
  const ids = Object.keys(panels);
  const [picked, setPicked] = useState<string | null>(null);
  const selected = picked !== null && picked in panels ? picked : (ids[0] ?? null);
  const choices = useMemo<ToolbarItemChoices>(
    () => ({
      // `name#…` commands are private to one mounted component — not for saving.
      commands: commands.filter((n) => !n.includes('#')).sort(),
      icons: [...icons].sort(),
      widgets: [...widgets].sort(),
      ...(widgetOptions ? { widgetOptions } : {}),
      ...(commandArgs ? { commandArgs } : {}),
      ...(layers ? { layers: [...layers].sort() } : {}),
      ...(behaviours ? { behaviours: [...behaviours].sort() } : {}),
      ...(layouts ? { layouts: [...layouts].sort() } : {}),
    }),
    [commands, icons, widgets, widgetOptions, commandArgs, layers, behaviours, layouts],
  );
  // Descriptors arrive as commands register: a form seeded without one must re-seed.
  const described = useMemo(() => Object.keys(commandArgs ?? {}).sort().join(','), [commandArgs]);

  const addPanel = () => {
    const id = nextPanelId(ids);
    onSubmit({ [id]: newPanelSpec() });
    setPicked(id);
  };

  return (
    <div className={cn('flex flex-col gap-4 p-4', className)}>
      <div className="flex flex-wrap items-center gap-1">
        {ids.map((id) => (
          <Button
            key={id}
            type="button"
            variant="ghost"
            size="sm"
            className={cn(id === selected && ACTIVE_CLASS)}
            onClick={() => setPicked(id)}
          >
            {id}
            {panels[id]!.visible === false && (
              <Badge variant="outline" className="ml-1 px-1 py-0 text-[10px]">
                hidden
              </Badge>
            )}
          </Button>
        ))}
        <Button type="button" variant="outline" size="sm" onClick={addPanel}>
          <Plus className="size-4" /> New panel
        </Button>
      </div>

      {selected === null ? (
        <p className="text-base italic text-muted-foreground">No toolbars on this canvas.</p>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <span className="text-base font-semibold">{selected}</span>
            <Button type="button" variant="ghost" size="sm" onClick={() => onSubmit({ [selected]: null })} aria-label="Remove panel">
              <Trash2 className="size-4" /> Remove
            </Button>
          </div>
          <ToolbarForm
            // Remount per panel, and when the stored spec changes underneath.
            key={`${selected}:${described}:${JSON.stringify(panels[selected])}`}
            spec={panels[selected]!}
            choices={choices}
            {...(presets ? { presets } : {})}
            submitLabel={submitLabel}
            onApply={(spec) => onSubmit({ [selected]: spec })}
          />
        </>
      )}
    </div>
  );
}
