import { test } from "node:test";
import assert from "node:assert/strict";
import { mealTiming, mealQuote } from "../src/utils/mealTiming.js";

test("The kitchen and guest see the same quote from confirmation, including later revisions", () => {
  const order = {
    confirmedAt: "2026-12-18T08:00:00.120Z",
    estimatedStartAt: "2026-12-18T08:15:00.000Z",
    estimatedReadyAt: "2026-12-18T08:25:00.000Z",
  };
  assert.deepEqual(mealTiming(order), { wait: 15, cook: 10, total: 25 });
  assert.equal(mealQuote(order), "15 min wait + 10 min prep = 25 min from confirmation");
  order.estimatedReadyAt = "2026-12-18T08:28:00Z";
  assert.deepEqual(mealTiming(order), { wait: 15, cook: 13, total: 28 });
  assert.equal(mealTiming({}), null);
  assert.equal(mealTiming({ ...order, estimatedReadyAt: null }), null);
});
