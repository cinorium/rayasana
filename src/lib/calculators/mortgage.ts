import { clampNumber, sanitizePositive } from "@/lib/format";

export interface MortgageInput {
  homePrice: number;
  downPaymentAmount: number;
  interestRateAnnual: number;
  loanTermYears: number;
  annualPropertyTax: number;
  annualHomeInsurance: number;
  pmiAnnualRatePercent: number; // Applied automatically when LTV > 80% unless disabled
  enablePmi: boolean;
  monthlyHoa: number;
  additionalMonthlyCosts: number;
}

export interface AmortizationRow {
  month: number;
  year: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
  cumulativePrincipal: number;
  cumulativeInterest: number;
}

export interface MortgageResult {
  loanAmount: number;
  downPaymentPercent: number;
  ltvPercent: number;
  monthlyPrincipalAndInterest: number;
  monthlyPropertyTax: number;
  monthlyHomeInsurance: number;
  monthlyPmi: number;
  monthlyHoa: number;
  additionalMonthlyCosts: number;
  totalMonthlyPayment: number;
  totalPrincipalPaid: number;
  totalInterestPaid: number;
  totalLoanCost: number; // principal + interest
  totalOutOfPocketWithEscrow: number;
  pmiApplied: boolean;
  schedule: AmortizationRow[];
  yearlySummary: {
    year: number;
    principalPaid: number;
    interestPaid: number;
    endingBalance: number;
  }[];
  errors: string[];
}

export function calculateMonthlyPI(
  principal: number,
  annualRatePercent: number,
  termYears: number
): number {
  const p = sanitizePositive(principal);
  const years = clampNumber(termYears, 1, 50);
  const n = Math.round(years * 12);
  if (p <= 0 || n <= 0) return 0;

  const monthlyRate = sanitizePositive(annualRatePercent) / 100 / 12;
  if (monthlyRate === 0) {
    return p / n;
  }
  const factor = Math.pow(1 + monthlyRate, n);
  return (p * (monthlyRate * factor)) / (factor - 1);
}

export function calculateMortgage(raw: MortgageInput): MortgageResult {
  const errors: string[] = [];
  const homePrice = sanitizePositive(raw.homePrice);
  const downPaymentAmount = clampNumber(raw.downPaymentAmount, 0, homePrice);
  const interestRateAnnual = clampNumber(raw.interestRateAnnual, 0, 30);
  const loanTermYears = clampNumber(Math.round(raw.loanTermYears), 1, 50);

  if (homePrice <= 0) errors.push("Home purchase price must be greater than $0.");
  if (raw.downPaymentAmount > homePrice) {
    errors.push("Down payment cannot exceed the home purchase price.");
  }

  const loanAmount = Math.max(0, homePrice - downPaymentAmount);
  const downPaymentPercent = homePrice > 0 ? (downPaymentAmount / homePrice) * 100 : 0;
  const ltvPercent = homePrice > 0 ? (loanAmount / homePrice) * 100 : 0;

  const monthlyPI = calculateMonthlyPI(loanAmount, interestRateAnnual, loanTermYears);
  const monthlyPropertyTax = sanitizePositive(raw.annualPropertyTax) / 12;
  const monthlyHomeInsurance = sanitizePositive(raw.annualHomeInsurance) / 12;

  const pmiApplied = raw.enablePmi && ltvPercent > 80 && loanAmount > 0;
  const pmiRate = clampNumber(raw.pmiAnnualRatePercent, 0, 5);
  const monthlyPmi = pmiApplied ? (loanAmount * (pmiRate / 100)) / 12 : 0;

  const monthlyHoa = sanitizePositive(raw.monthlyHoa);
  const additionalMonthlyCosts = sanitizePositive(raw.additionalMonthlyCosts);

  const totalMonthlyPayment =
    monthlyPI +
    monthlyPropertyTax +
    monthlyHomeInsurance +
    monthlyPmi +
    monthlyHoa +
    additionalMonthlyCosts;

  const totalMonths = loanTermYears * 12;
  const monthlyRate = interestRateAnnual / 100 / 12;

  const schedule: AmortizationRow[] = [];
  const yearlyMap = new Map<
    number,
    { year: number; principalPaid: number; interestPaid: number; endingBalance: number }
  >();

  let balance = loanAmount;
  let cumulativePrincipal = 0;
  let cumulativeInterest = 0;

  for (let m = 1; m <= totalMonths; m++) {
    if (balance <= 0.005) break;
    const interest = monthlyRate > 0 ? balance * monthlyRate : 0;
    let principal = monthlyPI - interest;
    if (principal > balance || m === totalMonths) {
      principal = balance;
    }
    const payment = principal + interest;
    balance = Math.max(0, balance - principal);
    cumulativePrincipal += principal;
    cumulativeInterest += interest;

    const year = Math.ceil(m / 12);
    schedule.push({
      month: m,
      year,
      payment,
      principal,
      interest,
      balance,
      cumulativePrincipal,
      cumulativeInterest,
    });

    const existing = yearlyMap.get(year) ?? {
      year,
      principalPaid: 0,
      interestPaid: 0,
      endingBalance: balance,
    };
    existing.principalPaid += principal;
    existing.interestPaid += interest;
    existing.endingBalance = balance;
    yearlyMap.set(year, existing);
  }

  const totalInterestPaid = cumulativeInterest;
  const totalLoanCost = loanAmount + totalInterestPaid;
  const totalOutOfPocketWithEscrow =
    totalLoanCost +
    (monthlyPropertyTax + monthlyHomeInsurance + monthlyHoa + additionalMonthlyCosts) *
      totalMonths +
    monthlyPmi * Math.min(totalMonths, Math.ceil(totalMonths * 0.35));

  return {
    loanAmount,
    downPaymentPercent,
    ltvPercent,
    monthlyPrincipalAndInterest: monthlyPI,
    monthlyPropertyTax,
    monthlyHomeInsurance,
    monthlyPmi,
    monthlyHoa,
    additionalMonthlyCosts,
    totalMonthlyPayment,
    totalPrincipalPaid: loanAmount,
    totalInterestPaid,
    totalLoanCost,
    totalOutOfPocketWithEscrow,
    pmiApplied,
    schedule,
    yearlySummary: Array.from(yearlyMap.values()),
    errors,
  };
}
