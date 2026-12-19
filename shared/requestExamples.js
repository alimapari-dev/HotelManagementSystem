// Small, offline nearest-neighbour classifier for paraphrases. The labels are
// issue names in the configured hotel catalog. No guest text is stored or trained on.
const examples = {
  "water leaking": [
    "water dripping from cooling unit",
    "water falling from air conditioner",
    "water pooling beneath cooling unit",
    "cooling unit leaking water",
    "air conditioner is leaking",
    "drops falling from the cooling vent",
  ],
  "not cooling": [
    "cooling unit blows warm air",
    "cooling unit blowing hot air",
    "cooling unit is warm",
    "cooling unit won't turn on",
  ],
  "no signal": [
    "cannot get online",
    "my phone will not go online",
    "laptop cannot get online",
    "connection keeps dropping",
    "network keeps disconnecting",
  ],
  "no hot water": [
    "only cold water from the shower",
    "shower water never heats up",
    "water stays cold in the bathroom",
    "only cold water comes from the tap",
  ],
  "Room cleaning": [
    "please change the bedding",
    "please replace the bedding",
    "please make up my room",
    "please make the bed",
    "please empty the bins",
  ],
  "no electricity": [
    "the whole room lost power",
    "there is a power failure",
    "electricity went off",
    "electricity has gone out",
  ],
};

const ignored = new Set(
  "a an the it is are please my your could would you in from at on to up i and can we will of has there for me help".split(
    " ",
  ),
);
const tokens = (words) => new Set(words.split(/\s+/).filter((word) => word && !ignored.has(word)));
const samples = Object.entries(examples).flatMap(([issue, items]) =>
  items.map((text) => ({ issue, terms: tokens(text) })),
);
const counts = new Map();
for (const { terms } of samples) for (const term of terms) counts.set(term, (counts.get(term) || 0) + 1);
const weight = (word) => (1 + Math.log((samples.length + 1) / (1 + (counts.get(word) || 0)))) ** 2;
function size(terms) {
  let sum = 0;
  for (const term of terms) sum += weight(term);
  return Math.sqrt(sum);
}
for (const sample of samples) sample.norm = size(sample.terms);

export function nearestIssue(words) {
  const terms = tokens(words);
  if (terms.size < 2 || terms.size > 16) return null;
  const norm = size(terms);
  const scores = new Map();
  for (const sample of samples) {
    let shared = 0,
      dot = 0;
    for (const term of sample.terms)
      if (terms.has(term)) {
        dot += weight(term);
        shared++;
      }
    // Avoid dispatching a vague fragment, e.g. "water" or "cooling unit".
    if (shared < 2 || shared < sample.terms.size * 0.75 || shared < terms.size * 0.65) continue;
    const similarity = dot / (norm * sample.norm);
    scores.set(sample.issue, Math.max(scores.get(sample.issue) || 0, similarity));
  }
  const [best, second] = [...scores].sort((a, b) => b[1] - a[1]);
  if (!best || best[1] < 0.77 || best[1] - (second?.[1] || 0) < 0.12) return null;
  return best[0];
}
