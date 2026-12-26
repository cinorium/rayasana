"use client";

import React, { useMemo, useState } from "react";
import type { ClientConfig } from "@/types/platform";
import { ESTIMATORS, defaultValues, type EstimatorSlug } from "@/lib/estimators/definitions";
import type { EstimatorDefinition, EstimatorField } from "@/lib/estimators/types";
import { FormSection, NumberField, SelectField } from "@/components/engine/FormControls";
import { BreakdownDonut, KpiMetricCard } from "@/components/engine/ResultsVisuals";
import { ProductShell } from "@/components/engine/ProductShell";
import { LeadCapture } from "./LeadCapture";

const SLICE_COLORS = ["var(--ray-primary)", "var(--ray-accent)", "var(--ray-highlight)", "#8E7BB0", "#D9A441"];

export function EstimatorTool({ slug, client }: { slug: EstimatorSlug; client: ClientConfig }) {
  const def: EstimatorDefinition = ESTIMATORS[slug];
  const initial = useMemo(() => defaultValues(def, client.defaults), [def, client]);
  const [values, setValues] = useState(initial);
  const result = useMemo(() => def.compute(values), [def, values]);

  const set = (key: string, value: number | string | boolean) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  // A licensed client's price book is fixed; visitors only describe their project.
  const fields = def.fields.filter((f) => !(client.licensed && f.group === "Your pricing"));
  const groups = Array.from(new Set(fields.map((f) => f.group)));

  const renderField = (f: EstimatorField) => {
    if (f.type === "select") {
      return (
        <SelectField
          key={f.key}
          label={f.label}
          value={String(values[f.key])}
          options={f.options ?? []}
          onChange={(v) => set(f.key, v)}
        />
      );
    }
    if (f.type === "toggle") {
      return (
        <label key={f.key} className="flex items-center gap-2.5 self-end py-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={Boolean(values[f.key])}
            onChange={(e) => set(f.key, e.target.checked)}
            className="h-4 w-4 accent-[var(--ray-accent)]"
          />
          {f.label}
        </label>
      );
    }
    return (
      <NumberField
        key={f.key}
        label={f.label}
        prefix={f.prefix}
        suffix={f.suffix}
        value={Number(values[f.key])}
        min={f.min}
        max={f.max}
        step={f.step}
        onChange={(v) => set(f.key, v)}
      />
    );
  };

  const summary = [
    `${def.title}: ${result.headline}`,
    ...result.stats.map((s) => `${s.label}: ${s.value}`),
    ...fields
      .filter((f) => f.group !== "Your pricing")
      .map((f) => `${f.label}: ${String(values[f.key])}${f.suffix ? ` ${f.suffix}` : ""}`),
  ].join("\n");

  return (
    <>
      <ProductShell
        client={client}
        title={def.title}
        subtitle={def.subtitle}
        disclaimer={def.disclaimer}
        onReset={() => setValues(initial)}
        inputsPanel={
          <div className="space-y-6">
            {groups.map((group) => (
              <FormSection
                key={group}
                title={group === "Your pricing" ? "Sample pricing (editable)" : group}
              >
                {fields.filter((f) => f.group === group).map(renderField)}
              </FormSection>
            ))}
          </div>
        }
        resultsPanel={
          <div className="space-y-6" aria-live="polite">
            <KpiMetricCard
              highlight
              label={result.headlineLabel}
              value={result.headline}
              sublabel={result.sublabel}
            />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {result.stats.map((s) => (
                <KpiMetricCard key={s.label} label={s.label} value={s.value} />
              ))}
            </div>
            <BreakdownDonut
              slices={result.breakdown.map((b, i) => ({ ...b, color: SLICE_COLORS[i % SLICE_COLORS.length] }))}
              centerLabel="Total"
              centerValue={`$${Math.round(result.breakdown.reduce((a, b) => a + b.value, 0)).toLocaleString("en-US")}`}
            />
          </div>
        }
      />
      <LeadCapture tool={slug} client={client} summary={summary} />
    </>
  );
}
