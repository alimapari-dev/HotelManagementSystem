import { Group } from "three";

// Let input and the poster update between batches. Shaders for a reflection
// use a different output space, so compile them with the actual mirror target.
export function warmScene(gl, camera, scene, root, mirror, done) {
  const textures = new Set(), main = [], reflected = [];
  root.traverse(object => {
    if (!object.isMesh) return;
    main.push(object);
    if (mirror && object !== mirror && object.layers.test(mirror.camera.layers)) reflected.push(object);
    const material = object.material;
    for (const key of ["map", "bumpMap", "normalMap", "roughnessMap", "aoMap"]) {
      if (material[key]) textures.add(material[key]);
    }
    if (material.uniforms) {
      for (const { value } of Object.values(material.uniforms)) {
        if (value?.isTexture && !value.isRenderTargetTexture) textures.add(value);
      }
    }
  });

  const uploads = textures.values();
  const batch = new Group();
  let frame, timer, started, offset = 0;
  function compile(meshes, start, reflection) {
    // A temporary list avoids reparenting any of the live scene objects.
    batch.children = meshes.slice(start, start + 48);
    if (!reflection) return gl.compile(batch, camera, scene);
    const previous = gl.getRenderTarget();
    try {
      gl.setRenderTarget(mirror.getRenderTarget());
      gl.compile(batch, mirror.camera, scene);
    } finally {
      gl.setRenderTarget(previous);
    }
  }

  function check() {
    if (gl.getContext().isContextLost()) return;
    const now = performance.now();
    if (now - started < 6000 && gl.info.programs.some(p => p.isReady && !p.isReady())) {
      frame = requestAnimationFrame(check);
    } else done();
  }
  function step() {
    if (gl.getContext().isContextLost()) return;
    if (document.hidden) {
      frame = requestAnimationFrame(step);
      return;
    }
    const start = performance.now();
    do {
      if (offset < main.length) {
        compile(main, offset, false);
        offset += batch.children.length;
      } else if (offset < main.length + reflected.length) {
        compile(reflected, offset - main.length, true);
        offset += batch.children.length;
      } else {
        started ??= performance.now();
        const next = uploads.next();
        if (next.done || performance.now() - started >= 6000) {
          frame = requestAnimationFrame(check);
          return;
        }
        gl.initTexture(next.value);
      }
    } while (performance.now() - start < 12);
    // Yield to input without waiting a whole display interval per upload.
    timer = setTimeout(step, 0);
  }
  frame = requestAnimationFrame(step);
  return () => {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
  };
}
