import type { Quote } from "@/config/pricing";

/**
 * Payment providers. Only "manual" exists today. To add a bank gateway
 * (e.g. Meezan Bank), implement PaymentProvider in its own file, register it
 * below and set PAYMENT_PROVIDER. The cart and API do not need to change.
 */
export interface CheckoutRequest {
  referenceId: string;
  email: string;
  quote: Quote;
}

export interface CheckoutResult {
  /** Present for online gateways: send the buyer here to pay. */
  redirectUrl?: string;
  message: string;
}

export interface PaymentProvider {
  id: string;
  createCheckout(request: CheckoutRequest): Promise<CheckoutResult>;
}

const manual: PaymentProvider = {
  id: "manual",
  async createCheckout() {
    return { message: "We will email you an invoice with payment instructions. Nothing has been charged." };
  },
};

const PROVIDERS: Record<string, PaymentProvider> = { manual };

export function getPaymentProvider(): PaymentProvider {
  return PROVIDERS[process.env.PAYMENT_PROVIDER ?? "manual"] ?? manual;
}
