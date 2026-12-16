import assert from "node:assert/strict";
import { test } from "node:test";
import { planForStaff } from "../../src/lib/plans.ts";

test("planForStaff gives the cheapest plan with enough room", () => {
  const cases: [number, string | undefined][] = [
    [1, "free"],
    [5, "free"],
    [6, "starter"],
    [10, "starter"],
    [11, "business"],
    [75, "business"],
    [76, undefined],
  ];
  for (const [staff, id] of cases) assert.equal(planForStaff(staff)?.id, id, `${staff} staff`);
});
