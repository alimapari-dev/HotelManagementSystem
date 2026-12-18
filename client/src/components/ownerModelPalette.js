// The cream stone and pale blue glazing used in the Super Admin models.
export const ownerModelPalette = {
  cream: "#f6eddc",
  limestone: "#ded3bd",
  trim: "#98b3c8",
  blue: "#78c6ff",
  sky: "#9dd7ff",
  glass: "#709ab8",
  frame: "#3c5870",
  selected: "#4da9ef",
  floor: "#d4c4aa",
  selectedFloor: "#c9e5f5",
};

export const adminModelPalette = {
  cream: "#fdfbf7",
  limestone: "#ece1d1",
  trim: "#d6c4ad",
  blue: "#d4b77e",
  sky: "#cab9a4",
  glass: "#b6a794",
  frame: "#9d8873",
  selected: "#9b733b",
  floor: "#d6c4ad",
  selectedFloor: "#f5e8ce",
};

export function hexRgb(hex) {
  const value = Number.parseInt(hex.slice(1), 16);
  return [value >> 16, (value >> 8) & 255, value & 255].map(channel => channel / 255);
}
