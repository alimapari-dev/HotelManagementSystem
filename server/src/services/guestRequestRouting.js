import IssueCatalog from "../models/IssueCatalog.js";

import { routes, general, classifyRequest } from "../../../shared/guestRequestClassifier.js";
import { interpretComplaintText } from "./aiClientService.js";

// Secondary multilingual & messy/unorganized phrase heuristic when LLM is offline or times out
const MESSY_MULTILINGUAL_HINTS = [
  {
    team: "maintenance",
    category: "AC",
    skills: ["ac"],
    pattern: /(garmi|thanda|\bcooling\b|\bsweating\b|\boven\b|\bstuffy\b|\bac\b|\bair ?con(?:ditioner|ditioning)?\b|एसी|गर्मी|गरम)/i,
  },
  {
    team: "plumber",
    category: "Water",
    skills: ["plumbing", "leakage"],
    pattern: /(paani|pani|\bnal\b|\btap\b|\bflush\b|\bdrain\b|\bsink\b|bathroom wet|geela|thanda paani|garam paani|\bgeyser\b|नळ|पाणी|गळत)/i,
  },
  {
    team: "electrician",
    category: "Power",
    skills: ["power", "lighting"],
    pattern: /(bijli|batti|roshni|\blight\b|andhera|\bdark\b|\bbulb\b|\bswitch\b|\bcharger\b|\bplug\b|\bsocket\b|\bcurrent\b|बत्ती|लाईट|वीज)/i,
  },
  {
    team: "it",
    category: "Wi-Fi",
    skills: ["wifi", "network"],
    pattern: /(net nahi|\binternet\b|\bwi[- ]?fi\b|\bsignal\b|connect nahi|\bbuffering\b|वायफाय|इंटरनेट)/i,
  },
  {
    team: "housekeeping",
    category: "Cleaning",
    skills: ["cleaning", "towels"],
    pattern: /(ganda|\bsaaf\b|safai|kachra|chadar|\bbedsheet\b|\bpillow\b|\btowel\b|\bsoap\b|\bshampoo\b|स्वच्छ|साफ|कचरा|टॉवेल)/i,
  },
  {
    team: "maintenance",
    category: "TV",
    skills: ["tv"],
    pattern: /(\btelevision\b|\btv\b|\bscreen\b|\bchannel\b|\bremote\b)/i,
  },
];

export function inferMessyMultilingualFallback(text) {
  const raw = String(text || "");
  const matched = MESSY_MULTILINGUAL_HINTS.filter((h) => h.pattern.test(raw));
  if (matched.length === 1) return matched[0];
  return null;
}

export async function setupGuestRequestCatalog({ reactivate = false } = {}) {
  await IssueCatalog.init();
  for (const { category, issue, responsibleTeam } of [...routes, general]) {
    const custom = category === general.category ? { allowsCustomTitle: true } : {};
    const defaults = { category, issue, responsibleTeam, severity: "medium", timeLimitMinutes: 30 };
    const now = new Date();
    const update = reactivate
      ? { $setOnInsert: defaults, $set: { active: true, ...custom } }
      : { $setOnInsert: { ...defaults, active: true, ...custom, createdAt: now, updatedAt: now } };
    await IssueCatalog.updateOne({ category, issue }, update, { upsert: true, timestamps: reactivate });
  }
}

export async function routeWrittenRequest(title, description, options = {}) {
  const { aiDepartment = null, aiSkills = [], allowAi = process.env.NODE_ENV !== "test" } = options;

  // 1. Fast deterministic match for clear English requests
  const result = classifyRequest(title, description);
  if (result !== general) {
    const { category, issue } = result;
    const entry = await IssueCatalog.findOne({ category, issue, active: true });
    if (entry) {
      return {
        catalogEntry: entry,
        assignedTeam: entry.responsibleTeam,
        requiredSkills: aiSkills,
        aiUsed: false,
      };
    }
  }

  // 2. If voice/pre-interpreted AI department is provided, prefer it over generic frontdesk fallback
  let resolvedTeam = aiDepartment;
  let resolvedCategory = null;
  let resolvedSkills = Array.isArray(aiSkills) ? aiSkills : [];
  let aiUsed = Boolean(aiDepartment);

  // 3. Otherwise, ask Qwen3 to classify unclear, unorganized, multilingual, or code-mixed text
  if (!resolvedTeam && allowAi) {
    try {
      const combined = [title, description].filter(Boolean).join(". ");
      const interpreted = await interpretComplaintText({
        text: combined,
        languageHint: "auto",
        timeoutMs: 12000,
      });
      if (interpreted?.department) {
        resolvedTeam = interpreted.department;
        resolvedCategory = interpreted.category || null;
        aiUsed = true;
      }
      if (Array.isArray(interpreted?.requiredSkills)) {
        resolvedSkills = interpreted.requiredSkills;
      }
    } catch {
      // Fall through to offline multilingual hint heuristic
    }
  }

  // 4. Smart multilingual/colloquial fallback if Qwen3 is unavailable or returned frontdesk on messy input
  if (!resolvedTeam) {
    const hint = inferMessyMultilingualFallback(`${title} ${description}`);
    if (hint) {
      resolvedTeam = hint.team;
      resolvedCategory = hint.category;
      if (!resolvedSkills.length) resolvedSkills = hint.skills;
    }
  }

  if (resolvedTeam) {
    const teamEntry =
      (resolvedCategory &&
        (await IssueCatalog.findOne({
          category: resolvedCategory,
          responsibleTeam: resolvedTeam,
          active: true,
          allowsCustomTitle: { $ne: true },
        }))) ||
      (await IssueCatalog.findOne({
        responsibleTeam: resolvedTeam,
        active: true,
        allowsCustomTitle: { $ne: true },
      }));
    if (teamEntry) {
      return {
        catalogEntry: teamEntry,
        assignedTeam: teamEntry.responsibleTeam,
        requiredSkills: resolvedSkills,
        aiUsed,
      };
    }
  }

  const fallbackEntry = await IssueCatalog.findOne({
    category: general.category,
    issue: general.issue,
    active: true,
  });
  if (!fallbackEntry) return null;

  return {
    catalogEntry: fallbackEntry,
    assignedTeam: resolvedTeam || fallbackEntry.responsibleTeam,
    requiredSkills: resolvedSkills,
    aiUsed,
  };
}
