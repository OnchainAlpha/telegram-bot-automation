"use strict";

function sampleRules() {
  return { intro: "intro, introduction, introduce", group: "group, community, invite" };
}

// Each edit previews a separate message. No chat state or permissions are stored.
function routeMessage(message, rules = sampleRules()) {
  if (typeof message !== "string") throw new TypeError("Expected message text");
  const text = message.toLowerCase().trim().replace(/\s+/g, " ");
  const route = (title, reason, action) => ({ title, reason, action });
  if (!text) return route("Waiting", "No text yet", "Choose a sample or type a fictional request.");
  if (/(?:^|\s)\/?stop\b|\bunsubscribe\b|\bopt[ -]?out\b|\bremove me\b/.test(text)) {
    return route("Opt-out", "Stop request takes priority", "Suppress further outreach and flag the request for a moderator.");
  }
  if (text.startsWith("/")) {
    const command = text.split(" ")[0];
    if (command === "/start") return route("Welcome", "Matched /start", "Show the help menu. Starting a bot grants no marketing consent.");
    if (command === "/help") return route("Help", "Matched /help", "Explain how to request an introduction, ask about a group or use /stop.");
    return route("Manual review", "Unknown command", "Ask a moderator to inspect the command.");
  }

  // Match complete words or phrases. User-entered text is always literal.
  const words = value => value.toLowerCase().match(/[\p{L}\p{N}]+/gu)?.join(" ") ?? "";
  const haystack = " " + words(text) + " ";
  function match(list) {
    if (typeof list !== "string") throw new TypeError("Expected comma-separated phrases");
    return list.split(",").map(words).find(term => term && haystack.includes(" " + term + " "));
  }
  const intro = match(rules.intro);
  const group = match(rules.group);
  if (intro && group) {
    return route("Manual review", `Matched “${intro}” and “${group}”`, "Ask which request to handle first.");
  }
  if (intro) return route("Introductions", `Matched “${intro}”`, "Ask both people for permission before sharing contact details.");
  if (group) return route("Community desk", `Matched “${group}”`, "Have a moderator check the group’s referral requirements.");
  return route("Manual review", "No matching rule", "Ask a moderator to read the request and choose a destination.");
}

if (typeof module !== "undefined") module.exports = { sampleRules, routeMessage };
