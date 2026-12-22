import { Component, lazy, memo, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { useGLTF, useTexture } from "@react-three/drei";
import environmentUrl from "./sunrise.bin?url";
import { sunriseTexture } from "./environment.js";
import { warmScene } from "./warmup.js";
import { motionScale, renderBudget, roomBudget, sampleBudget } from "./quality.js";
import { polishedStone } from "./courtMaterials.js";
import * as T from "three";
import { createFlightPath, ease, lensAspect, SKY_END } from "./path.js";
import Flight from "./Flight.jsx";
import { compact, textureUrl } from "./assets.js";
import { prepareRoads } from "./roads.js";
import { canvasTexture, finishes, studio } from "./studio.js";
import { arrivalCourt } from "./exterior.js";
import { applyDaylight } from "./daylight.js";
import { gallery, guestDoor, lobby } from "./lobby.js";
import { interiorView } from "./interiorView.js";
import { chandelier } from "./chandelier.js";
import { RoomMarkers } from "./RoomMarkers.jsx";

function preloadFurnishings() {
  useGLTF.preload("/assets/arrival/packed/salon.glb");
  useLoader.preload(T.TextureLoader, "/assets/arrival/city.webp");
  useTexture.preload(["diff", "nor_gl", "arm"].map(id => "/assets/hotel/oak-" + id + ".jpg"));
  useGLTF.preload("/assets/hotel/furniture.glb");
}
const Suite = lazy(() => {
  preloadFurnishings();
  return import("./Suite.jsx");
});

const textures = [
  "daybreak",
  "district",
  "court-day",
  "wings",
  "crowns",
  "branches",
  "flats",
  "cloudbank",
  "cloud",
  "roofscape",
  "interiors",
  "ficus",
  "bloom",
  "grass",
  ...finishes,
];
const urls = textures.map(textureUrl);
const environmentLoader = new T.FileLoader().setResponseType("arraybuffer");
// Match the same-origin CSS poster request and let image decoding overlap
// with model loading, well before the first texture upload.
class ArrivalLoader extends T.TextureLoader {
  load(url, onLoad, progress, onError) {
    return super.load(url, texture => {
      const image = texture.image;
      const ready = () => onLoad(texture);
      if (image.decode) image.decode().then(ready, ready);
      else ready();
    }, progress, onError);
  }
}
const imageLoader = new ArrivalLoader().setCrossOrigin(undefined);
// Start the road bake as soon as its single input is decoded, while the
// other images and meshes are still in flight. Cache only the source canvases.
const roadsLoader = {
  load(url, onLoad, progress, onError) {
    imageLoader.load(url, treetops => {
      prepareRoads(treetops.image).then(roads => onLoad({ treetops, roads }), onError);
    }, progress, onError);
  },
};
const canopyUrl = textureUrl("treetops");
const models = ["oasis", "court-lantern", "lounge", "avenue"].map(id => "/assets/arrival/packed/" + id + ".glb");
useLoader.preload(roadsLoader, canopyUrl);
useLoader.preload(imageLoader, urls);
useLoader.preload(environmentLoader, environmentUrl);
for (const url of models) useGLTF.preload(url);

class Recovery extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFallback();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
function Building({ motion, plan, view, number, active, pins, pinLayer, onReady }) {
  const { treetops, roads } = useLoader(roadsLoader, canopyUrl);
  const images = useLoader(imageLoader, urls);
  const lightData = useLoader(environmentLoader, environmentUrl);
  const maps = useMemo(() => ({
    treetops, ...Object.fromEntries(textures.map((id, i) => [id, images[i]])),
  }), [images, treetops]);
  const { scene: oasis } = useGLTF(models[0]);
  const { scene: lantern } = useGLTF(models[1]);
  const { scene: salon } = useGLTF(models[2]);
  const { scene: street } = useGLTF(models[3]);
  const environment = useMemo(() => sunriseTexture(lightData), [lightData]);
  const { invalidate, gl, scene, camera, size } = useThree();
  const timing = useRef({});
  const [suiteRequested, setSuiteRequested] = useState(() => !!plan && motion.p >= 0.61);
  useLayoutEffect(() => {
    motion.plan = plan;
    return () => { delete motion.plan; };
  }, [motion, plan]);
  useLayoutEffect(() => {
    const rail = gl.domElement.closest(".mh-stage").offsetLeft;
    const stats = timing.current;
    stats.rail = rail;
    stats.cameraPath = createFlightPath(lensAspect(size.width, size.height, rail), view || undefined);
    stats.cameraPose = [];
    invalidate();
  }, [gl, size.width, size.height, view, invalidate]);
  const world = useMemo(() => {
    const kit = studio(maps, true);
    const court = arrivalCourt(kit, lantern, oasis, street, {
      paving: canvasTexture(roads.paving), asphalt: canvasTexture(roads.asphalt),
    });
    applyDaylight(kit, maps, [court.facade, court.woods, court.portico, court.garden]);
    const hall = lobby(kit, salon);
    const { passage, passageDetails } = gallery(kit);
    const canopy = chandelier(kit);
    return { ...court, kit, ...hall, passage, passageDetails, canopy, fullCanopy: canopy.geometry,
      frustum: new T.Frustum(), projection: new T.Matrix4(),
      viewWoods: interiorView(court.woods, 32), viewFront: interiorView(court.facade, 32),
      viewGarden: interiorView(court.garden, 16),
      viewPortico: interiorView(court.portico), viewHall: interiorView(hall.hall),
      viewPassage: interiorView(passage, 4, passageDetails) };
  }, [maps, lantern, oasis, salon, street, roads]);
  const door = useMemo(() => {
    const kit = studio(maps);
    const mesh = guestDoor(kit, number);
    const details = mesh.children.filter(o => o.material !== kit.m.oak);
    return { kit, mesh, details };
  }, [maps, number]);
  useEffect(() => () => environment.dispose(), [environment]);
  useEffect(() => () => world.kit.dispose(), [world]);
  useEffect(() => () => door.kit.dispose(), [door]);
  const sun = useRef(),
    ambient = useRef(),
    light = useRef(),
    accent = useRef();
  const mirror = useMemo(() => polishedStone(compact, world.kit.m.stone.map), [world]);
  useEffect(
    () => () => {
      mirror.geometry.dispose();
      mirror.dispose();
    },
    [mirror],
  );
  useLayoutEffect(() => {
    if (motion.p >= 0.032 || !gl.extensions.has("KHR_parallel_shader_compile")) return;
    const stats = timing.current;
    stats.compiling = true;
    const cancel = warmScene(gl, camera, scene, scene, mirror, () => {
      stats.compiling = false;
      invalidate();
    });
    return () => {
      cancel();
      stats.compiling = false;
    };
  }, [gl, scene, camera, motion, mirror, invalidate]);
  useLayoutEffect(() => {
    motion.invalidate = invalidate;
    camera.rotation.order = "YXZ";
    camera.layers.enable(1);
    sun.current.shadow.camera.layers.enable(1);
    const { width, height } = size;
    const stats = timing.current;
    const ctx = gl.getContext();
    stats.limit ??= Math.min(gl.capabilities.maxTextureSize,
      ctx.getParameter(ctx.MAX_RENDERBUFFER_SIZE), ...ctx.getParameter(ctx.MAX_VIEWPORT_DIMS));
    const budget = renderBudget(width, height, window.devicePixelRatio || 1, compact, stats.limit);
    Object.assign(timing.current, { budget, roomBudget: roomBudget(width, height, budget),
      level: 1, pressure: 0, steady: 0, busy: false, constrained: false });
    invalidate();
    return () => {
      cancelAnimationFrame(timing.current.readyFrame);
      timing.current.readyFrame = 0;
      delete motion.invalidate;
      motion.detach?.();
      clearTimeout(timing.current.id);
    };
  }, [motion, gl, camera, invalidate, size.width, size.height]);
  useFrame(() => {
    // Use the browser's timestamp, shared by all callbacks in this refresh.
    // Consume the pending input before culling or touching the drawing buffer.
    const now = document.timeline?.currentTime ?? performance.now(),
      stats = timing.current,
      dt = now - stats.last;
    motion.frame?.(now);
    stats.last = now;
    // Spring back to the route after a look around. The cutaway retains its angle.
    const wanted = motion.look || 0;
    const previous = stats.yaw || 0;
    const yaw = motion.reduced || Math.abs(previous - wanted) < 0.0005 ? wanted :
      previous + (wanted - previous) * -Math.expm1(-Math.min(dt || 16, 45) / (wanted ? 48 : 100));
    stats.yaw = yaw;
    let settling = yaw !== wanted;
    // Keep the orbit in continuous radians, even across multiple full turns.
    // Interpolate on display frames instead of stepping on pointer events.
    if (motion.p === 1) {
      const dragFactor = motion.reduced ? 1 : -Math.expm1(-Math.min(dt || 16, 48) / 32);
      for (const axis of ["orbit", "tilt"]) {
        const target = motion[axis + "Goal"] ?? motion[axis];
        const gap = target - motion[axis];
        if (Math.abs(gap) < 0.00035) motion[axis] = target;
        else {
          motion[axis] += gap * dragFactor;
          settling = true;
        }
      }
    }
    stats.settling = settling;
    if (settling) invalidate();
    const moved = stats.pose !== undefined && (stats.pose !== motion.p || yaw !== previous ||
      stats.orbit !== motion.orbit || stats.tilt !== motion.tilt);
    stats.pose = motion.p;
    stats.orbit = motion.orbit;
    stats.tilt = motion.tilt;
    if (moved) {
      if (stats.busy && stats.continuous) sampleBudget(stats, now - stats.lastMove, motion.interval);
      stats.lastMove = now;
      if (!stats.busy) {
        stats.busy = true;
        // A slow GPU frame can outlast an idle timer. Only restore the
        // larger drawing buffer when all camera movement has finished.
        stats.id = setTimeout(function restore() {
          const remaining = 400 - (performance.now() - stats.lastMove);
          if (remaining > 0 || motion.scrolling || stats.settling) {
            stats.id = setTimeout(restore, Math.max(48, remaining));
            return;
          }
          stats.busy = false;
          stats.pressure = 0;
          invalidate();
        }, 400);
      }
    }
    stats.continuous = motion.scrolling || settling;
    // The CSS size and the camera stay fixed. Change only the WebGL buffer,
    // before the first moving draw, with no React commit or extra frame.
    const budget = plan && motion.p >= .818 ? stats.roomBudget : stats.budget;
    const dpr = motionScale(budget, stats, motion.interval);
    if (gl.getPixelRatio() !== dpr) gl.setDrawingBufferSize(size.width, size.height, dpr);
    const p = motion.p,
      inside = ease(0.395, 0.48, p),
      reveal = ease(0.91, 0.956, p);
    if (scene.background?.isColor) {
      scene.background.setRGB(.79 - .782 * reveal, .76 - .738 * reveal, .68 - .643 * reveal);
    }
    // Fetch private-room furnishings only as the guest reaches the corridor.
    if (plan && !suiteRequested && p >= 0.61) setSuiteRequested(true);
    const dusk = 0.73 + 0.08 * ease(0.16, 0.36, p);
    world.dusk.value = dusk;
    // Submit the first shadow and reflection beneath the opaque sky.
    const preparing = stats.compiling && p < 0.032;
    const warmup = !preparing && !stats.shadow && p < 0.032;
    stats.warmup = warmup;
    mirror.material.uniforms.strength.value = ease(0.305, 0.344, p) * (1 - ease(0.586, 0.64, p));
    mirror.visible = warmup || mirror.material.uniforms.strength.value > 0;
    mirror.userData.constrained = stats.busy && !warmup &&
      (compact || stats.level >= 2 || motion.interval < 12);
    // Fix the vanishing point before the clouds part. Skip the area
    // behind the menu only after it has finished fading in.
    const rail = stats.rail;
    const crop = p >= SKY_END ? Math.max(0, rail - 2) : 0;
    // The first draw under the opaque clouds needs buffers and programs,
    // but only a few shaded pixels. Flight restores the full sky viewport.
    gl.setScissorTest(warmup || crop > 0);
    if (warmup) gl.setScissor(0, 0, 4, 4);
    else if (crop) gl.setScissor(crop, 0, size.width - crop, size.height);
    const pose = stats.cameraPath(p, motion.orbit, motion.tilt, stats.cameraPose);
    camera.position.fromArray(pose);
    camera.lookAt(pose[3], pose[4], pose[5]);
    const wet = view?.key === "washroom";
    const lookRange = 0.26 + 0.46 * ease(0.4, 0.49, p) +
      (wet ? 1.51 : 0.53) * ease(0.858, 0.894, p);
    const unlocked = 1 - ease(0.765, 0.818, p) + ease(0.844, 0.885, p);
    const turn = yaw * lookRange * unlocked * ease(0.16, SKY_END, p) * (1 - ease(0.91, 0.934, p));
    camera.rotation.y += turn;
    if (wet) camera.rotation.x -= .35 * ease(1.54, 2.22, -turn);
    camera.fov = pose[6];
    camera.near = 0.035 + 0.78 * (1 - ease(0.26, 0.4, p));
    // On narrow screens lift the plaque clear of the check-in sheet.
    const stage = size.width - rail;
    const atDoor = ease(0.762, 0.82, p) * (1 - ease(0.82, 0.873, p));
    const shiftY = size.width <= 1060 || size.width <= size.height * 1.25
      ? size.height * (0.17 + 0.11 * (1 - ease(620, 820, size.height))) : 0;
    const stacked = plan?.ensuite && size.width <= 670 && size.height > 580;
    const phoneLift = stacked ? ease(.94,1,p) : 0;
    // The stacked space selector takes up the upper part of a phone.
    // Move the optical centre, including the projected fixture markers.
    const topSpace = size.height < 710 ? 47 : 62;
    const shortWindow = plan?.ensuite && size.height <= 580 ? ease(.94, 1, p) : 0;
    camera.zoom = 1 - phoneLift * .16 * (1 - ease(620, 812, size.height)) - .068 * shortWindow;
    camera.setViewOffset(stage, size.height, -rail, shiftY * atDoor - phoneLift * topSpace,
      size.width, size.height);
    // Keep atmospheric contrast as the lens moves hundreds of metres.
    scene.fog.near = 115;
    scene.fog.far = 870;
    scene.fog.color.setRGB(0.31, 0.38, 0.5);
    // Warm all exterior programs on the first frame, but skip geometry
    // while it is completely occluded during the first part of a scroll.
    const aboveClouds = !warmup && p < 0.032;
    // The longer portrait route passes the avenue later than desktop.
    world.woods.visible = !aboveClouds && camera.position.z > 39;
    world.facade.visible = !aboveClouds && camera.position.z > 8.5;
    world.portico.visible = !aboveClouds && p < 0.47;
    world.garden.visible = !aboveClouds && camera.position.z > 12;
    // The pool deck vanishes behind the front wing before street level.
    world.upper.visible = camera.position.y > 26;
    world.rear.visible = camera.position.y > 25.6;
    const shadowStage =
      p < 0.34 ? "court" : p < 0.44 ? "canopy" :
      camera.position.y < (plan?.height || 3) - 0.22 ? "inside" : p < 0.976 ? "lift" : "cutaway";
    const shadowUpdate = stats.shadow !== shadowStage || stats.shadowPlan !== view;
    const frustum = world.frustum;
    const nearEntry = camera.position.z < 37;
    if (world.portico.visible || (nearEntry && p < .922)) {
      camera.updateMatrixWorld();
      frustum.setFromProjectionMatrix(world.projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    }
    if (world.portico.visible) {
      world.lanterns.update(camera, gl.domElement.height, frustum);
      if (!warmup) {
        if (world.woods.visible) world.viewWoods(frustum, shadowUpdate);
        if (world.facade.visible) world.viewFront(frustum, shadowUpdate);
        if (world.garden.visible) world.viewGarden(frustum, shadowUpdate);
        world.viewPortico(frustum, shadowUpdate);
      }
    }
    const opening = 1 + 2.04 * ease(0.401, 0.456, p);
    world.slides[0].visible = world.slides[1].visible = world.portico.visible;
    world.slides[0].position.x = -opening;
    world.slides[1].position.x = opening;
    // Behind closed doors the foyer glass becomes reflective at long range.
    // Restore the interior while the glass is still opaque, in both directions.
    world.hall.visible = warmup || (nearEntry && p < .658);
    world.canopy.visible = warmup || (nearEntry && p < .521);
    // The suspension wires are subpixel behind the closed doors. Reuse
    // the existing lightweight index buffer for the distant silhouette.
    world.canopy.geometry = !warmup && camera.position.z > 18
      ? world.canopy.children[0].geometry : world.fullCanopy;
    world.passage.visible = warmup || (nearEntry && p < .922);
    door.mesh.visible = world.passage.visible;
    world.seating.visible = warmup || p > 0.361;
    if (!warmup && world.passage.visible) {
      if (world.hall.visible) world.viewHall(frustum, shadowUpdate);
      const z = camera.position.z;
      // Keep the lit rooms visible through the opening. Door hardware,
      // frame edges and artwork are too small to see from the driveway.
      for (const detail of world.passageDetails) detail.visible = z < -10;
      for (const detail of door.details) detail.visible = z < -29;
      world.viewPassage(frustum, shadowUpdate);
    }
    // The compact bed faces the entry. Swing the door closed behind
    // the guest once the camera has passed the full arc of the handle.
    const close = plan?.key === "compact" ? ease(.888, .906, p) : 0;
    door.mesh.rotation.y = plan ? 1.53 * ease(0.823, 0.864, p) * (1 - close) : 0;
    if (preparing) return;
    if (!stats.readyFrame) stats.readyFrame = requestAnimationFrame(() => onReady(true));
    if (shadowUpdate) {
      const outside = p < 0.44,
        radius = shadowStage === "court" ? 115 : 13;
      const source = sun.current;
      const target = source.target;
      target.position.set(0, 0, shadowStage === "court" ? -42 : outside ? 5 : -59);
      target.updateMatrixWorld();
      if (outside) source.position.set(-116, 99, 59);
      else source.position.set(36, 57, -24);
      source.position.add(target.position);
      Object.assign(source.shadow.camera, { left: -radius, right: radius, top: radius, bottom: -radius });
      source.shadow.camera.updateProjectionMatrix();
      gl.shadowMap.autoUpdate = false;
      gl.shadowMap.needsUpdate = true;
      stats.shadow = shadowStage;
      stats.shadowPlan = view;
    }
    // Skylight is cooler on the high approach, with the warm entry
    // lighting gradually taking over close to the canopy.
    const evening = ease(0.18, 0.39, p) * (1 - inside);
    ambient.current.color.setRGB(0.77 + 0.23 * inside, 0.92 - 0.12 * evening, 1 - 0.17 * inside);
    sun.current.color.setRGB(1, 0.83, 0.72 - 0.069 * inside);
    const roomLight = ease(0.83, 0.89, p);
    ambient.current.intensity = 0.94 - 0.3 * evening - inside * 0.29 + reveal * 0.16;
    ambient.current.color.b += 0.17 * roomLight;
    // Extinguish direct sunlight under the portico before rebasing the
    // shadow camera. The lobby lights take over across the threshold.
    const direct = 1 - ease(0.4, 0.439, p) + ease(0.441, 0.494, p);
    sun.current.intensity = direct * (2.04 - 1.19 * evening - inside * 1.68 + reveal * 0.88);
    // Reuse the two light slots as we leave each space. Keeping the number
    // of lights stable also avoids recompiling every material on login.
    const gallery = p >= 0.62;
    if (gallery) {
      if (plan?.ensuite && p >= .89) {
        accent.current.position.set(4.45, 2.47, -56.13);
        accent.current.intensity = 4.7 * ease(.89, .901, p) * (1 - .65 * reveal);
      } else {
        accent.current.position.set(0, 2.9, -53.8);
        accent.current.intensity = 7 * ease(.62, .685, p) * (1 - roomLight);
      }
      light.current.position.set(view?.cx ?? 0, 2.62, (view?.cz ?? 0) - 55);
      light.current.intensity = 5.7 * roomLight;
    } else {
      const dim = 1 - ease(0.57, 0.62, p);
      light.current.position.set(0, 4.9, -14.6);
      light.current.intensity = 33 * dim;
      accent.current.position.set(0, 4.25, -24);
      accent.current.intensity = 39 * dim;
    }
    scene.environmentIntensity = 0.54 - 0.21 * evening - inside * 0.23 + reveal * 0.22;
    gl.toneMappingExposure = 0.86 + inside * 0.21;
    if (stats.progress !== p) {
      gl.domElement.dataset.progress = p.toFixed(6);
      stats.progress = p;
    }
  }, -1);
  return (
    <>
      <color attach="background" args={["#e6e2d7"]} />
      <fog attach="fog" args={["#ced4c6", 79, 344]} />
      <Flight motion={motion} timing={timing} maps={maps} />
      <primitive object={environment} attach="environment" />
      <hemisphereLight ref={ambient} color="#fff6eb" groundColor="#af896f" />
      <directionalLight
        ref={sun}
        position={[40, 60, 25]}
        color="#ffebd0"
        castShadow
        shadow-mapSize={compact ? [1024, 1024] : [2048, 2048]}
        shadow-camera-far={340}
        shadow-normalBias={0.026}
        shadow-bias={-0.00035}
      />
      <primitive object={mirror} />
      <primitive object={world.canopy} />
      <pointLight ref={light} color="#ffebd1" distance={15} />
      <pointLight ref={accent} color="#ffdeac" distance={14} />
      {[
        world.woods,
        world.facade,
        world.portico,
        world.garden,
        ...world.slides,
        world.hall,
        world.passage,
        door.mesh,
      ].map((o) => (
        <primitive key={o.uuid} object={o} />
      ))}
      {plan && suiteRequested && (
        <Suspense fallback={null}>
          <Suite maps={maps} plan={plan} view={view} motion={motion} active={active && pins} pinLayer={pinLayer} />
        </Suspense>
      )}
    </>
  );
}
export default memo(Scene);

function Scene(props) {
  // Overlap shared furniture downloads with the authenticated stay lookup.
  // The lazy entry above covers a cached stay and reuses the same loaders.
  useEffect(() => {
    if (props.awaitingRoom && props.motion.p >= .61) preloadFurnishings();
  }, [props.awaitingRoom, props.motion]);
  const drag = useRef(null);
  const pinLayer = useRef(null);
  const canvas = useRef(null);
  useLayoutEffect(() => () => {
    canvas.current?.removeEventListener("webglcontextlost", props.onFallback);
  }, [props.onFallback]);
  return (
    <Recovery onFallback={props.onFallback}>
      <div
        className={props.canLook ? "mh-canvas mh-can-look" : "mh-canvas"}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0 || e.target.tagName !== "CANVAS") return;
          drag.current = { room: props.active, id: e.pointerId, x: e.clientX, y: e.clientY,
            orbit: props.motion.orbit, tilt: props.motion.tilt };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const start = drag.current;
          if (!start || start.id !== e.pointerId || start.room !== props.active) return;
          const dx = e.clientX - start.x;
          const dy = e.clientY - start.y;
          if (e.pointerType === "touch" && !start.horizontal) {
            // Leave vertical and diagonal gestures to the browser for
            // their entire duration, including before pointercancel.
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 9) return;
            if (Math.abs(dx) <= Math.abs(dy) * 1.3) {
              drag.current = null;
              return;
            }
            start.horizontal = true;
          }
          if (!props.active) {
            props.motion.look = T.MathUtils.clamp(dx / Math.min(window.innerWidth * 0.4, 450), -1, 1);
            props.motion.invalidate?.();
            return;
          }
          const orbit = start.orbit - dx * 0.009;
          // Leave vertical swipes entirely to native page scrolling on phones.
          const tilt = e.pointerType === "touch" ? start.tilt
            : T.MathUtils.clamp(start.tilt + dy * 0.003, -0.32, 0.41);
          props.motion.orbitGoal = orbit;
          props.motion.tiltGoal = tilt;
          props.motion.invalidate?.();
        }}
        onLostPointerCapture={() => {
          drag.current = null;
          props.motion.look = 0;
          props.motion.invalidate?.();
        }}
      >
        <Canvas
          style={{ pointerEvents: props.canLook || props.active ? "auto" : "none" }}
          shadows="soft"
          frameloop="demand"
          resize={{ scroll: false }}
          dpr={1}
          gl={{
            antialias: false,
            powerPreference: "high-performance",
            toneMapping: T.ACESFilmicToneMapping,
          }}
          onCreated={({ gl }) => {
            canvas.current = gl.domElement;
            gl.domElement.addEventListener("webglcontextlost", props.onFallback, { once: true });
          }}
          camera={{ position: [0, 50, 110], near: 0.035, far: 860 }}
        >
          <Suspense fallback={null}>
            <Building {...props} pinLayer={pinLayer} />
          </Suspense>
        </Canvas>
        {props.active && props.pins && props.plan && (
          <RoomMarkers layer={pinLayer} items={props.view.items} report={props.report} />
        )}
      </div>
    </Recovery>
  );
}
