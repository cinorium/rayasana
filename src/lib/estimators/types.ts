export interface EstimatorField {
  key: string;
  label: string;
  group: string;
  type: "number" | "select" | "toggle";
  default: number | string | boolean;
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  options?: { label: string; value: string }[];
}

export type EstimatorValues = Record<string, number | string | boolean>;

export interface EstimatorResult {
  headlineLabel: string;
  headline: string;
  sublabel?: string;
  stats: { label: string; value: string }[];
  /** Dollar amounts, shown in the donut chart. */
  breakdown: { label: string; value: number }[];
}

export interface EstimatorDefinition {
  title: string;
  subtitle: string;
  disclaimer: string;
  fields: EstimatorField[];
  compute: (values: EstimatorValues) => EstimatorResult;
}
