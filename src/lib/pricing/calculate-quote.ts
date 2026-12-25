import type {
  ApplicableCoupon,
  ApplicableDiscountRule,
  AppliedDiscountLine,
  BundleTierRule,
  DiscountStackingPolicy,
  DiscountType,
  PricingQuoteInputItem,
  PricingQuoteResult,
} from "@/types/database";

export interface CalculateQuoteInput {
  items: PricingQuoteInputItem[];
  bundleTiers?: BundleTierRule[];
  discountRules?: ApplicableDiscountRule[];
  coupon?: ApplicableCoupon | null;
  currency?: string;
  /** Configurable stacking behavior (defaults to stack_with_cap) */
  stackingPolicy?: DiscountStackingPolicy;
  /** Optional safety cap when stackingPolicy is stack_with_cap (0–100) */
  maxTotalDiscountPercent?: number;
  /** Evaluation timestamp for deterministic date-window checks */
  now?: Date;
}

function isWithinDateWindow(
  startsAt: string | null | undefined,
  endsAt: string | null | undefined,
  nowMs: number
): boolean {
  if (startsAt && nowMs < new Date(startsAt).getTime()) return false;
  if (endsAt && nowMs > new Date(endsAt).getTime()) return false;
  return true;
}

function computeDiscountAmountCents(
  baseCents: number,
  discountType: DiscountType,
  discountValue: number
): number {
  const safeBase = Math.max(0, Math.round(baseCents));
  const safeValue = Math.max(0, discountValue);

  if (discountType === "percent") {
    const pct = Math.min(100, safeValue);
    return Math.round((safeBase * pct) / 100);
  }

  return Math.min(safeBase, Math.round(safeValue));
}

function selectBundleTier(
  bundleTiers: BundleTierRule[],
  qualifyingQty: number
): BundleTierRule | null {
  if (qualifyingQty <= 0) return null;

  const matching = bundleTiers.filter(
    (tier) =>
      tier.isActive &&
      qualifyingQty >= tier.minQuantity &&
      (tier.maxQuantity === null || qualifyingQty <= tier.maxQuantity)
  );

  if (matching.length === 0) return null;

  // Prefer the highest minQuantity tier when multiple rules match
  return matching.sort((a, b) => b.minQuantity - a.minQuantity)[0];
}

/**
 * Pure, server-authoritative quote & discount engine.
 *
 * SECURITY: Always pass authoritative prices, bundle tiers, discount rules,
 * and coupons loaded from the database on the server. Never trust values from
 * the browser.
 */
