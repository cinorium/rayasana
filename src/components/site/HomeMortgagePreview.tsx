
"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Calculator, Home, Percent } from "lucide-react";
import Link from "next/link";
import { calculateMortgage } from "@/lib/calculators/mortgage";
import { formatCurrency } from "@/lib/format";

export function HomeMortgagePreview() {
  const [homePrice, setHomePrice] = useState(450000);
  const [downPayment, setDownPayment] = useState(20);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);

  const result = useMemo(() => {
    return calculateMortgage({
      homePrice,
      downPaymentAmount: homePrice * (downPayment / 100),
      interestRateAnnual: interestRate,
      loanTermYears: loanTerm,
      annualPropertyTax: 5400,
      annualHomeInsurance: 1800,
      pmiAnnualRatePercent: 0.55,
      enablePmi: true,
      monthlyHoa: 0,
      additionalMonthlyCosts: 0,
    });
  }, [homePrice, downPayment, interestRate, loanTerm]);

  const metrics = [
    {
      label: "Principal & Interest",
      value: result.monthlyPrincipalAndInterest,
      color: "var(--ray-primary)",
    },
    {
      label: "Property Tax",
      value: result.monthlyPropertyTax,
      color: "var(--ray-accent)",
    },
    {
      label: "Home Insurance",
      value: result.monthlyHomeInsurance,
      color: "#648E96",
    },
    ...(result.monthlyPmi > 0
      ? [{
          label: "PMI",
          value: result.monthlyPmi,
          color: "var(--ray-highlight)",
        }]
      : []),
  ];

  const total = result.totalMonthlyPayment;

  return (
    <div
      className="relative w-full overflow-hidden border shadow-2xl"
      style={{
        background: "#FFFFFF",
        borderColor: "rgba(255,255,255,0.2)",
        borderRadius: "1.25rem",
        color: "var(--ray-text)",
      }}
    >
      <div
        className="flex items-center justify-between px-5 py-4 border-b"
        style={{ borderColor: "var(--ray-border)" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 flex items-center justify-center rounded-xl"
            style={{
              background: "var(--ray-surface)",
              color: "var(--ray-primary)",
            }}
          >
            <Home size={20} />
          </div>
          <div>
            <div className="font-bold text-sm">Mortgage Calculator</div>
            <div className="text-xs" style={{ color: "var(--ray-text-muted)" }}>
              US Home Financing
            </div>
          </div>
        </div>
        <span
          className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
          style={{
            background: "#E5F6EF",
            color: "#167B58",
          }}
        >
          Interactive Preview
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2">
        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-2">
            <Calculator size={16} />
            <h3 className="font-bold text-sm">Adjust Your Loan</h3>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label htmlFor="home-price" className="font-semibold">
                Home Purchase Price
              </label>
              <strong>{formatCurrency(homePrice, 0)}</strong>
            </div>
            <input
              id="home-price"
              type="range"
              min="100000"
              max="1000000"
              step="10000"
              value={homePrice}
              onChange={(e) => setHomePrice(Number(e.target.value))}
              className="w-full accent-[#35C6A3] cursor-pointer"
            />
            <div className="flex justify-between text-[10px]" style={{ color: "var(--ray-text-muted)" }}>
              <span>$100K</span>
              <span>$1M</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label htmlFor="down-payment" className="font-semibold">
                Down Payment
              </label>
              <strong>{downPayment}%</strong>
            </div>
            <input
              id="down-payment"
              type="range"
              min="0"
              max="50"
              step="1"
              value={downPayment}
              onChange={(e) => setDownPayment(Number(e.target.value))}
              className="w-full accent-[#35C6A3] cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="interest-rate" className="text-xs font-semibold block">
                Interest Rate
              </label>
              <div className="relative">
                <input
                  id="interest-rate"
                  type="number"
                  min="0"
                  max="25"
                  step="0.05"
                  value={interestRate}
                  onChange={(e) => setInterestRate(
                    Math.min(25, Math.max(0, Number(e.target.value)))
                  )}
                  className="w-full border rounded-lg px-3 py-2 pr-7 text-sm font-semibold outline-none focus:ring-2 focus:ring-[#35C6A3]"
                  style={{ borderColor: "var(--ray-border)" }}
                />
                <Percent size={13} className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50" />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="loan-term" className="text-xs font-semibold block">
                Loan Term
              </label>
              <select
                id="loan-term"
                value={loanTerm}
                onChange={(e) => setLoanTerm(Number(e.target.value))}
                className="w-full border rounded-lg px-3 py-2 text-sm font-semibold outline-none focus:ring-2 focus:ring-[#35C6A3]"
                style={{ borderColor: "var(--ray-border)" }}
              >
                <option value={30}>30 Years</option>
                <option value={20}>20 Years</option>
                <option value={15}>15 Years</option>
                <option value={10}>10 Years</option>
              </select>
            </div>
          </div>

          <div
            className="p-3 rounded-lg text-xs flex justify-between gap-2"
            style={{ background: "var(--ray-bg)" }}
          >
            <span style={{ color: "var(--ray-text-muted)" }}>Estimated Loan Amount</span>
            <strong>{formatCurrency(result.loanAmount, 0)}</strong>
          </div>
        </div>

        <div
          className="p-5 sm:p-6 flex flex-col justify-between gap-6"
          style={{ background: "var(--ray-bg)" }}
        >
          <div className="space-y-2">
            <div className="text-xs font-semibold" style={{ color: "var(--ray-text-muted)" }}>
              Estimated Monthly Payment
            </div>
            <div
              className="text-3xl sm:text-4xl font-bold tracking-tight tabular-nums"
              style={{ color: "var(--ray-primary)" }}
            >
              {formatCurrency(total, 2)}
            </div>
            <div className="text-xs" style={{ color: "var(--ray-text-muted)" }}>
              Includes estimated taxes, insurance
              {result.pmiApplied ? " and PMI" : ""}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex h-3 overflow-hidden rounded-full" style={{ background: "var(--ray-border)" }}>
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  style={{
                    width: `${total > 0 ? (metric.value / total) * 100 : 0}%`,
                    background: metric.color,
                  }}
                />
              ))}
            </div>

            <div className="space-y-3">
              {metrics.map((metric) => (
                <div key={metric.label} className="flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-sm shrink-0"
                      style={{ background: metric.color }}
                    />
                    <span style={{ color: "var(--ray-text-muted)" }}>
                      {metric.label}
                    </span>
                  </div>
                  <strong className="tabular-nums">
                    {formatCurrency(metric.value, 2)}
                  </strong>
                </div>
              ))}
            </div>
          </div>

          <div
            className="border-t pt-4 flex items-center justify-between gap-3"
            style={{ borderColor: "var(--ray-border)" }}
          >
            <div>
              <div className="text-[10px]" style={{ color: "var(--ray-text-muted)" }}>
                Loan-to-Value
              </div>
              <div className="font-bold text-sm">
                {result.ltvPercent.toFixed(1)}% LTV
              </div>
            </div>
            <Link
              href="/tools/mortgage-calculator"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition hover:opacity-85"
              style={{
                background: "var(--ray-primary)",
                color: "#FFFFFF",
              }}
            >
              Open Calculator
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      <div
        className="px-5 py-3 text-[10px] border-t"
        style={{
          borderColor: "var(--ray-border)",
          color: "var(--ray-text-muted)",
        }}
      >
        Illustrative estimate only. Actual payments depend on lender terms, taxes, insurance and other costs.
      </div>
    </div>
  );
}
