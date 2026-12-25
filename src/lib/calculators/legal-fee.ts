import { sanitizePositive } from "@/lib/format";

export type LegalBillingMethod = "hourly" | "fixed" | "hybrid";

export interface LegalServicePreset {
  id: string;
  label: string;
  defaultMethod: LegalBillingMethod;
  defaultFixedFee: number;
  defaultAttorneyHours: number;
  defaultStaffHours: number;
  defaultExpenses: number;
}

export const LEGAL_SERVICE_PRESETS: LegalServicePreset[] = [
  {
    id: "corporate-formation",
    label: "Business Entity Formation & Governance",
    defaultMethod: "fixed",
    defaultFixedFee: 2250,
    defaultAttorneyHours: 4,
    defaultStaffHours: 3,
    defaultExpenses: 350,
  },
  {
    id: "commercial-contract",
    label: "Commercial Contract Drafting & Review",
    defaultMethod: "hourly",
    defaultFixedFee: 1800,
    defaultAttorneyHours: 8,
    defaultStaffHours: 2.5,
    defaultExpenses: 75,
  },
  {
    id: "real-estate-closing",
    label: "Commercial Real Estate Closing Counsel",
    defaultMethod: "hybrid",
    defaultFixedFee: 2500,
    defaultAttorneyHours: 6,
    defaultStaffHours: 4,
    defaultExpenses: 420,
  },
  {
    id: "estate-planning",
    label: "Comprehensive Estate & Trust Planning",
    defaultMethod: "fixed",
    defaultFixedFee: 3200,
    defaultAttorneyHours: 5,
    defaultStaffHours: 4,
    defaultExpenses: 150,
  },
];

export interface LegalExpenseItem {
  id: string;
  label: string;
  amount: number;
}

export interface LegalFeeInput {
  billingMethod: LegalBillingMethod;
  fixedFeeAmount: number;
  attorneyHourlyRate: number;
  attorneyHours: number;
  staffHourlyRate: number;
  staffHours: number;
  expenses: LegalExpenseItem[];
  retainerAmount: number;
}

export interface LegalFeeLineItem {
  label: string;
  detail: string;
  amount: number;
}

export interface LegalFeeResult {
  fixedFeeSubtotal: number;
  attorneySubtotal: number;
  staffSubtotal: number;
  expensesSubtotal: number;
  estimatedTotalFees: number;
  retainerApplied: number;
  estimatedBalanceDue: number;
  estimatedRetainerRefund: number;
  lineItems: LegalFeeLineItem[];
  errors: string[];
}

export function calculateLegalFee(raw: LegalFeeInput): LegalFeeResult {
  const errors: string[] = [];
  const fixedFeeAmount = sanitizePositive(raw.fixedFeeAmount);
  const attorneyHourlyRate = sanitizePositive(raw.attorneyHourlyRate);
  const attorneyHours = sanitizePositive(raw.attorneyHours);
  const staffHourlyRate = sanitizePositive(raw.staffHourlyRate);
  const staffHours = sanitizePositive(raw.staffHours);
  const retainerAmount = sanitizePositive(raw.retainerAmount);

  const lineItems: LegalFeeLineItem[] = [];

  let fixedFeeSubtotal = 0;
  let attorneySubtotal = 0;
  let staffSubtotal = 0;

  if (raw.billingMethod === "fixed") {
    fixedFeeSubtotal = fixedFeeAmount;
    lineItems.push({
      label: "Fixed Scope Legal Fee",
      detail: "Flat engagement fee for defined deliverables",
      amount: fixedFeeSubtotal,
    });
  } else if (raw.billingMethod === "hourly") {
    attorneySubtotal = attorneyHourlyRate * attorneyHours;
    staffSubtotal = staffHourlyRate * staffHours;
    lineItems.push({
      label: "Attorney Services",
      detail: `${attorneyHours.toFixed(1)} hrs @ $${attorneyHourlyRate.toFixed(2)}/hr`,
      amount: attorneySubtotal,
    });
    if (staffSubtotal > 0) {
      lineItems.push({
        label: "Paralegal & Legal Staff",
        detail: `${staffHours.toFixed(1)} hrs @ $${staffHourlyRate.toFixed(2)}/hr`,
        amount: staffSubtotal,
      });
    }
  } else {
    // Hybrid: base fixed fee + estimated hourly advisory/litigation hours
    fixedFeeSubtotal = fixedFeeAmount;
    attorneySubtotal = attorneyHourlyRate * attorneyHours;
    staffSubtotal = staffHourlyRate * staffHours;
    lineItems.push({
      label: "Base Fixed Fee Component",
      detail: "Core matter preparation & filing scope",
      amount: fixedFeeSubtotal,
    });
    if (attorneySubtotal > 0) {
      lineItems.push({
        label: "Additional Attorney Hours",
        detail: `${attorneyHours.toFixed(1)} hrs @ $${attorneyHourlyRate.toFixed(2)}/hr`,
        amount: attorneySubtotal,
      });
    }
    if (staffSubtotal > 0) {
      lineItems.push({
        label: "Paralegal & Staff Support",
        detail: `${staffHours.toFixed(1)} hrs @ $${staffHourlyRate.toFixed(2)}/hr`,
        amount: staffSubtotal,
      });
    }
  }

  let expensesSubtotal = 0;
  for (const exp of raw.expenses) {
    const amt = sanitizePositive(exp.amount);
    if (amt > 0) {
      expensesSubtotal += amt;
      lineItems.push({
        label: exp.label.trim() || "Case Disbursement / Filing Fee",
        detail: "Estimated third-party cost",
        amount: amt,
      });
    }
  }

  const estimatedTotalFees =
    fixedFeeSubtotal + attorneySubtotal + staffSubtotal + expensesSubtotal;

  if (estimatedTotalFees <= 0) {
    errors.push("Enter at least one fee component or hourly estimate.");
  }

  const retainerApplied = Math.min(retainerAmount, estimatedTotalFees);
  const estimatedBalanceDue = Math.max(0, estimatedTotalFees - retainerAmount);
  const estimatedRetainerRefund = Math.max(0, retainerAmount - estimatedTotalFees);

  return {
    fixedFeeSubtotal,
    attorneySubtotal,
    staffSubtotal,
    expensesSubtotal,
    estimatedTotalFees,
    retainerApplied,
    estimatedBalanceDue,
    estimatedRetainerRefund,
    lineItems,
    errors,
  };
}
