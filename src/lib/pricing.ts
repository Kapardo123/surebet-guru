/**
 * Gold passes are one-time payments: no subscription, nothing renews.
 * Prices shown on the web. Keep in sync with PLAN_CENTS / SINGLE_TIP_CENTS in
 * supabase/functions/create-payment — that is what Stripe actually charges.
 * In the Android app the price string comes from Google Play via RevenueCat.
 */
export interface Plan {
  duration: 7 | 30 | 90;
  label: string;
  days: string;
  cents: number;
  popular?: boolean;
  /** Lowest price per day. */
  best?: boolean;
}

export const PLANS: Plan[] = [
  { duration: 7, label: "Week Pass", days: "7 Days", cents: 499 },
  { duration: 30, label: "Month Pass", days: "30 Days", cents: 1299, popular: true },
  { duration: 90, label: "Season Pass", days: "90 Days", cents: 2999, best: true },
];

/** Shown next to the passes: the selling point of one-time payments. */
export const ONE_TIME_NOTE = "One payment. No subscription, nothing renews.";

export const SINGLE_TIP_CENTS = 99;
/** Google Play / RevenueCat product id of the $0.99 consumable. */
export const SINGLE_TIP_PRODUCT = "gsb_single_tip";

export const WEEKEND_PACK_CENTS = 299;
/** Google Play / RevenueCat product id of the weekend pack. */
export const WEEKEND_PACK_PRODUCT = "gsb_weekend_pack";

export const usd = (cents: number) => "$" + (cents / 100).toFixed(2);

export const perDay = (p: Plan) => usd(Math.round(p.cents / p.duration)) + "/day";

/** Saving vs paying the weekly rate for the same number of days. */
export const saving = (p: Plan) => {
  const weekly = PLANS[0];
  const base = (weekly.cents / weekly.duration) * p.duration;
  const pct = Math.round((1 - p.cents / base) * 100);
  return pct >= 5 ? `${pct}% off` : undefined;
};
