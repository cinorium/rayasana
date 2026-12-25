"use client";

import React, { useMemo, useState } from "react";
import type { ClientConfig } from "@/types/platform";
import {
  calculatePropertyInvestment,
  type PropertyInvestmentInput,
} from "@/lib/calculators/property-investment";
import { formatCurrency, formatPercent } from "@/lib/format";
import { FormSection, NumberField } from "@/components/engine/FormControls";
import { BreakdownDonut, KpiMetricCard } from "@/components/engine/ResultsVisuals";
import { ProductShell } from "@/components/engine/ProductShell";

const DEFAULT_PROPERTY: PropertyInvestmentInput = {
  purchasePrice: 380000,
  downPaymentPercent: 25,
  closingCosts: 9500,
  rehabCosts: 5000,
  interestRateAnnual: 6.85,
  loanTermYears: 30,
  monthlyGrossRent: 3100,
  otherMonthlyIncome: 100,
  vacancyRatePercent: 5,
  propertyManagementPercent: 8,
  annualPropertyTax: 4400,
  annualInsurance: 1650,
  annualMaintenance: 2400,
  monthlyHoa: 0,
  otherMonthlyExpenses: 120,
  enableAppreciation: false,
  annualAppreciationPercent: 3,
  holdingYears: 5,
};

