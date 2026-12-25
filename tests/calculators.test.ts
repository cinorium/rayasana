import { describe, expect, it } from "vitest";
import { calculateMortgage, calculateMonthlyPI } from "@/lib/calculators/mortgage";
import { calculatePropertyInvestment } from "@/lib/calculators/property-investment";
import { calculateLegalFee } from "@/lib/calculators/legal-fee";
import { calculateBundlePrice } from "@/config/pricing";
import { createClientFromPreset, getClientConfig } from "@/config/clients";

describe("Mortgage Calculator", () => {
  it("computes standard 30-year fixed P&I accurately", () => {
    const monthly = calculateMonthlyPI(300000, 6.0, 30);
    expect(monthly).toBeCloseTo(1798.65, 2);
  });

  it("handles 0% interest rate deterministically", () => {
    const monthly = calculateMonthlyPI(120000, 0, 10);
    expect(monthly).toBeCloseTo(1000, 2);
  });

  it("applies PMI only when LTV > 80% and PMI is enabled", () => {
    const withPmi = calculateMortgage({
      homePrice: 400000,
      downPaymentAmount: 40000, // 10% down -> 90% LTV
      interestRateAnnual: 6.5,
      loanTermYears: 30,
      annualPropertyTax: 4800,
      annualHomeInsurance: 1200,
      pmiAnnualRatePercent: 0.6,
      enablePmi: true,
      monthlyHoa: 0,
      additionalMonthlyCosts: 0,
    });
    expect(withPmi.pmiApplied).toBe(true);
    expect(withPmi.monthlyPmi).toBeCloseTo(180, 2); // 360k * 0.006 / 12

    const noPmi = calculateMortgage({
      homePrice: 400000,
      downPaymentAmount: 80000, // 20% down -> 80% LTV
      interestRateAnnual: 6.5,
      loanTermYears: 30,
      annualPropertyTax: 4800,
      annualHomeInsurance: 1200,
      pmiAnnualRatePercent: 0.6,
      enablePmi: true,
      monthlyHoa: 0,
      additionalMonthlyCosts: 0,
    });
    expect(noPmi.pmiApplied).toBe(false);
    expect(noPmi.monthlyPmi).toBe(0);
    expect(noPmi.schedule.length).toBe(360);
    expect(noPmi.schedule[359].balance).toBeCloseTo(0, 2);
  });
});

describe("Property Investment Calculator", () => {
  it("computes NOI, Cap Rate, Cash Flow, and Cash-on-Cash Return", () => {
    const res = calculatePropertyInvestment({
      purchasePrice: 400000,
      downPaymentPercent: 25,
      closingCosts: 10000,
      rehabCosts: 0,
      interestRateAnnual: 6.0,
      loanTermYears: 30,
      monthlyGrossRent: 3000,
      otherMonthlyIncome: 0,
      vacancyRatePercent: 5, // Eff income = 2850
      propertyManagementPercent: 10, // 285
      annualPropertyTax: 3600, // 300/mo
      annualInsurance: 1200, // 100/mo
      annualMaintenance: 1200, // 100/mo
      monthlyHoa: 0,
      otherMonthlyExpenses: 0,
      enableAppreciation: false,
      annualAppreciationPercent: 3,
      holdingYears: 5,
    });

    expect(res.totalCashInvested).toBe(110000);
    expect(res.monthlyEffectiveIncome).toBeCloseTo(2850, 2);
    expect(res.monthlyOperatingExpenses).toBeCloseTo(785, 2);
    expect(res.monthlyNetOperatingIncome).toBeCloseTo(2065, 2);
    expect(res.capRatePercent).toBeCloseTo((2065 * 12 / 400000) * 100, 2);
    expect(res.projectedPropertyValue).toBeNull();
  });
});

describe("Legal Fee Calculator", () => {
  it("computes hybrid fee, expenses, and retainer refund/balance", () => {
    const res = calculateLegalFee({
      billingMethod: "hybrid",
      fixedFeeAmount: 2000,
      attorneyHourlyRate: 400,
      attorneyHours: 3,
      staffHourlyRate: 150,
      staffHours: 2,
      expenses: [{ id: "1", label: "Filing", amount: 250 }],
      retainerAmount: 3000,
    });
    // 2000 + 1200 + 300 + 250 = 3750
    expect(res.estimatedTotalFees).toBe(3750);
    expect(res.retainerApplied).toBe(3000);
    expect(res.estimatedBalanceDue).toBe(750);
    expect(res.estimatedRetainerRefund).toBe(0);
  });
});

describe("Pricing & Client Isolation", () => {
  it("applies transparent 5% and 10% bundle discounts safely", () => {
    expect(calculateBundlePrice(2000, 2).finalPrice).toBe(1900);
    expect(calculateBundlePrice(3000, 3).finalPrice).toBe(2700);
  });

  it("clones client presets without mutating the source preset", () => {
    const original = getClientConfig("mortgage-calculator", "client-a-apex-mortgage");
    const cloned = createClientFromPreset("client-a-apex-mortgage", {
      id: "client-d-custom",
      theme: { primary: "#000000" },
    });
    expect(cloned.theme.primary).toBe("#000000");
    expect(original.theme.primary).toBe("#13293D");
  });
});
