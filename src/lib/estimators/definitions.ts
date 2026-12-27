import { calculateMonthlyPI } from "../calculators/mortgage";
import { clampNumber, formatCurrency } from "../format";
import type { EstimatorDefinition, EstimatorField, EstimatorValues } from "./types";

// Default rates are editable starting assumptions, not market data.
// Each licensed client replaces them with their own price book.

const num = (v: EstimatorValues, key: string, max = 100_000_000) =>
  clampNumber(Number(v[key]), 0, max);

const field = (
  key: string,
  label: string,
  group: string,
  def: number,
  extra: Partial<EstimatorField> = {}
): EstimatorField => ({ key, label, group, type: "number", default: def, min: 0, ...extra });

const select = (
  key: string,
  label: string,
  group: string,
  options: [string, string][],
  def: string = options[0][0]
): EstimatorField => ({
  key,
  label,
  group,
  type: "select",
  default: def,
  options: options.map(([value, text]) => ({ value, label: text })),
});

const toggle = (key: string, label: string, group: string, def = false): EstimatorField => ({
  key,
  label,
  group,
  type: "toggle",
  default: def,
});

const range = (total: number) =>
  `Typical range ${formatCurrency(total * 0.88)} – ${formatCurrency(total * 1.12)}`;

const sum = (items: { value: number }[]) => items.reduce((a, b) => a + b.value, 0);

const QUOTE_NOTE =
  "Estimate only. It is not a binding quote; final pricing requires an on-site assessment.";

export const hvacEstimator: EstimatorDefinition = {
  title: "HVAC Replacement Estimator",
  subtitle: "System sizing and installed price range",
  disclaimer: `${QUOTE_NOTE} Sizing is a rule of thumb and does not replace a Manual J load calculation.`,
  fields: [
    field("sqft", "Conditioned area", "Your home", 1800, { max: 10000, step: 50, suffix: "sq ft" }),
    select("climate", "Climate", "Your home", [["moderate", "Moderate"], ["hot", "Hot"], ["cold", "Cold"]]),
    select("insulation", "Insulation", "Your home", [["average", "Average"], ["poor", "Poor"], ["good", "Good"]]),
    select("system", "System type", "Equipment", [["ac-furnace", "AC + furnace"], ["heat-pump", "Heat pump"], ["ac", "AC only"]]),
    select("efficiency", "Efficiency tier", "Equipment", [["standard", "Standard"], ["high", "High efficiency"], ["premium", "Premium"]]),
    toggle("ductwork", "Replace ductwork", "Equipment"),
    field("ratePerTon", "Installed price per ton", "Your pricing", 2800, { prefix: "$", step: 100 }),
    field("ductPrice", "Ductwork price", "Your pricing", 3500, { prefix: "$", step: 100 }),
  ],
  compute(v) {
    const sqft = num(v, "sqft", 10000);
    const perTon = v.climate === "hot" ? 500 : v.climate === "cold" ? 700 : 600;
    const insulation = v.insulation === "poor" ? 1.15 : v.insulation === "good" ? 0.9 : 1;
    const tons = clampNumber(Math.round(((sqft * insulation) / perTon) * 2) / 2, 1.5, 5);
    const systemFactor = v.system === "ac" ? 0.65 : v.system === "heat-pump" ? 1.1 : 1;
    const efficiency = v.efficiency === "premium" ? 1.35 : v.efficiency === "high" ? 1.18 : 1;
    const breakdown = [
      { label: "Equipment & install", value: tons * num(v, "ratePerTon") * systemFactor },
      { label: "Efficiency upgrade", value: tons * num(v, "ratePerTon") * systemFactor * (efficiency - 1) },
      { label: "Ductwork", value: v.ductwork ? num(v, "ductPrice") : 0 },
    ];
    const total = sum(breakdown);
    return {
      headlineLabel: "Estimated installed price",
      headline: formatCurrency(total),
      sublabel: range(total),
      stats: [
        { label: "Suggested size", value: `${tons} tons` },
        { label: "Approx. capacity", value: `${(tons * 12000).toLocaleString("en-US")} BTU/h` },
      ],
      breakdown,
    };
  },
};

