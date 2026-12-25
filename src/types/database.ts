export type AccountType = "individual" | "business";
export type PlatformRole = "customer" | "admin";
export type OrganizationRole = "owner" | "admin" | "member" | "viewer";

export type ProductType =
  | "calculator"
  | "software"
  | "web_app"
  | "integration"
  | "service";

export type PublicationStatus = "draft" | "published" | "archived";
export type BillingModel =
  | "one_time"
  | "monthly"
  | "quarterly"
  | "annual"
  | "custom";

export type DiscountType = "percent" | "fixed";
export type DiscountScope =
  | "customer"
  | "returning_customer"
  | "product"
  | "order";

export type DiscountStackingPolicy =
  | "stack_with_cap"
  | "best_discount_only";

export type CouponScope = "all" | "product" | "category" | "bundle";

export type OrderStatus =
  | "pending_payment"
  | "payment_submitted"
  | "under_verification"
  | "paid"
  | "approved"
  | "rejected"
  | "cancelled"
  | "refunded";

export type PaymentMethodType = "bank_transfer" | "gateway";
export type PaymentStatus = "submitted" | "verified" | "rejected" | "refunded";

export type SubscriptionStatus =
  | "active"
  | "past_due"
  | "paused"
  | "expired"
  | "cancelled";

export type ServiceType = "hosting" | "maintenance" | "managed_bundle";
export type LicenseDeploymentType = "hosted" | "self_hosted";
export type LicenseStatus =
  | "pending"
  | "active"
  | "suspended"
  | "expired"
  | "revoked";

export type EntitlementSourceType =
  | "order"
  | "subscription"
  | "license"
  | "admin_grant";

export type InquiryStatus =
  | "new"
  | "reviewing"
  | "scheduled"
  | "quoted"
  | "closed";

export type PreferredContactMethod = "email" | "whatsapp" | "video_call";

export interface PricingQuoteInputItem {
  productId: string;
  categoryId?: string;
  title: string;
  unitPriceCents: number;
  quantity: number;
  customizationPriceCents?: number;
  /** False for bundles/services that should not count toward quantity bundle tiers */
  countsTowardBundle?: boolean;
}

export interface BundleTierRule {
  id: string;
  minQuantity: number;
  maxQuantity: number | null;
  discountType: DiscountType;
  discountValue: number; // percent (e.g. 5 for 5%) or cents when fixed
  isActive: boolean;
}

export interface ApplicableDiscountRule {
  id: string;
  scope: DiscountScope;
  label: string;
  discountType: DiscountType;
  discountValue: number;
  productId?: string | null;
  isActive: boolean;
  startsAt?: string | null;
  endsAt?: string | null;
}

export interface ApplicableCoupon {
  id: string;
  code: string;
  discountType: DiscountType;
  discountValue: number;
  appliesTo: CouponScope;
  targetProductIds?: string[];
  targetCategoryIds?: string[];
  minSubtotalCents?: number;
  isActive: boolean;
  startsAt?: string | null;
  endsAt?: string | null;
}

export interface AppliedDiscountLine {
  sourceType: "bundle" | "customer" | "product" | "order" | "coupon";
  label: string;
  amountCents: number;
  ruleRefId?: string;
}

export interface PricingQuoteResult {
  currency: string;
  subtotalCents: number;
  customizationTotalCents: number;
  grossTotalCents: number;
  bundleDiscountCents: number;
  customerDiscountCents: number;
  couponDiscountCents: number;
  totalDiscountCents: number;
  finalTotalCents: number;
  stackingPolicy: DiscountStackingPolicy;
  appliedDiscounts: AppliedDiscountLine[];
}
