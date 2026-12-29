const test = require("node:test");
const assert = require("node:assert/strict");
const { sampleRules, routeMessage } = require("./model.js");

test("stop requests take precedence over commands and editable rules", () => {
  for (const text of ["/stop", "/STOP@demo", "Intro please /stop", "/help opt-out", "Unsubscribe me"]) {
    assert.equal(routeMessage(text, { intro: "", group: "" }).title, "Opt-out");
  }
});

test("commands, empty messages and unknown commands have distinct outcomes", () => {
  assert.equal(routeMessage("  /START  example ").title, "Welcome");
  assert.equal(routeMessage("/help group").title, "Help");
  assert.equal(routeMessage("/other intro").title, "Manual review");
  assert.equal(routeMessage("  ").title, "Waiting");
});

test("matches whole words, catches ambiguous requests and preserves defaults", () => {
  assert.equal(routeMessage("Could you INTRODUCE us?").title, "Introductions");
  assert.equal(routeMessage("Which group?").title, "Community desk");
  for (const text of ["regroup", "introspective", "Intro to the community", "hi"]) {
    assert.equal(routeMessage(text).title, "Manual review");
  }
});

test("phrases are editable and punctuation is treated as a separator", () => {
  const rules = { ...sampleRules(), group: " , meet up, café" };
  assert.equal(routeMessage("Meet-up today!", rules).title, "Community desk");
  assert.equal(routeMessage("Café", rules).title, "Community desk");
  assert.equal(routeMessage("group", rules).title, "Manual review");
  assert.equal(routeMessage("Meet-up today!").title, "Manual review");
  assert.throws(() => routeMessage(null), TypeError);
});
