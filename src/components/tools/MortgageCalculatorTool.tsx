"use client";

import React, { useMemo, useState } from "react";
import type { ClientConfig } from "@/types/platform";
import { calculateMortgage, type MortgageInput } from "@/lib/calculators/mortgage";
import { formatCurrency, formatPercent } from "@/lib/format";
import { FormSection, NumberField, SelectField } from "@/components/engine/FormControls";
import { BreakdownDonut, KpiMetricCard } from "@/components/engine/ResultsVisuals";
import { ProductShell } from "@/components/engine/ProductShell";

function buildDefaultInput(client: ClientConfig): MortgageInput {
  const homePrice = Number(client.defaults?.homePrice ?? 450000);
  const downPct = Number(client.defaults?.downPaymentPercent ?? 20);
  return {
    homePrice,
    downPaymentAmount: Math.round(homePrice * (downPct / 100)),
    interestRateAnnual: Number(client.defaults?.interestRate ?? 6.5),
    loanTermYears: Number(client.defaults?.loanTermYears ?? 30),
    annualPropertyTax: 5400,
    annualHomeInsurance: 1800,
    pmiAnnualRatePercent: 0.55,
    enablePmi: client.features.enablePmi !== false,
    monthlyHoa: 0,
    additionalMonthlyCosts: 0,
  };
}

