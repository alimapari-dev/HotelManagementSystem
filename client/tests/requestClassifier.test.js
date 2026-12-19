import test from "node:test";
import assert from "node:assert/strict";
import { classifyRequest, suggestedRequest, routes } from "../../shared/guestRequestClassifier.js";

test("English requests, spelling errors and transcription variants reach the expected trade", () => {
  for (const [words, team, issue] of [
    ["My cooling unit is dripping water", "maintenance", "water leaking"],
    ["The cooling unit blows warm air", "maintenance", "not cooling"],
    ["My phone cannot get online", "it", "no signal"],
    ["Could you please replace my bedding", "housekeeping", "Room cleaning"],
    ["The air conditioner is leaking.", "maintenance", "water leaking"],
    ["My A/C is dripping on the bed.", "maintenance", "water leaking"],
    ["Water coming from the air con", "maintenance", "water leaking"],
    ["The air conditoner leaks", "maintenance", "water leaking"],
    ["The AC isn't cooling", "maintenance", "not cooling"],
    ["I can't connect to the hotel network", "it", "no signal"],
    ["The interent is down", "it", "no signal"],
    ["Please send two towels", "housekeeping", "Room cleaning"],
    ["May I have fresh bed sheets?", "housekeeping", "Room cleaning"],
    ["The shower runs cold", "plumber", "no hot water"],
    ["The sink is overflowing", "plumber", "leakage"],
    ["Power is out", "electrician", "no electricity"],
    ["Broken treadmil", "maintenance", "treadmill broken"],
  ]) {
    const result = classifyRequest(words);
    assert.deepEqual([result.responsibleTeam, result.issue], [team, issue], words);
    assert.equal(suggestedRequest(routes, words, words), result);
  }
});
test("Unknown, conflicting, negated and inactive service categories stay for review", () => {
  for (const text of [
    "Help",
    "Cooling unit",
    "Water",
    "Replace",
    "My AC isn't leaking",
    "It is not leaking",
    "No leak in the sink",
    "Wi-Fi and the TV are broken",
    "The AC isn't cooling and the tap leaks",
    "I don't need fresh towels",
    "The treadmill is working again",
    "AC leaking, Internet offline",
    "no longer dripping",
  ]) {
    assert.equal(suggestedRequest(routes, text, text), null, text);
    assert.equal(classifyRequest(text).category, "Other issue", text);
  }
  assert.equal(suggestedRequest([{ ...routes[0], active: false }], "AC", "Water leaking"), null);
  assert.equal(suggestedRequest([], "AC", "Water leaking"), null);
});
