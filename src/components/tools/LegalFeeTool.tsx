"use client";

import React, { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { ClientConfig } from "@/types/platform";
import {
  calculateLegalFee,
  LEGAL_SERVICE_PRESETS,
  type LegalBillingMethod,
  type LegalFeeInput,
} from "@/lib/calculators/legal-fee";
import { formatCurrency } from "@/lib/format";
import { FormSection, NumberField, SelectField } from "@/components/engine/FormControls";
import { BreakdownDonut, KpiMetricCard } from "@/components/engine/ResultsVisuals";
import { ProductShell } from "@/components/engine/ProductShell";

function buildDefaultLegal(client: ClientConfig): LegalFeeInput {
  const firstPreset = LEGAL_SERVICE_PRESETS[0];
  return {
    billingMethod: firstPreset.defaultMethod,
    fixedFeeAmount: firstPreset.defaultFixedFee,
    attorneyHourlyRate: Number(client.defaults?.attorneyRate ?? 375),
    attorneyHours: firstPreset.defaultAttorneyHours,
    staffHourlyRate: Number(client.defaults?.staffRate ?? 150),
    staffHours: firstPreset.defaultStaffHours,
    expenses: [{ id: "exp-1", label: "State Filing & Recording Fees", amount: firstPreset.defaultExpenses }],
    retainerAmount: Number(client.defaults?.retainerAmount ?? 1500),
  };
}

export function LegalFeeTool({ client }: { client: ClientConfig }) {
  const initial = useMemo(() => buildDefaultLegal(client), [client]);
  const [selectedPresetId, setSelectedPresetId] = useState(LEGAL_SERVICE_PRESETS[0].id);
  const [input, setInput] = useState<LegalFeeInput>(initial);

  const result = useMemo(() => calculateLegalFee(input), [input]);

  const handlePresetChange = (presetId: string) => {
    setSelectedPresetId(presetId);
    const preset = LEGAL_SERVICE_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setInput((prev) => ({
      ...prev,
      billingMethod: preset.defaultMethod,
      fixedFeeAmount: preset.defaultFixedFee,
      attorneyHours: preset.defaultAttorneyHours,
      staffHours: preset.defaultStaffHours,
      expenses: [{ id: "exp-1", label: "Estimated Filing & Administrative Costs", amount: preset.defaultExpenses }],
    }));
  };

  const addExpense = () => {
    setInput((prev) => ({
      ...prev,
      expenses: [
        ...prev.expenses,
        { id: `exp-${Date.now()}`, label: "Court / Third-Party Disbursement", amount: 100 },
      ],
    }));
  };

  const removeExpense = (id: string) => {
    setInput((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((e) => e.id !== id),
    }));
  };

  const inputsPanel = (
    <div className="space-y-6">
      <FormSection title="Matter & Billing Structure">
        <div className="sm:col-span-2">
          <SelectField
            label="Service Category"
            value={selectedPresetId}
            onChange={handlePresetChange}
            options={LEGAL_SERVICE_PRESETS.map((p) => ({ label: p.label, value: p.id }))}
          />
        </div>
        <div className="sm:col-span-2">
          <SelectField
            label="Billing Method"
            value={input.billingMethod}
            onChange={(v) => setInput((p) => ({ ...p, billingMethod: v as LegalBillingMethod }))}
            options={[
              { label: "Hourly Billing", value: "hourly" },
              { label: "Fixed / Flat Fee", value: "fixed" },
              { label: "Hybrid (Fixed Scope + Hourly)", value: "hybrid" },
            ]}
          />
        </div>

        {(input.billingMethod === "fixed" || input.billingMethod === "hybrid") && (
          <div className="sm:col-span-2">
            <NumberField
              label={input.billingMethod === "hybrid" ? "Base Fixed Fee" : "Fixed Fee Amount"}
              prefix="$"
              value={input.fixedFeeAmount}
              min={0}
              step={100}
              onChange={(v) => setInput((p) => ({ ...p, fixedFeeAmount: v }))}
            />
          </div>
        )}

        {(input.billingMethod === "hourly" || input.billingMethod === "hybrid") && (
          <>
            <NumberField
              label="Attorney Rate ($/hr)"
              prefix="$"
              value={input.attorneyHourlyRate}
              min={0}
              step={25}
              onChange={(v) => setInput((p) => ({ ...p, attorneyHourlyRate: v }))}
            />
            <NumberField
              label="Estimated Attorney Hours"
              suffix="hrs"
              value={input.attorneyHours}
              min={0}
              step={0.5}
              onChange={(v) => setInput((p) => ({ ...p, attorneyHours: v }))}
            />
            <NumberField
              label="Staff / Paralegal Rate"
              prefix="$"
              value={input.staffHourlyRate}
              min={0}
              step={15}
              onChange={(v) => setInput((p) => ({ ...p, staffHourlyRate: v }))}
            />
            <NumberField
              label="Estimated Staff Hours"
              suffix="hrs"
              value={input.staffHours}
              min={0}
              step={0.5}
              onChange={(v) => setInput((p) => ({ ...p, staffHours: v }))}
            />
          </>
        )}
      </FormSection>

      {client.features.enableRetainerAndExpenses !== false && (
        <div className="space-y-4">
          <NumberField
            label="Initial Client Retainer"
            prefix="$"
            value={input.retainerAmount}
            min={0}
            step={250}
            onChange={(v) => setInput((p) => ({ ...p, retainerAmount: v }))}
          />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ray-text-muted)" }}>
                Itemized Expenses & Disbursements
              </span>
              <button
                type="button"
                onClick={addExpense}
                className="inline-flex items-center gap-1 text-xs font-semibold cursor-pointer"
                style={{ color: "var(--ray-primary)" }}
              >
                <Plus className="w-3.5 h-3.5" /> Add Expense
              </button>
            </div>
            {input.expenses.map((exp) => (
              <div key={exp.id} className="grid grid-cols-12 gap-2 items-center">
                <input
                  type="text"
                  value={exp.label}
                  aria-label="Expense description"
                  onChange={(e) =>
                    setInput((p) => ({
                      ...p,
                      expenses: p.expenses.map((x) =>
                        x.id === exp.id ? { ...x, label: e.target.value } : x
                      ),
                    }))
                  }
                  className="col-span-7 border px-2.5 py-1.5 text-xs rounded"
                  style={{ borderColor: "var(--ray-border)", backgroundColor: "var(--ray-surface-card)" }}
                />
                <input
                  type="number"
                  min={0}
                  step={25}
                  value={exp.amount}
                  aria-label="Expense amount"
                  onChange={(e) =>
                    setInput((p) => ({
                      ...p,
                      expenses: p.expenses.map((x) =>
                        x.id === exp.id ? { ...x, amount: Number(e.target.value) || 0 } : x
                      ),
                    }))
                  }
                  className="col-span-4 border px-2.5 py-1.5 text-xs rounded tabular-nums"
                  style={{ borderColor: "var(--ray-border)", backgroundColor: "var(--ray-surface-card)" }}
                />
                <button
                  type="button"
                  onClick={() => removeExpense(exp.id)}
                  aria-label="Remove expense"
                  className="col-span-1 flex justify-center text-red-700 hover:opacity-75 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const resultsPanel = (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <KpiMetricCard
          highlight
          label="Estimated Total Matter Cost"
          value={formatCurrency(result.estimatedTotalFees, 2)}
          sublabel="Fees + itemized disbursements"
        />
        <KpiMetricCard
          label="Retainer Applied"
          value={formatCurrency(result.retainerApplied, 2)}
          sublabel={`Initial Retainer: ${formatCurrency(input.retainerAmount)}`}
        />
        <KpiMetricCard
          label={
            result.estimatedRetainerRefund > 0
              ? "Est. Unused Retainer"
              : "Est. Remaining Balance"
          }
          value={formatCurrency(
            result.estimatedRetainerRefund > 0
              ? result.estimatedRetainerRefund
              : result.estimatedBalanceDue,
            2
          )}
          sublabel="Subject to actual hours & costs"
        />
      </div>

      {/* Itemized Client-Facing Summary */}
      <div
        className="border overflow-hidden print-card"
        style={{
          borderColor: "var(--ray-border)",
          borderRadius: "var(--ray-radius-btn)",
          backgroundColor: "var(--ray-bg)",
        }}
      >
        <div
          className="px-4 py-2.5 border-b text-xs font-bold uppercase tracking-wider"
          style={{ backgroundColor: "var(--ray-surface)", borderColor: "var(--ray-border)" }}
        >
          Client-Facing Fee Estimate Breakdown
        </div>
        <div className="divide-y" style={{ borderColor: "var(--ray-border)" }}>
          {result.lineItems.map((item, idx) => (
            <div key={`${item.label}-${idx}`} className="px-4 py-3 flex items-center justify-between gap-4 text-sm">
              <div>
                <div className="font-medium">{item.label}</div>
                <div className="text-xs opacity-75">{item.detail}</div>
              </div>
              <div className="font-semibold tabular-nums">{formatCurrency(item.amount, 2)}</div>
            </div>
          ))}
        </div>
      </div>

      {client.features.enableCharts !== false && (
        <div
          className="p-4 border print-card"
          style={{
            backgroundColor: "var(--ray-bg)",
            borderColor: "var(--ray-border)",
            borderRadius: "var(--ray-radius-btn)",
          }}
        >
          <h3 className="text-sm font-semibold mb-4">Fee Composition</h3>
          <BreakdownDonut
            slices={[
              { label: "Fixed Fee", value: result.fixedFeeSubtotal, color: "var(--ray-primary)" },
              { label: "Attorney Hours", value: result.attorneySubtotal, color: "var(--ray-accent)" },
              { label: "Staff / Paralegal", value: result.staffSubtotal, color: "#648E96" },
              { label: "Disbursements", value: result.expensesSubtotal, color: "var(--ray-highlight)" },
            ]}
            centerLabel="Total Est."
            centerValue={formatCurrency(result.estimatedTotalFees)}
          />
        </div>
      )}
    </div>
  );

  return (
    <ProductShell
      client={client}
      title="Legal Fee Calculator"
      subtitle="Configurable hourly, fixed, and hybrid legal matter estimation"
      onReset={() => {
        setSelectedPresetId(LEGAL_SERVICE_PRESETS[0].id);
        setInput(initial);
      }}
      disclaimer="Legal Fee Estimate Disclaimer: This calculation provides an illustrative fee estimate based on user-configured assumptions and does not establish an attorney-client relationship, constitute legal advice, or serve as a binding legal fee quote. Actual fees depend on matter complexity, conflict clearance, and a signed engagement agreement."
      inputsPanel={inputsPanel}
      resultsPanel={resultsPanel}
    />
  );
}