export function PropertyInvestmentTool({ client }: { client: ClientConfig }) {
  const [input, setInput] = useState<PropertyInvestmentInput>(DEFAULT_PROPERTY);
  const [compareDownPct, setCompareDownPct] = useState(30);
  const [showCompare, setShowCompare] = useState(false);

  const result = useMemo(() => calculatePropertyInvestment(input), [input]);
  const compareResult = useMemo(
    () =>
      showCompare
        ? calculatePropertyInvestment({ ...input, downPaymentPercent: compareDownPct })
        : null,
    [showCompare, input, compareDownPct]
  );

  const update = <K extends keyof PropertyInvestmentInput>(
    key: K,
    val: PropertyInvestmentInput[K]
  ) => setInput((prev) => ({ ...prev, [key]: val }));

  const inputsPanel = (
    <div className="space-y-6">
      <FormSection title="Acquisition & Financing">
        <NumberField
          label="Purchase Price"
          prefix="$"
          value={input.purchasePrice}
          min={25000}
          max={10000000}
          step={5000}
          onChange={(v) => update("purchasePrice", v)}
        />
        <NumberField
          label="Down Payment (%)"
          suffix="%"
          value={input.downPaymentPercent}
          min={0}
          max={100}
          step={1}
          onChange={(v) => update("downPaymentPercent", v)}
        />
        <NumberField
          label="Closing Costs"
          prefix="$"
          value={input.closingCosts}
          min={0}
          step={500}
          onChange={(v) => update("closingCosts", v)}
        />
        <NumberField
          label="Initial Rehab / CapEx"
          prefix="$"
          value={input.rehabCosts}
          min={0}
          step={500}
          onChange={(v) => update("rehabCosts", v)}
        />
        <NumberField
          label="Interest Rate"
          suffix="%"
          value={input.interestRateAnnual}
          min={0}
          max={25}
          step={0.05}
          onChange={(v) => update("interestRateAnnual", v)}
        />
        <NumberField
          label="Loan Term (Years)"
          suffix="yrs"
          value={input.loanTermYears}
          min={1}
          max={40}
          step={1}
          onChange={(v) => update("loanTermYears", v)}
        />
      </FormSection>

      <FormSection title="Rental Income & Vacancy">
        <NumberField
          label="Monthly Gross Rent"
          prefix="$"
          value={input.monthlyGrossRent}
          min={0}
          step={50}
          onChange={(v) => update("monthlyGrossRent", v)}
        />
        <NumberField
          label="Vacancy Assumption"
          suffix="%"
          value={input.vacancyRatePercent}
          min={0}
          max={50}
          step={0.5}
          onChange={(v) => update("vacancyRatePercent", v)}
        />
        <NumberField
          label="Other Monthly Income"
          prefix="$"
          hint="Parking, laundry, etc."
          value={input.otherMonthlyIncome}
          min={0}
          step={25}
          onChange={(v) => update("otherMonthlyIncome", v)}
        />
      </FormSection>

      {client.features.enableExpensesBreakdown !== false && (
        <FormSection title="Operating Expenses">
          <NumberField
            label="Property Management"
            suffix="%"
            value={input.propertyManagementPercent}
            min={0}
            max={30}
            step={0.5}
            onChange={(v) => update("propertyManagementPercent", v)}
          />
          <NumberField
            label="Annual Property Tax"
            prefix="$"
            value={input.annualPropertyTax}
            min={0}
            step={100}
            onChange={(v) => update("annualPropertyTax", v)}
          />
          <NumberField
            label="Annual Insurance"
            prefix="$"
            value={input.annualInsurance}
            min={0}
            step={50}
            onChange={(v) => update("annualInsurance", v)}
          />
          <NumberField
            label="Annual Maintenance"
            prefix="$"
            value={input.annualMaintenance}
            min={0}
            step={100}
            onChange={(v) => update("annualMaintenance", v)}
          />
          <NumberField
            label="Monthly HOA"
            prefix="$"
            value={input.monthlyHoa}
            min={0}
            step={25}
            onChange={(v) => update("monthlyHoa", v)}
          />
          <NumberField
            label="Other Monthly OpEx"
            prefix="$"
            value={input.otherMonthlyExpenses}
            min={0}
            step={25}
            onChange={(v) => update("otherMonthlyExpenses", v)}
          />
        </FormSection>
      )}

      {client.features.enableAppreciationProjection !== false && (
        <div className="pt-2 border-t space-y-3" style={{ borderColor: "var(--ray-border)" }}>
          <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={input.enableAppreciation}
              onChange={(e) => update("enableAppreciation", e.target.checked)}
            />
            <span>Include Speculative Appreciation Assumption (Non-Guaranteed)</span>
          </label>
          {input.enableAppreciation && (
            <div className="grid grid-cols-2 gap-4">
              <NumberField
                label="Annual Appreciation %"
                suffix="%"
                value={input.annualAppreciationPercent}
                min={-10}
                max={15}
                step={0.5}
                onChange={(v) => update("annualAppreciationPercent", v)}
              />
              <NumberField
                label="Holding Horizon"
                suffix="yrs"
                value={input.holdingYears}
                min={1}
                max={30}
                step={1}
                onChange={(v) => update("holdingYears", v)}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );

  const resultsPanel = (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <KpiMetricCard
          highlight
          label="Monthly Cash Flow"
          value={formatCurrency(result.monthlyCashFlow, 0)}
          sublabel={`Annual: ${formatCurrency(result.annualCashFlow)}`}
        />
        <KpiMetricCard
          label="Cap Rate / Gross Yield"
          value={formatPercent(result.capRatePercent)}
          sublabel={`Gross Yield: ${formatPercent(result.grossRentalYieldPercent)}`}
        />
        <KpiMetricCard
          label="Cash-on-Cash Return"
          value={formatPercent(result.cashOnCashReturnPercent)}
          sublabel={`Total Cash In: ${formatCurrency(result.totalCashInvested)}`}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <KpiMetricCard
          label="Monthly Net Operating Income (NOI)"
          value={formatCurrency(result.monthlyNetOperatingIncome)}
          sublabel={`Effective Income: ${formatCurrency(result.monthlyEffectiveIncome)}`}
        />
        <KpiMetricCard
          label="Year-1 Total ROI (Cash + Equity)"
          value={formatPercent(result.yearOneTotalRoiPercent)}
          sublabel={`Monthly Debt Service: ${formatCurrency(result.monthlyDebtService)}`}
        />
      </div>

      {result.projectedPropertyValue !== null && (
        <div
          className="p-4 border text-sm"
          style={{
            backgroundColor: "var(--ray-surface)",
            borderColor: "var(--ray-border)",
            borderRadius: "var(--ray-radius-btn)",
          }}
        >
          <span className="font-semibold">
            Hypothetical {input.holdingYears}-Year Value ({input.annualAppreciationPercent}%/yr assumption):{" "}
          </span>
          <span className="font-bold tabular-nums">
            {formatCurrency(result.projectedPropertyValue)}
          </span>{" "}
          <span className="text-xs opacity-80">
            (+{formatCurrency(result.projectedAppreciationGain || 0)} — speculative, not guaranteed)
          </span>
        </div>
      )}

      {client.features.enableCharts !== false && (
        <div
          className="p-4 border print-card"
          style={{
            backgroundColor: "var(--ray-bg)",
            borderColor: "var(--ray-border)",
            borderRadius: "var(--ray-radius-btn)",
          }}
        >
          <h3 className="text-sm font-semibold mb-4">Monthly Income Allocation</h3>
          <BreakdownDonut
            slices={[
              { label: "Debt Service (P&I)", value: result.monthlyDebtService, color: "var(--ray-primary)" },
              { label: "Operating Expenses", value: result.monthlyOperatingExpenses, color: "var(--ray-highlight)" },
              {
                label: "Net Cash Flow",
                value: Math.max(0, result.monthlyCashFlow),
                color: "var(--ray-accent)",
              },
            ]}
            centerLabel="Eff. Rent"
            centerValue={formatCurrency(result.monthlyEffectiveIncome)}
          />
        </div>
      )}

      {client.features.enableComparison && (
        <button
          type="button"
          onClick={() => setShowCompare((v) => !v)}
          className="px-3 py-1.5 text-xs font-semibold border cursor-pointer no-print"
          style={{
            backgroundColor: showCompare ? "var(--ray-accent)" : "var(--ray-surface-card)",
            borderColor: "var(--ray-border)",
            borderRadius: "var(--ray-radius-btn)",
          }}
        >
          {showCompare ? "Hide Leverage Comparison" : "Compare Down Payment Scenario"}
        </button>
      )}
    </div>
  );

  const secondaryPanel =
    showCompare && compareResult ? (
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-bold">Down Payment Leverage Comparison</h3>
          <label className="text-xs flex items-center gap-2">
            <span>Compare Down Payment %:</span>
            <input
              type="number"
              min={5}
              max={100}
              step={5}
              value={compareDownPct}
              onChange={(e) => setCompareDownPct(Number(e.target.value))}
              className="border px-2 py-1 w-20 rounded"
            />
          </label>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse tabular-nums">
            <thead>
              <tr className="border-b text-left" style={{ borderColor: "var(--ray-border)" }}>
                <th className="py-2">Metric</th>
                <th className="py-2">Current ({input.downPaymentPercent}% Down)</th>
                <th className="py-2">Alternative ({compareDownPct}% Down)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b" style={{ borderColor: "var(--ray-border)" }}>
                <td className="py-2">Total Cash Required</td>
                <td className="py-2">{formatCurrency(result.totalCashInvested)}</td>
                <td className="py-2">{formatCurrency(compareResult.totalCashInvested)}</td>
              </tr>
              <tr className="border-b" style={{ borderColor: "var(--ray-border)" }}>
                <td className="py-2">Monthly Cash Flow</td>
                <td className="py-2 font-semibold">{formatCurrency(result.monthlyCashFlow)}</td>
                <td className="py-2 font-semibold">{formatCurrency(compareResult.monthlyCashFlow)}</td>
              </tr>
              <tr>
                <td className="py-2">Cash-on-Cash Return</td>
                <td className="py-2">{formatPercent(result.cashOnCashReturnPercent)}</td>
                <td className="py-2">{formatPercent(compareResult.cashOnCashReturnPercent)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ) : undefined;

  return (
    <ProductShell
      client={client}
      title="Property Investment Calculator"
      subtitle="NOI, cap rate, cash flow, and return-on-equity analysis"
      onReset={() => setInput(DEFAULT_PROPERTY)}
      disclaimer="Investment Analysis Notice: Cash flow, cap rate, ROI, and optional appreciation metrics are deterministic mathematical projections based solely on user-entered assumptions. Appreciation is speculative and never guaranteed; consult licensed real estate, tax, and financial professionals before acquiring property."
      inputsPanel={inputsPanel}
      resultsPanel={resultsPanel}
      secondaryPanel={secondaryPanel}
    />
  );
}
