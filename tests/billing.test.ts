import { describe, expect, it } from "vitest";
import { accountStatus, extendPaidUntil, isServing, toOrigins, LIFETIME_DATE } from "../src/lib/accounts/status";

const at = (paid_until: string | null, today: string, suspended = false) =>
  accountStatus({ paid_until, suspended }, today);

describe("billing", () => {
  it("stays off until paid and switches off after the grace period", () => {
    expect(at(null, "2027-01-01")).toBe("awaiting-payment");
    expect(at("2027-02-01", "2027-01-01")).toBe("active");
    expect(at("2027-02-01", "2027-01-30")).toBe("due-soon");
    expect(at("2027-02-01", "2027-02-06")).toBe("grace");
    expect(at("2027-02-01", "2027-02-07")).toBe("expired");
    expect(at("2027-02-01", "2027-01-01", true)).toBe("suspended");
    expect(isServing("expired")).toBe(false);
  });

  it("extends from the right date", () => {
    expect(extendPaidUntil(null, 1, "2027-01-31")).toBe("2027-02-28");
    expect(extendPaidUntil("2027-03-10", 1, "2027-03-01")).toBe("2027-04-10");
    expect(extendPaidUntil("2027-03-10", 1, "2027-03-13")).toBe("2027-04-10");
    expect(extendPaidUntil("2027-03-10", 1, "2027-06-01")).toBe("2027-07-01");
    expect(extendPaidUntil(null, "lifetime")).toBe(LIFETIME_DATE);
  });

  it("accepts only https website origins", () => {
    expect(toOrigins("acme.com")).toEqual(["https://acme.com", "https://www.acme.com"]);
    expect(toOrigins("http://acme.com; * 'unsafe'")).toEqual([]);
  });
});
