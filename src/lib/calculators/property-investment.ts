import { clampNumber, sanitizePositive } from "@/lib/format";
import { calculateMonthlyPI } from "./mortgage";

export interface PropertyInvestmentInput {
  purchasePrice: number;
  downPaymentPercent: number;
  closingCosts: number;
  rehabCosts: number;
  interestRateAnnual: number;
  loanTermYears: number;
  monthlyGrossRent: number;
  otherMonthlyIncome: number;
  vacancyRatePercent: number;
  propertyManagementPercent: number;
  annualPropertyTax: number;
  annualInsurance: number;
  annualMaintenance: number;
  monthlyHoa: number;
  otherMonthlyExpenses: number;
  enableAppreciation: boolean;
  annualAppreciationPercent: number;
  holdingYears: number;
}

export interface PropertyInvestmentResult {
  downPaymentAmount: number;
  loanAmount: number;
  totalCashInvested: number;
  monthlyDebtService: number;
  monthlyEffectiveIncome: number;
  monthlyOperatingExpenses: number;
  monthlyNetOperatingIncome: number;
  monthlyCashFlow: number;
  annualCashFlow: number;
  annualNetOperatingIncome: number;
  grossRentalYieldPercent: number;
  capRatePercent: number;
  cashOnCashReturnPercent: number;
  yearOneTotalRoiPercent: number;
  projectedPropertyValue: number | null;
  projectedAppreciationGain: number | null;
  errors: string[];
}

export function calculatePropertyInvestment(
  raw: PropertyInvestmentInput
): PropertyInvestmentResult {
  const errors: string[] = [];
  const purchasePrice = sanitizePositive(raw.purchasePrice);
  const downPaymentPercent = clampNumber(raw.downPaymentPercent, 0, 100);
  const closingCosts = sanitizePositive(raw.closingCosts);
  const rehabCosts = sanitizePositive(raw.rehabCosts);
  const interestRateAnnual = clampNumber(raw.interestRateAnnual, 0, 30);
  const loanTermYears = clampNumber(Math.round(raw.loanTermYears), 1, 50);

  if (purchasePrice <= 0) {
    errors.push("Property purchase price must be greater than $0.");
  }

  const downPaymentAmount = purchasePrice * (downPaymentPercent / 100);
  const loanAmount = Math.max(0, purchasePrice - downPaymentAmount);
  const totalCashInvested = downPaymentAmount + closingCosts + rehabCosts;

  const monthlyDebtService =
    loanAmount > 0 ? calculateMonthlyPI(loanAmount, interestRateAnnual, loanTermYears) : 0;

  const monthlyGrossRent = sanitizePositive(raw.monthlyGrossRent);
  const otherMonthlyIncome = sanitizePositive(raw.otherMonthlyIncome);
  const vacancyRatePercent = clampNumber(raw.vacancyRatePercent, 0, 100);

  const monthlyGrossPotentialIncome = monthlyGrossRent + otherMonthlyIncome;
  const monthlyVacancyLoss = monthlyGrossRent * (vacancyRatePercent / 100);
  const monthlyEffectiveIncome = Math.max(0, monthlyGrossPotentialIncome - monthlyVacancyLoss);

  const managementPercent = clampNumber(raw.propertyManagementPercent, 0, 50);
  const monthlyManagementFee = monthlyEffectiveIncome * (managementPercent / 100);
  const monthlyTax = sanitizePositive(raw.annualPropertyTax) / 12;
  const monthlyInsurance = sanitizePositive(raw.annualInsurance) / 12;
  const monthlyMaintenance = sanitizePositive(raw.annualMaintenance) / 12;
  const monthlyHoa = sanitizePositive(raw.monthlyHoa);
  const otherMonthlyExpenses = sanitizePositive(raw.otherMonthlyExpenses);

  const monthlyOperatingExpenses =
    monthlyManagementFee +
    monthlyTax +
    monthlyInsurance +
    monthlyMaintenance +
    monthlyHoa +
    otherMonthlyExpenses;

  const monthlyNetOperatingIncome = monthlyEffectiveIncome - monthlyOperatingExpenses;
  const annualNetOperatingIncome = monthlyNetOperatingIncome * 12;

  const monthlyCashFlow = monthlyNetOperatingIncome - monthlyDebtService;
  const annualCashFlow = monthlyCashFlow * 12;

  const annualGrossRent = monthlyGrossRent * 12;
  const grossRentalYieldPercent =
    purchasePrice > 0 ? (annualGrossRent / purchasePrice) * 100 : 0;
  const capRatePercent =
    purchasePrice > 0 ? (annualNetOperatingIncome / purchasePrice) * 100 : 0;
  const cashOnCashReturnPercent =
    totalCashInvested > 0 ? (annualCashFlow / totalCashInvested) * 100 : 0;

  // Approximate Year 1 equity paydown from amortization
  const monthlyRate = interestRateAnnual / 100 / 12;
  let balance = loanAmount;
  let yearOnePrincipalPaydown = 0;
  if (loanAmount > 0) {
    for (let m = 1; m <= 12; m++) {
      const interest = monthlyRate > 0 ? balance * monthlyRate : 0;
      const principal = Math.min(balance, Math.max(0, monthlyDebtService - interest));
      balance -= principal;
      yearOnePrincipalPaydown += principal;
    }
  }

  const yearOneTotalRoiPercent =
    totalCashInvested > 0
      ? ((annualCashFlow + yearOnePrincipalPaydown) / totalCashInvested) * 100
      : 0;

  let projectedPropertyValue: number | null = null;
  let projectedAppreciationGain: number | null = null;
  if (raw.enableAppreciation && purchasePrice > 0) {
    const appRate = clampNumber(raw.annualAppreciationPercent, -20, 25) / 100;
    const years = clampNumber(Math.round(raw.holdingYears), 1, 40);
    projectedPropertyValue = purchasePrice * Math.pow(1 + appRate, years);
    projectedAppreciationGain = projectedPropertyValue - purchasePrice;
  }

  return {
    downPaymentAmount,
    loanAmount,
    totalCashInvested,
    monthlyDebtService,
    monthlyEffectiveIncome,
    monthlyOperatingExpenses,
    monthlyNetOperatingIncome,
    monthlyCashFlow,
    annualCashFlow,
    annualNetOperatingIncome,
    grossRentalYieldPercent,
    capRatePercent,
    cashOnCashReturnPercent,
    yearOneTotalRoiPercent,
    projectedPropertyValue,
    projectedAppreciationGain,
    errors,
  };
}
