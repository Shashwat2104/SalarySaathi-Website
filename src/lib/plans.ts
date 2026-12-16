/** Same limits and prices as PlanTier in the Android app (SalarySaathiModels.kt:15) and the payment server (functions/src/razorpay.js:11). */
export const plans = [
  { id: "free", name: "Free", price: "₹0", priceValue: 0, maxStaff: 5, summary: "For a small team or a first try." },
  { id: "starter", name: "Starter", price: "₹199", priceValue: 199, maxStaff: 10, summary: "For a growing shop or workshop." },
  { id: "business", name: "Business", price: "₹499", priceValue: 499, maxStaff: 75, summary: "For a larger team." },
] as const;

export const [freePlan, starterPlan, businessPlan] = plans;

export type Plan = (typeof plans)[number];

/** The cheapest plan with room for this many active staff, or null when the team needs a custom plan. */
export function planForStaff(activeStaff: number): Plan | null {
  return plans.find((p) => activeStaff <= p.maxStaff) ?? null;
}