export const roofingEstimator: EstimatorDefinition = {
  title: "Roof Replacement Estimator",
  subtitle: "Roof area, squares and installed price range",
  disclaimer: QUOTE_NOTE,
  fields: [
    field("footprint", "Home footprint", "Your roof", 1600, { max: 20000, step: 50, suffix: "sq ft" }),
    select("pitch", "Roof pitch", "Your roof", [["medium", "Medium"], ["low", "Low"], ["steep", "Steep"]]),
    select("material", "Material", "Your roof", [["asphalt", "Asphalt shingle"], ["metal", "Metal"], ["tile", "Tile"]]),
    field("layers", "Old layers to remove", "Your roof", 1, { max: 3, step: 1 }),
    field("asphaltRate", "Asphalt, per square", "Your pricing", 450, { prefix: "$", step: 10 }),
    field("metalRate", "Metal, per square", "Your pricing", 950, { prefix: "$", step: 10 }),
    field("tileRate", "Tile, per square", "Your pricing", 1200, { prefix: "$", step: 10 }),
    field("tearRate", "Tear-off, per square per layer", "Your pricing", 75, { prefix: "$", step: 5 }),
  ],
  compute(v) {
    const pitch = v.pitch === "steep" ? 1.3 : v.pitch === "low" ? 1.05 : 1.15;
    const squares = (num(v, "footprint", 20000) * pitch * 1.1) / 100;
    const rate = num(v, v.material === "metal" ? "metalRate" : v.material === "tile" ? "tileRate" : "asphaltRate");
    const breakdown = [
      { label: "New roof", value: squares * rate },
      { label: "Tear-off & disposal", value: squares * num(v, "tearRate") * num(v, "layers", 3) },
    ];
    const total = sum(breakdown);
    return {
      headlineLabel: "Estimated roof price",
      headline: formatCurrency(total),
      sublabel: range(total),
      stats: [
        { label: "Roofing squares", value: squares.toFixed(1) },
        { label: "Includes waste", value: "10%" },
      ],
      breakdown,
    };
  },
};

export const solarEstimator: EstimatorDefinition = {
  title: "Solar Savings Estimator",
  subtitle: "System size, cost and simple payback",
  disclaimer:
    "Estimate only. Production depends on roof orientation, shading and weather; savings depend on utility rules. Confirm current tax incentives with a tax professional.",
  fields: [
    field("bill", "Average monthly electric bill", "Your usage", 180, { prefix: "$", max: 100000, step: 10 }),
    field("rate", "Electricity rate per kWh", "Your usage", 0.17, { prefix: "$", max: 2, step: 0.01 }),
    field("sun", "Peak sun hours per day", "Your usage", 4.5, { max: 8, step: 0.1 }),
    field("offset", "Bill offset target", "System", 90, { suffix: "%", max: 100, step: 5 }),
    field("costPerWatt", "Installed cost per watt", "Your pricing", 2.9, { prefix: "$", max: 10, step: 0.05 }),
    field("incentive", "Incentives", "Your pricing", 0, { suffix: "%", max: 100, step: 1 }),
  ],
  compute(v) {
    const rate = num(v, "rate", 2);
    const annualKwh = rate > 0 ? (num(v, "bill", 100000) * 12) / rate : 0;
    const offset = num(v, "offset", 100) / 100;
    const sun = num(v, "sun", 8);
    const kw = sun > 0 ? (annualKwh * offset) / (sun * 365 * 0.8) : 0;
    const gross = kw * 1000 * num(v, "costPerWatt", 10);
    const incentive = gross * (num(v, "incentive", 100) / 100);
    const net = gross - incentive;
    const savings = annualKwh * offset * rate;
    return {
      headlineLabel: "Estimated first-year savings",
      headline: formatCurrency(savings),
      sublabel: savings > 0 ? `Simple payback about ${(net / savings).toFixed(1)} years` : undefined,
      stats: [
        { label: "System size", value: `${kw.toFixed(1)} kW` },
        { label: "Net system cost", value: formatCurrency(net) },
      ],
      breakdown: [
        { label: "Your net cost", value: net },
        { label: "Incentives", value: incentive },
      ],
    };
  },
};

