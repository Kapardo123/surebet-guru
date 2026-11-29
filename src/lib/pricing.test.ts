import { describe, expect, it } from "vitest";
import { PLANS, SINGLE_TIP_CENTS, WEEKEND_PACK_CENTS, perDay, saving, usd } from "./pricing";
import { readFileSync } from "fs";
import path from "path";

describe("pricing", () => {
  it("formats cents as dollars", () => {
    expect(usd(499)).toBe("$4.99");
    expect(usd(99)).toBe("$0.99");
    expect(usd(2000)).toBe("$20.00");
  });

  it("has the agreed prices", () => {
    expect(PLANS.map((p) => p.cents)).toEqual([499, 1299, 2999]);
    expect(PLANS.map((p) => p.duration)).toEqual([7, 30, 90]);
    expect(SINGLE_TIP_CENTS).toBe(99);
    expect(WEEKEND_PACK_CENTS).toBe(299);
  });

  it("computes per-day price and savings against the weekly rate", () => {
    expect(perDay(PLANS[0])).toBe("$0.71/day");
    expect(perDay(PLANS[1])).toBe("$0.43/day");
    expect(perDay(PLANS[2])).toBe("$0.33/day");
    expect(saving(PLANS[0])).toBeUndefined();
    expect(saving(PLANS[1])).toBe("39% off");
    expect(saving(PLANS[2])).toBe("53% off");
  });

  it("matches what the create-payment function charges", () => {
    const fn = readFileSync(path.resolve(__dirname, "../../supabase/functions/create-payment/index.ts"), "utf8");
    for (const p of PLANS) expect(fn).toMatch(new RegExp(`${p.duration}: \\{ cents: ${p.cents},`));
    expect(fn).toContain(`SINGLE_TIP_CENTS = ${SINGLE_TIP_CENTS}`);
    expect(fn).toContain(`WEEKEND_PACK_CENTS = ${WEEKEND_PACK_CENTS}`);
  });
});
