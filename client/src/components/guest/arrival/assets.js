export const compact = navigator.connection?.saveData || /^(slow-)?2g$/.test(navigator.connection?.effectiveType) ||
  (navigator.deviceMemory || 8) <= 4 ||
  matchMedia("(max-width: 820px), (pointer: coarse) and (max-width: 1100px)").matches;
const small = new Set();
// Use the full-size cloud banks only where their extra texels resolve.
if (compact || window.innerWidth * window.devicePixelRatio < 1920) {
  small.add("cloud");
  small.add("cloudbank");
}
if (compact) {
  for (const id of ["crowns", "flats", "wings", "branches", "calacatta", "grove", "runner", "court-day", "district", "heliconia", "interiors",
    "jasmine", "orchid", "outlook", "palm", "rain", "treetops"]) small.add(id);
}

export function textureUrl(id) {
  return "/assets/arrival/" + (small.has(id) ? "compact/" : "") + id + ".webp";
}