export function calculateQuote(input: CalculateQuoteInput): PricingQuoteResult {
  const currency = input.currency || "USD";
  const stackingPolicy: DiscountStackingPolicy =
    input.stackingPolicy || "stack_with_cap";
  let maxPercent: number | null = null;
  if (stackingPolicy === "stack_with_cap") {
    if (
      typeof input.maxTotalDiscountPercent !== "number" ||
      !Number.isFinite(input.maxTotalDiscountPercent) ||
      input.maxTotalDiscountPercent < 0 ||
      input.maxTotalDiscountPercent > 100
    ) {
      throw new Error(
        "maxTotalDiscountPercent must be an explicit finite number between 0 and 100 when stackingPolicy is 'stack_with_cap'."
      );
    }
    maxPercent = input.maxTotalDiscountPercent;
  }
  const nowMs = (input.now ?? new Date()).getTime();

  let subtotalCents = 0;
  let customizationTotalCents = 0;
  let qualifyingBundleQty = 0;
  let qualifyingBundleSubtotalCents = 0;

  for (const item of input.items) {
    const qty = Math.max(0, Math.floor(item.quantity));
    if (qty === 0) continue;

    const unit = Math.max(0, Math.round(item.unitPriceCents));
    const cust = Math.max(0, Math.round(item.customizationPriceCents ?? 0));

    subtotalCents += unit * qty;
    customizationTotalCents += cust * qty;

    if (item.countsTowardBundle !== false) {
      qualifyingBundleQty += qty;
      qualifyingBundleSubtotalCents += unit * qty;
    }
  }

  const grossTotalCents = subtotalCents + customizationTotalCents;

  // 1. Cross-category bundle discount tier
  const bundleTier = selectBundleTier(
    input.bundleTiers ?? [],
    qualifyingBundleQty
  );
  const bundleCandidate: AppliedDiscountLine | null = bundleTier
    ? {
        sourceType: "bundle",
        label:
          bundleTier.discountType === "percent"
            ? `Bundle Discount (${bundleTier.discountValue}% off ${qualifyingBundleQty} tools)`
            : `Bundle Discount (${qualifyingBundleQty} tools)`,
        amountCents: computeDiscountAmountCents(
          qualifyingBundleSubtotalCents,
          bundleTier.discountType,
          bundleTier.discountValue
        ),
        ruleRefId: bundleTier.id,
      }
    : null;

  // 2. Customer / returning customer / product / order discount rules
  const ruleCandidates: AppliedDiscountLine[] = [];
  for (const rule of input.discountRules ?? []) {
    if (!rule.isActive) continue;
    if (!isWithinDateWindow(rule.startsAt, rule.endsAt, nowMs)) continue;

    let eligibleBase = subtotalCents;
    if (rule.scope === "product") {
      if (!rule.productId) continue;
      eligibleBase = input.items
        .filter((i) => i.productId === rule.productId)
        .reduce(
          (sum, i) =>
            sum + Math.max(0, Math.round(i.unitPriceCents)) * Math.max(0, Math.floor(i.quantity)),
          0
        );
    }

    if (eligibleBase <= 0) continue;

    const amountCents = computeDiscountAmountCents(
      eligibleBase,
      rule.discountType,
      rule.discountValue
    );

    if (amountCents > 0) {
      ruleCandidates.push({
        sourceType:
          rule.scope === "returning_customer" ? "customer" : rule.scope,
        label: rule.label,
        amountCents,
        ruleRefId: rule.id,
      });
    }
  }

  // 3. Server-validated coupon
  let couponCandidate: AppliedDiscountLine | null = null;
  const coupon = input.coupon;
  if (
    coupon &&
    coupon.isActive &&
    isWithinDateWindow(coupon.startsAt, coupon.endsAt, nowMs) &&
    subtotalCents >= (coupon.minSubtotalCents ?? 0)
  ) {
    let couponBase = subtotalCents;

    if (coupon.appliesTo === "product") {
      const ids = new Set(coupon.targetProductIds ?? []);
      couponBase = input.items
        .filter((i) => ids.has(i.productId))
        .reduce(
          (sum, i) =>
            sum + Math.max(0, Math.round(i.unitPriceCents)) * Math.max(0, Math.floor(i.quantity)),
          0
        );
    } else if (coupon.appliesTo === "category") {
      const catIds = new Set(coupon.targetCategoryIds ?? []);
      couponBase = input.items
        .filter((i) => i.categoryId && catIds.has(i.categoryId))
        .reduce(
          (sum, i) =>
            sum + Math.max(0, Math.round(i.unitPriceCents)) * Math.max(0, Math.floor(i.quantity)),
          0
        );
    } else if (coupon.appliesTo === "bundle") {
      couponBase = qualifyingBundleQty >= 2 ? qualifyingBundleSubtotalCents : 0;
    }

    const couponAmount = computeDiscountAmountCents(
      couponBase,
      coupon.discountType,
      coupon.discountValue
    );

    if (couponAmount > 0) {
      couponCandidate = {
        sourceType: "coupon",
        label: `Coupon ${coupon.code.toUpperCase()}`,
        amountCents: couponAmount,
        ruleRefId: coupon.id,
      };
    }
  }

  const allCandidates: AppliedDiscountLine[] = [
    ...(bundleCandidate && bundleCandidate.amountCents > 0 ? [bundleCandidate] : []),
    ...ruleCandidates,
    ...(couponCandidate ? [couponCandidate] : []),
  ];

  // 4. Apply stacking policy
  let appliedDiscounts: AppliedDiscountLine[] = [];

  if (stackingPolicy === "best_discount_only") {
    if (allCandidates.length > 0) {
      const best = allCandidates.reduce((prev, curr) =>
        curr.amountCents > prev.amountCents ? curr : prev
      );
      appliedDiscounts = [best];
    }
  } else {
    const capPercent = maxPercent as number;
    const capCents = Math.min(
      subtotalCents,
      Math.round((subtotalCents * capPercent) / 100)
    );
    let remaining = capCents;

    for (const candidate of allCandidates) {
      if (remaining <= 0) break;
      const clampedAmount = Math.min(candidate.amountCents, remaining);
      if (clampedAmount > 0) {
        appliedDiscounts.push({
          ...candidate,
          amountCents: clampedAmount,
        });
        remaining -= clampedAmount;
      }
    }
  }

  const bundleDiscountCents = appliedDiscounts
    .filter((d) => d.sourceType === "bundle")
    .reduce((sum, d) => sum + d.amountCents, 0);

  const customerDiscountCents = appliedDiscounts
    .filter((d) => d.sourceType === "customer" || d.sourceType === "product" || d.sourceType === "order")
    .reduce((sum, d) => sum + d.amountCents, 0);

  const couponDiscountCents = appliedDiscounts
    .filter((d) => d.sourceType === "coupon")
    .reduce((sum, d) => sum + d.amountCents, 0);

  const totalDiscountCents =
    bundleDiscountCents + customerDiscountCents + couponDiscountCents;

  const finalTotalCents = Math.max(0, grossTotalCents - totalDiscountCents);

  return {
    currency,
    subtotalCents,
    customizationTotalCents,
    grossTotalCents,
    bundleDiscountCents,
    customerDiscountCents,
    couponDiscountCents,
    totalDiscountCents,
    finalTotalCents,
    stackingPolicy,
    appliedDiscounts,
  };
}
