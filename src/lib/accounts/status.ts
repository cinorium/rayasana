/** Days a tool keeps running after the paid period ends. */
export const GRACE_DAYS = 5;
export const REMIND_DAYS_BEFORE = 7;
export const LIFETIME_DATE = "9999-12-31";

export type AccountStatus = "awaiting-payment" | "active" | "due-soon" | "grace" | "expired" | "suspended";

const DAY = 86_400_000;
const toDay = (iso: string) => Math.floor(Date.parse(`${iso}T00:00:00Z`) / DAY);
const fromDay = (day: number) => new Date(day * DAY).toISOString().slice(0, 10);

export const todayIso = (now = new Date()) => now.toISOString().slice(0, 10);

/** Whole days from today until the paid-until date (negative once passed). */
export const daysLeft = (paidUntil: string, today = todayIso()) => toDay(paidUntil) - toDay(today);

export function accountStatus(
  account: { paid_until: string | null; suspended: boolean },
  today = todayIso()
): AccountStatus {
  if (account.suspended) return "suspended";
  if (!account.paid_until) return "awaiting-payment";
  const left = daysLeft(account.paid_until, today);
  if (left < -GRACE_DAYS) return "expired";
  if (left < 0) return "grace";
  return left <= REMIND_DAYS_BEFORE ? "due-soon" : "active";
}

export const isServing = (status: AccountStatus) =>
  status === "active" || status === "due-soon" || status === "grace";

function addMonths(iso: string, months: number) {
  const [y, m, d] = iso.split("-").map(Number);
  // Clamp to the last day of the target month (31 Jan + 1 month = end of Feb).
  const last = new Date(Date.UTC(y, m - 1 + months + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m - 1 + months, Math.min(d, last))).toISOString().slice(0, 10);
}

/**
 * New paid-until date after a payment. Early and grace-period renewals extend the
 * current period; after expiry the new period starts today.
 */
export function extendPaidUntil(
  current: string | null,
  months: number | "lifetime",
  today = todayIso()
): string {
  if (months === "lifetime" || current === LIFETIME_DATE) return LIFETIME_DATE;
  const keep = current && toDay(current) >= toDay(today) - GRACE_DAYS;
  return addMonths(keep ? current : today, months);
}

export const graceEnds = (paidUntil: string) => fromDay(toDay(paidUntil) + GRACE_DAYS);

/** "example.com/page" -> both https origins, or nothing if invalid. */
export function toOrigins(input: string): string[] {
  const origins = new Set<string>();
  for (const part of input.split(/[\s,]+/).filter(Boolean)) {
    try {
      const url = new URL(part.includes("://") ? part : `https://${part}`);
      if (url.protocol !== "https:" || !/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(url.hostname)) continue;
      const bare = url.hostname.replace(/^www\./, "");
      origins.add(`https://${bare}`);
      origins.add(`https://www.${bare}`);
    } catch {
      // Skip invalid entries.
    }
  }
  return [...origins];
}
