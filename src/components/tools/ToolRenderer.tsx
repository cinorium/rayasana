"use client";

import React from "react";
import type { ClientConfig, ProductSlug } from "@/types/platform";
import { ThemeScope } from "@/components/engine/ThemeScope";
import { MortgageCalculatorTool } from "./MortgageCalculatorTool";
import { PropertyInvestmentTool } from "./PropertyInvestmentTool";
import { LegalFeeTool } from "./LegalFeeTool";
import { EstimatorTool } from "./EstimatorTool";
import { LeadCapture } from "./LeadCapture";
import { ESTIMATORS, type EstimatorSlug } from "@/lib/estimators/definitions";

export function ToolRenderer({
  slug,
  client,
}: {
  slug: ProductSlug;
  client: ClientConfig;
}) {
  return (
    <ThemeScope clientId={client.id} theme={client.theme}>
      {slug === "mortgage-calculator" && <MortgageCalculatorTool client={client} />}
      {slug === "property-investment-calculator" && <PropertyInvestmentTool client={client} />}
      {slug === "legal-fee-calculator" && <LegalFeeTool client={client} />}
      {slug in ESTIMATORS ? (
        <EstimatorTool slug={slug as EstimatorSlug} client={client} />
      ) : (
        <LeadCapture tool={slug} client={client} />
      )}
    </ThemeScope>
  );
}