export function MortgageCalculatorTool({ client }: { client: ClientConfig }) {
  const initial = useMemo(() => buildDefaultInput(client), [client]);
  const [input, setInput] = useState<MortgageInput>(initial);
  const [compareEnabled, setCompareEnabled] = useState(false);
  const [compareTermYears, setCompareTermYears] = useState(15);
  const [compareRateAnnual, setCompareRateAnnual] = useState(6.0);
  const [showSchedule, setShowSchedule] = useState(false);

  const result = useMemo(() => calculateMortgage(input), [input]);
  const comparisonResult = useMemo(() => {
    if (!compareEnabled) return null;
    return calculateMortgage({
      ...input,
      loanTermYears: compareTermYears,
      interestRateAnnual: compareRateAnnual,
    });
  }, [compareEnabled, input, compareTermYears, compareRateAnnual]);

  const updateField = <K extends keyof MortgageInput>(key: K, val: MortgageInput[K]) => {
    setInput((prev) => ({ ...prev, [key]: val }));
  };

  const handleHomePriceChange = (newPrice: number) => {
    const ratio = input.homePrice > 0 ? input.downPaymentAmount / input.homePrice : 0.2;
    setInput((prev) => ({
      ...prev,
      homePrice: newPrice,
      downPaymentAmount: Math.round(newPrice * Math.min(1, Math.max(0, ratio))),
    }));
  };

  const handleDownPercentChange = (pct: number) => {
    const clampedPct = Math.min(100, Math.max(0, pct));
    updateField("downPaymentAmount", Math.round(input.homePrice * (clampedPct / 100)));
  };

  const inputsPanel = (
    <div className="space-y-6">
      <FormSection title="Loan Details">
        <div className="sm:col-span-2">
          <NumberField
            label="Home Purchase Price"
            prefix="$"
            value={input.homePrice}
            min={10000}
            max={5000000}
            step={5000}
            showSlider
            onChange={handleHomePriceChange}
            error={input.homePrice <= 0 ? "Must be greater than $0" : undefined}
          />
        </div>
        <NumberField
          label="Down Payment ($)"
          prefix="$"
          value={input.downPaymentAmount}
          min={0}
          max={input.homePrice}
          step={1000}
          onChange={(v) => updateField("downPaymentAmount", v)}
          error={
            input.downPaymentAmount > input.homePrice
              ? "Cannot exceed purchase price"
              : undefined
          }
        />
        <NumberField
          label="Down Payment (%)"
          suffix="%"
          value={Number(result.downPaymentPercent.toFixed(1))}
          min={0}
          max={100}
          step={0.5}
          onChange={handleDownPercentChange}
        />
        <NumberField
          label="Interest Rate (Annual)"
          suffix="%"
          value={input.interestRateAnnual}
          min={0}
          max={25}
          step={0.05}
          onChange={(v) => updateField("interestRateAnnual", v)}
        />
        <SelectField
          label="Loan Term"
          value={String(input.loanTermYears)}
          onChange={(v) => updateField("loanTermYears", Number(v))}
          options={[
            { label: "30 Years Fixed", value: "30" },
            { label: "20 Years Fixed", value: "20" },
            { label: "15 Years Fixed", value: "15" },
            { label: "10 Years Fixed", value: "10" },
          ]}
        />
      </FormSection>

      {client.features.enableTaxesAndInsurance && (
        <FormSection title="Taxes, Insurance & PMI">
          <NumberField
            label="Annual Property Tax"
            prefix="$"
            value={input.annualPropertyTax}
            min={0}
            max={100000}
            step={100}
            onChange={(v) => updateField("annualPropertyTax", v)}
          />
          <NumberField
            label="Annual Homeowners Ins."
            prefix="$"
            value={input.annualHomeInsurance}
            min={0}
            max={50000}
            step={50}
            onChange={(v) => updateField("annualHomeInsurance", v)}
          />
          {client.features.enablePmi && (
            <NumberField
              label="PMI Annual Rate"
              suffix="%"
              hint={result.ltvPercent > 80 ? "Active (LTV > 80%)" : "Waived (LTV ≤ 80%)"}
              value={input.pmiAnnualRatePercent}
              min={0}
              max={3}
              step={0.05}
              tooltip="Private Mortgage Insurance typically applies when down payment is under 20%."
              onChange={(v) => updateField("pmiAnnualRatePercent", v)}
            />
          )}
        </FormSection>
      )}

      {client.features.enableHoaAndExtra && (
        <FormSection title="HOA & Additional Costs">
          <NumberField
            label="Monthly HOA Dues"
            prefix="$"
            value={input.monthlyHoa}
            min={0}
            max={10000}
            step={25}
            onChange={(v) => updateField("monthlyHoa", v)}
          />
          <NumberField
            label="Additional Monthly Costs"
            prefix="$"
            value={input.additionalMonthlyCosts}
            min={0}
            max={10000}
            step={25}
            onChange={(v) => updateField("additionalMonthlyCosts", v)}
          />
        </FormSection>
      )}
    </div>
  );

  const slices = [
    { label: "Principal & Interest", value: result.monthlyPrincipalAndInterest, color: "var(--ray-primary)" },
    ...(client.features.enableTaxesAndInsurance
      ? [
          { label: "Property Tax", value: result.monthlyPropertyTax, color: "var(--ray-accent)" },
          { label: "Homeowners Insurance", value: result.monthlyHomeInsurance, color: "#648E96" },
        ]
      : []),
    ...(result.monthlyPmi > 0
      ? [{ label: "PMI", value: result.monthlyPmi, color: "var(--ray-highlight)" }]
      : []),
    ...(result.monthlyHoa + result.additionalMonthlyCosts > 0
      ? [{ label: "HOA & Other", value: result.monthlyHoa + result.additionalMonthlyCosts, color: "#9CB8B0" }]
      : []),
  ];

  const resultsPanel = (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <KpiMetricCard
          highlight
          label="Estimated Monthly Payment"
          value={formatCurrency(result.totalMonthlyPayment, 2)}
          sublabel={`Loan: ${formatCurrency(result.loanAmount)} (${formatPercent(result.ltvPercent, 1)} LTV)`}
        />
        <KpiMetricCard
          label="Total Interest Paid"
          value={formatCurrency(result.totalInterestPaid)}
          sublabel={`Over ${input.loanTermYears} years`}
        />
        <KpiMetricCard
          label="Total Loan Cost (P + I)"
          value={formatCurrency(result.totalLoanCost)}
          sublabel={`Principal: ${formatCurrency(result.totalPrincipalPaid)}`}
        />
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
          <h3 className="text-sm font-semibold mb-4">Monthly Payment Breakdown</h3>
          <BreakdownDonut
            slices={slices}
            centerLabel="Monthly"
            centerValue={formatCurrency(result.totalMonthlyPayment)}
          />
        </div>
      )}

      {(client.features.enableComparison || client.features.enableAmortizationSchedule) && (
        <div className="flex flex-wrap gap-3 no-print">
          {client.features.enableComparison && (
            <button
              type="button"
              onClick={() => setCompareEnabled((v) => !v)}
              className="px-3 py-1.5 text-xs font-semibold border cursor-pointer"
              style={{
                backgroundColor: compareEnabled ? "var(--ray-accent)" : "var(--ray-surface-card)",
                color: compareEnabled ? "var(--ray-on-accent)" : "var(--ray-text)",
                borderColor: "var(--ray-border)",
                borderRadius: "var(--ray-radius-btn)",
              }}
            >
              {compareEnabled ? "Hide Scenario Comparison" : "Compare Another Term / Rate"}
            </button>
          )}
          {client.features.enableAmortizationSchedule && (
            <button
              type="button"
              onClick={() => setShowSchedule((v) => !v)}
              className="px-3 py-1.5 text-xs font-semibold border cursor-pointer"
              style={{
                backgroundColor: showSchedule ? "var(--ray-primary)" : "var(--ray-surface-card)",
                color: showSchedule ? "var(--ray-on-primary)" : "var(--ray-text)",
                borderColor: "var(--ray-border)",
                borderRadius: "var(--ray-radius-btn)",
              }}
            >
              {showSchedule ? "Hide Amortization Schedule" : "View Amortization Schedule"}
            </button>
          )}
        </div>
      )}
    </div>
  );

  const secondaryPanel =
    (compareEnabled && comparisonResult) || showSchedule ? (
      <div className="space-y-6">
        {compareEnabled && comparisonResult && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-bold">Scenario Comparison</h3>
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <label className="flex items-center gap-1.5">
                  <span>Alt Term:</span>
                  <select
                    value={compareTermYears}
                    onChange={(e) => setCompareTermYears(Number(e.target.value))}
                    className="border px-2 py-1 rounded"
                  >
                    <option value={15}>15 yr</option>
                    <option value={20}>20 yr</option>
                    <option value={30}>30 yr</option>
                  </select>
                </label>
                <label className="flex items-center gap-1.5">
                  <span>Alt Rate %:</span>
                  <input
                    type="number"
                    step={0.05}
                    value={compareRateAnnual}
                    onChange={(e) => setCompareRateAnnual(Number(e.target.value))}
                    className="border px-2 py-1 w-20 rounded"
                  />
                </label>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b text-left" style={{ borderColor: "var(--ray-border)" }}>
                    <th className="py-2 pr-4">Metric</th>
                    <th className="py-2 pr-4">
                      Baseline ({input.loanTermYears} yr @ {input.interestRateAnnual}%)
                    </th>
                    <th className="py-2">
                      Alternative ({compareTermYears} yr @ {compareRateAnnual}%)
                    </th>
                  </tr>
                </thead>
                <tbody className="tabular-nums">
                  <tr className="border-b" style={{ borderColor: "var(--ray-border)" }}>
                    <td className="py-2 pr-4">Monthly Payment</td>
                    <td className="py-2 pr-4 font-semibold">{formatCurrency(result.totalMonthlyPayment, 2)}</td>
                    <td className="py-2 font-semibold">{formatCurrency(comparisonResult.totalMonthlyPayment, 2)}</td>
                  </tr>
                  <tr className="border-b" style={{ borderColor: "var(--ray-border)" }}>
                    <td className="py-2 pr-4">Total Interest</td>
                    <td className="py-2 pr-4">{formatCurrency(result.totalInterestPaid)}</td>
                    <td className="py-2">{formatCurrency(comparisonResult.totalInterestPaid)}</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Total Loan Cost (P+I)</td>
                    <td className="py-2 pr-4">{formatCurrency(result.totalLoanCost)}</td>
                    <td className="py-2">{formatCurrency(comparisonResult.totalLoanCost)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {showSchedule && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold">Annual Amortization Summary</h3>
            <div className="max-h-72 overflow-y-auto overflow-x-auto border rounded" style={{ borderColor: "var(--ray-border)" }}>
              <table className="w-full text-xs sm:text-sm border-collapse">
                <thead className="sticky top-0" style={{ backgroundColor: "var(--ray-surface)" }}>
                  <tr className="text-left">
                    <th className="p-2.5">Year</th>
                    <th className="p-2.5">Principal Paid</th>
                    <th className="p-2.5">Interest Paid</th>
                    <th className="p-2.5">Ending Balance</th>
                  </tr>
                </thead>
                <tbody className="tabular-nums">
                  {result.yearlySummary.map((row) => (
                    <tr key={row.year} className="border-t" style={{ borderColor: "var(--ray-border)" }}>
                      <td className="p-2.5 font-medium">Year {row.year}</td>
                      <td className="p-2.5">{formatCurrency(row.principalPaid)}</td>
                      <td className="p-2.5">{formatCurrency(row.interestPaid)}</td>
                      <td className="p-2.5 font-semibold">{formatCurrency(row.endingBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    ) : undefined;

  return (
    <ProductShell
      client={client}
      title="US Mortgage Calculator"
      subtitle="Interactive payment, escrow, PMI, and amortization modeling"
      onReset={() => setInput(initial)}
      disclaimer="Estimate Disclosure: All monthly payments, tax/insurance estimates, PMI projections, and amortization schedules are educational calculations only and do not constitute a Loan Estimate, commitment to lend, or lender-approved offer."
      inputsPanel={inputsPanel}
      resultsPanel={resultsPanel}
      secondaryPanel={secondaryPanel}
    />
  );
}