export const electricalEstimator: EstimatorDefinition = {
  title: "EV Charger & Panel Estimator",
  subtitle: "Level 2 charger installation and panel upgrade pricing",
  disclaimer: `${QUOTE_NOTE} A licensed electrician must verify panel capacity and local code requirements.`,
  fields: [
    select("charger", "Charger", "Project", [["level2", "Level 2 (240V)"], ["outlet", "240V outlet only"]]),
    field("run", "Wire run from panel", "Project", 30, { max: 500, step: 5, suffix: "ft" }),
    toggle("panel", "Upgrade panel to 200A", "Project"),
    toggle("trench", "Detached garage (trenching)", "Project"),
    field("chargerPrice", "Charger hardware", "Your pricing", 600, { prefix: "$", step: 25 }),
    field("labor", "Base installation labor", "Your pricing", 650, { prefix: "$", step: 25 }),
    field("perFoot", "Wiring per foot", "Your pricing", 14, { prefix: "$", step: 1 }),
    field("panelPrice", "Panel upgrade", "Your pricing", 2800, { prefix: "$", step: 100 }),
    field("trenchPrice", "Trenching", "Your pricing", 1200, { prefix: "$", step: 50 }),
    field("permit", "Permit & inspection", "Your pricing", 200, { prefix: "$", step: 25 }),
  ],
  compute(v) {
    const breakdown = [
      { label: "Hardware", value: v.charger === "level2" ? num(v, "chargerPrice") : 0 },
      { label: "Labor & wiring", value: num(v, "labor") + num(v, "run", 500) * num(v, "perFoot") },
      { label: "Panel upgrade", value: v.panel ? num(v, "panelPrice") : 0 },
      { label: "Trenching", value: v.trench ? num(v, "trenchPrice") : 0 },
      { label: "Permit", value: num(v, "permit") },
    ];
    const total = sum(breakdown);
    return {
      headlineLabel: "Estimated project price",
      headline: formatCurrency(total),
      sublabel: range(total),
      stats: [
        { label: "Wire run", value: `${num(v, "run", 500)} ft` },
        { label: "Panel upgrade", value: v.panel ? "Included" : "Not included" },
      ],
      breakdown,
    };
  },
};

export const plumbingEstimator: EstimatorDefinition = {
  title: "Water Heater Replacement Estimator",
  subtitle: "Tank, tankless and heat pump installed pricing",
  disclaimer: QUOTE_NOTE,
  fields: [
    select("type", "Water heater type", "Your home", [["tank", "Tank"], ["tankless", "Tankless"], ["heatpump", "Heat pump"]]),
    field("people", "People in the home", "Your home", 3, { min: 1, max: 12, step: 1 }),
    toggle("relocate", "Move to a new location", "Your home"),
    toggle("lines", "Gas or electrical line upgrade", "Your home"),
    field("tankPrice", "Tank, installed", "Your pricing", 1600, { prefix: "$", step: 50 }),
    field("tanklessPrice", "Tankless, installed", "Your pricing", 3600, { prefix: "$", step: 50 }),
    field("heatPumpPrice", "Heat pump, installed", "Your pricing", 4200, { prefix: "$", step: 50 }),
    field("relocatePrice", "Relocation", "Your pricing", 900, { prefix: "$", step: 50 }),
    field("linePrice", "Line upgrade", "Your pricing", 650, { prefix: "$", step: 50 }),
  ],
  compute(v) {
    const people = clampNumber(Number(v.people), 1, 12);
    const gallons = people <= 2 ? 40 : people <= 4 ? 50 : 75;
    const key = v.type === "tankless" ? "tanklessPrice" : v.type === "heatpump" ? "heatPumpPrice" : "tankPrice";
    const size = v.type !== "tankless" && gallons === 75 ? 1.25 : 1;
    const breakdown = [
      { label: "Unit & installation", value: num(v, key) * size },
      { label: "Relocation", value: v.relocate ? num(v, "relocatePrice") : 0 },
      { label: "Line upgrade", value: v.lines ? num(v, "linePrice") : 0 },
    ];
    const total = sum(breakdown);
    return {
      headlineLabel: "Estimated installed price",
      headline: formatCurrency(total),
      sublabel: range(total),
      stats: [
        {
          label: "Suggested size",
          value: v.type === "tankless" ? `${people <= 2 ? "6–7" : people <= 4 ? "8–9" : "10+"} GPM` : `${gallons} gallons`,
        },
        { label: "Household", value: `${people} people` },
      ],
      breakdown,
    };
  },
};

