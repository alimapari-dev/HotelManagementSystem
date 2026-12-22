import { CubeUVReflectionMapping, DataTexture, HalfFloatType, LinearFilter, LinearSRGBColorSpace, RGBAFormat } from "three";
import { unzlibSync } from "three/addons/libs/fflate.module.js";

// Undo the signed channel deltas from tools/guest/bake-environment.mjs.
// Green is decoded first as the common brightness reference for red and blue.
// The values are half-float bit patterns, including the original alpha.
export function sunriseTexture(buffer) {
  const width = 384, height = 512, pixels = width * height;
  const bytes = unzlibSync(new Uint8Array(buffer));
  if (bytes.length !== pixels * 8) throw new Error("Invalid sunrise lighting map");
  const data = new Uint16Array(pixels * 4);
  for (const c of [1, 0, 2, 3]) {
    const low = 2 * c * pixels;
    let value = 0;
    for (let i = 0; i < pixels; i++) {
      const code = bytes[low + i] | (bytes[low + pixels + i] << 8);
      value += (code >>> 1) ^ -(code & 1);
      data[i * 4 + c] = value + (c === 0 || c === 2 ? data[i * 4 + 1] : 0);
    }
  }
  const texture = new DataTexture(data, width, height, RGBAFormat, HalfFloatType);
  texture.colorSpace = LinearSRGBColorSpace;
  texture.mapping = CubeUVReflectionMapping;
  texture.minFilter = texture.magFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}
