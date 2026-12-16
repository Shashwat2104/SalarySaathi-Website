"use client";

import { useState } from "react";
import { businessPlan, planForStaff } from "@/lib/plans";
import { site } from "@/lib/site";

function answer(value: string): { text: string; error?: boolean } {
  if (value === "") return { text: "Type a number to see the plan." };
  const staff = Number(value);
  if (!Number.isInteger(staff)) return { text: "Use a whole number, for example 8.", error: true };
  if (staff < 1) return { text: "Use 1 or more.", error: true };
  const plan = planForStaff(staff);
  if (!plan) return { text: `Custom plan. Contact us about a team of more than ${businessPlan.maxStaff}.` };
  if (plan.priceValue === 0) return { text: `${plan.name} plan. ${plan.price}, for up to ${plan.maxStaff} active staff.` };
  return {
    text: `${plan.name} plan. ${plan.price} for one month, for up to ${plan.maxStaff} active staff.${site.paidPlansOnSale ? "" : " It is not on sale yet."}`,
  };
}

export function PlanFinder() {
  const [value, setValue] = useState("");
  const result = answer(value);

  return (
    <div className="max-w-xl rounded-card border border-rule bg-white p-5 sm:p-6">
      <label htmlFor="active-staff" className="font-semibold">
        How many active staff do you have?
      </label>
      <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center">
        <input
          id="active-staff"
          type="number"
          inputMode="numeric"
          min={1}
          step={1}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-invalid={result.error}
          aria-describedby="plan-result"
          className="money min-h-12 w-full rounded-control border border-field bg-white px-4 text-lg sm:w-32 sm:shrink-0"
        />
        <p id="plan-result" aria-live="polite" className={`min-h-12 sm:flex sm:items-center ${result.error ? "text-danger" : "text-ink"}`}>
          {result.text}
        </p>
      </div>
    </div>
  );
}
