"use client";

import React from "react";
import type { ClientConfig, ProductSlug } from "@/types/platform";
import { ThemeScope } from "@/components/engine/ThemeScope";
import { MortgageCalculatorTool } from "./MortgageCalculatorTool";
import { PropertyInvestmentTool } from "./PropertyInvestmentTool";
import { LegalFeeTool } from "./LegalFeeTool";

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
    </ThemeScope>
  );
}