export const refinanceEstimator: EstimatorDefinition = {
  title: "Refinance Break-Even Calculator",
  subtitle: "Monthly savings, break-even point and interest difference",
  disclaimer:
    "Educational estimate only. It is not a Loan Estimate or an offer to lend. Principal and interest only.",
  fields: [
    field("balance", "Current loan balance", "Current loan", 320000, { prefix: "$", step: 1000 }),
    field("oldRate", "Current interest rate", "Current loan", 7.25, { suffix: "%", max: 25, step: 0.05 }),
    field("oldYears", "Years remaining", "Current loan", 27, { min: 1, max: 40, step: 1 }),
    field("newRate", "New interest rate", "New loan", 6.25, { suffix: "%", max: 25, step: 0.05 }),
    select("newYears", "New term", "New loan", [["30", "30 years"], ["20", "20 years"], ["15", "15 years"]]),
    field("costs", "Closing costs (paid upfront)", "New loan", 6000, { prefix: "$", step: 250 }),
  ],
  compute(v) {
    const balance = num(v, "balance");
    const oldYears = clampNumber(Number(v.oldYears), 1, 40);
    const newYears = Number(v.newYears) || 30;
    const oldPay = calculateMonthlyPI(balance, num(v, "oldRate", 25), oldYears);
    const newPay = calculateMonthlyPI(balance, num(v, "newRate", 25), newYears);
    const costs = num(v, "costs");
    const monthly = oldPay - newPay;
    const oldInterest = oldPay * oldYears * 12 - balance;
    const newInterest = newPay * newYears * 12 - balance;
    const net = oldInterest - newInterest - costs;
    return {
      headlineLabel: monthly >= 0 ? "Estimated monthly savings" : "Estimated monthly increase",
      headline: formatCurrency(Math.abs(monthly)),
      sublabel:
        monthly > 0
          ? `Closing costs recovered in ${Math.ceil(costs / monthly)} months`
          : "No monthly break-even with these terms",
      stats: [
        { label: "New payment (P&I)", value: formatCurrency(newPay) },
        { label: net >= 0 ? "Lifetime savings after costs" : "Lifetime extra cost", value: formatCurrency(Math.abs(net)) },
      ],
      breakdown: [
        { label: "Principal", value: balance },
        { label: "New total interest", value: newInterest },
        { label: "Closing costs", value: costs },
      ],
    };
  },
};

export const affordabilityEstimator: EstimatorDefinition = {
  title: "Home Affordability Calculator",
  subtitle: "Maximum home price from income, debts and down payment",
  disclaimer:
    "Educational estimate only. It is not a pre-approval. Lenders apply their own underwriting and debt-to-income limits. PMI is not included.",
  fields: [
    field("income", "Gross annual income", "Your finances", 110000, { prefix: "$", step: 1000 }),
    field("debts", "Monthly debt payments", "Your finances", 450, { prefix: "$", step: 25 }),
    field("down", "Down payment", "Your finances", 60000, { prefix: "$", step: 1000 }),
    field("rate", "Interest rate", "Loan", 6.5, { suffix: "%", max: 25, step: 0.05 }),
    select("years", "Term", "Loan", [["30", "30 years"], ["20", "20 years"], ["15", "15 years"]]),
    field("dti", "Maximum debt-to-income", "Loan", 36, { suffix: "%", max: 60, step: 1 }),
    field("tax", "Property tax rate (yearly)", "Costs", 1.1, { suffix: "%", max: 5, step: 0.05 }),
    field("insurance", "Home insurance (yearly)", "Costs", 1800, { prefix: "$", step: 100 }),
  ],
  compute(v) {
    const budget = Math.max(
      0,
      (num(v, "income") / 12) * (num(v, "dti", 60) / 100) - num(v, "debts")
    );
    const down = num(v, "down");
    const insurance = num(v, "insurance") / 12;
    const taxRate = num(v, "tax", 5) / 100 / 12;
    // Monthly P&I per borrowed dollar
    const factor = calculateMonthlyPI(1, num(v, "rate", 25), Number(v.years) || 30);
    // budget = (price - down) * factor + price * taxRate + insurance
    const price = Math.max(down, (budget - insurance + down * factor) / (factor + taxRate));
    const loan = price - down;
    const pi = loan * factor;
    const tax = price * taxRate;
    return {
      headlineLabel: "Estimated maximum home price",
      headline: formatCurrency(price),
      sublabel: `Loan amount ${formatCurrency(loan)}`,
      stats: [
        { label: "Monthly housing budget", value: formatCurrency(budget) },
        { label: "Down payment", value: price > 0 ? `${((down / price) * 100).toFixed(1)}%` : "0%" },
      ],
      breakdown: [
        { label: "Principal & interest", value: pi },
        { label: "Property tax", value: tax },
        { label: "Insurance", value: loan > 0 ? insurance : 0 },
      ],
    };
  },
};

export const ESTIMATORS = {
  "hvac-estimator": hvacEstimator,
  "roofing-estimator": roofingEstimator,
  "solar-savings-estimator": solarEstimator,
  "ev-charger-estimator": electricalEstimator,
  "water-heater-estimator": plumbingEstimator,
  "refinance-calculator": refinanceEstimator,
  "home-affordability-calculator": affordabilityEstimator,
} as const;

export type EstimatorSlug = keyof typeof ESTIMATORS;

export function defaultValues(def: EstimatorDefinition, overrides: EstimatorValues = {}) {
  const values: EstimatorValues = {};
  for (const f of def.fields) values[f.key] = overrides[f.key] ?? f.default;
  return values;
}
