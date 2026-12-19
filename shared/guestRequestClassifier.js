import { nearestIssue } from "./requestExamples.js";

export const routes = [
  {
    category: "AC",
    issue: "water leaking",
    responsibleTeam: "maintenance",
    terms: /\b(?:ac|a c|air condition(?:ing|er)|air ?con)\b/,
  },
  {
    category: "Fitness equipment",
    issue: "treadmill broken",
    responsibleTeam: "maintenance",
    terms: /\b(?:treadmill|exercise bike|rowing machine|gym equipment)\b/,
  },
  {
    category: "Power",
    issue: "no electricity",
    responsibleTeam: "electrician",
    terms:
      /\b(?:no electricity|electricity (?:is )?out|power (?:is )?out|power outage|no power|blackout|power cut)\b/,
  },
  {
    category: "Power",
    issue: "socket not working",
    responsibleTeam: "electrician",
    terms: /\b(?:socket|outlet|plug point)\b/,
  },
  {
    category: "Power",
    issue: "light fused",
    responsibleTeam: "electrician",
    terms: /\b(?:light|lights|lamp|bulb)\b/,
  },
  {
    category: "Wardrobe",
    issue: "damaged",
    responsibleTeam: "maintenance",
    terms: /\b(?:wardrobe|closet|cupboard)\b/,
  },
  {
    category: "Water",
    issue: "leakage",
    responsibleTeam: "plumber",
    terms:
      /\b(?:leak|leaking|leaks|leakage|drips?|dripping|overflowing|water (?:is )?coming (?:from|out of))\b/,
  },
  {
    category: "Room service",
    issue: "Room service request",
    responsibleTeam: "frontdesk",
    terms: /\b(?:room service|in room dining|meal delivery|food delivery)\b/,
  },
  {
    category: "Wi-Fi",
    issue: "no signal",
    responsibleTeam: "it",
    terms:
      /\b(?:wi fi|wifi|wireless internet|internet|wireless network|wi fi network|router|(?:connect|join|log on) to (?:the |your |hotel )*network|network (?:down|is down|not working))\b/,
  },
  {
    category: "Cleaning",
    issue: "Room cleaning",
    responsibleTeam: "housekeeping",
    terms: /\b(?:clean|cleaning|housekeeping|dirty|towels?|linen|bed ?sheets?|messy room|mop|vacuum)\b/,
  },
  {
    category: "TV",
    issue: "TV not working",
    responsibleTeam: "maintenance",
    terms: /\b(?:tv|television|smart tv)\b/,
  },
  {
    category: "AC",
    issue: "not cooling",
    responsibleTeam: "maintenance",
    terms: /\b(?:air condition(?:er|ing)|ac|a c|aircon|air con|air conditioning unit)\b/,
  },
  {
    category: "Water",
    issue: "no hot water",
    responsibleTeam: "plumber",
    terms: /\b(?:hot water|geyser|water heater|cold shower|shower (?:is |runs )?(?:only )?cold)\b/,
  },
];
export const general = { category: "Other issue", issue: "Other issue", responsibleTeam: "frontdesk" };

// Match common transcription and spelling errors only for distinctive, long words.
const vocabulary = [
  "treadmill",
  "conditioner",
  "electricity",
  "housekeeping",
  "television",
  "internet",
  "wardrobe",
  "geyser",
  "cupboard",
  "washroom",
  "cleaning",
];
function similarWord(word) {
  if (vocabulary.includes(word)) return word;
  const candidates = vocabulary.filter((w) => {
    if (Math.abs(w.length - word.length) > 1 || w[0] !== word[0]) return false;
    let i = 1;
    while (i < word.length && word[i] === w[i]) i++;
    if (w.length === word.length)
      return (
        word.slice(i + 1) === w.slice(i + 1) ||
        (word[i] === w[i + 1] && word[i + 1] === w[i] && word.slice(i + 2) === w.slice(i + 2))
      );
    return word.length > w.length ? word.slice(i + 1) === w.slice(i) : word.slice(i) === w.slice(i + 1);
  });
  return candidates.length === 1 ? candidates[0] : word;
}
export function classifyRequest(title, description = "") {
  const words = (title + " " + description)
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\b[a-z]{6,14}\b/g, similarWord);
  if (
    /\b(?:(?:not|no|stopped|isn t|isnt|no longer) (?:a |any )?(?:leak(?:ing|s|age)?|drip(?:ping|s)?)|(?:don t|do not|no longer) (?:want|need)|already fixed|working (?:fine|again)|false alarm|cancel|no issue|no problem)\b/.test(
      words,
    )
  )
    return general;
  let matches = routes.filter(({ terms }) => terms.test(words));
  // Use examples for paraphrases which literal terms miss. A cooling-unit
  // leak may otherwise look like a general plumbing request.
  if (!matches.length || (matches.length === 1 && matches[0].issue === "leakage")) {
    const near = nearestIssue(words);
    if (near && (!matches.length || near === "water leaking"))
      return routes.find((item) => item.issue === near) || general;
    if (matches.length && /\b(?:cooling unit|cooling vent)\b/.test(words)) return general;
  }
  const leak = matches.some((item) => item.issue === "leakage");
  if (matches.some((item) => item.category === "AC")) {
    if (leak && /\b(?:sink|tap|toilet|shower|faucet|pipe|basin|bathroom|washroom)\b/.test(words))
      return general;
    matches = matches.filter((item) =>
      leak ? !["not cooling", "leakage"].includes(item.issue) : item.issue !== "water leaking",
    );
  }
  return matches.length === 1 ? matches[0] : general;
}

export function suggestedRequest(catalog, title, description) {
  const result = classifyRequest(title, description);
  if (result === general) return null;
  return (
    catalog.find(
      (entry) =>
        entry.active !== false &&
        !entry.allowsCustomTitle &&
        entry.category === result.category &&
        entry.issue === result.issue,
    ) || null
  );
}
