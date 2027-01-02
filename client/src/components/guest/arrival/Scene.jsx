import { Component, lazy, memo, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Environment, useEnvironment, useGLTF, useTexture } from "@react-three/drei";
import { renderBudget, roomBudget, sampleBudget } from "./quality.js";
import { polishedStone } from "./courtMaterials.js";
import * as T from "three";
import { createCameraPath, ease, lensAspect, SKY_END } from "./path.js";
import Flight from "./Flight.jsx";
import { finishes, studio } from "./studio.js";
import { arrivalCourt } from "./exterior.js";
import { applyDaylight } from "./daylight.js";
import { gallery, guestDoor, lobby } from "./lobby.js";
import { interiorView } from "./interiorView.js";
import { chandelier } from "./chandelier.js";
import { RoomMarkers } from "./RoomMarkers.jsx";

const Suite = lazy(() => {
  useGLTF.preload("/assets/arrival/packed/salon.glb");
  useLoader.preload(T.TextureLoader, "/assets/arrival/city.webp");
  useTexture.preload(["diff", "nor_gl", "arm"].map(id => "/assets/hotel/oak-" + id + ".jpg"));
  useGLTF.preload("/assets/hotel/furniture.glb");
  return import("./Suite.jsx");
});

const textures = [
  "daybreak",
  "district",
  "court-day",
  "wings",
  "crowns",
  "flats",
  "cloudbank",
  "cloud",
  "treetops",
  "roofscape",
  "interiors",
  "ficus",
  "frangipani",
  "bloom",
  "grass",
  ...finishes,
];
const compact = navigator.connection?.saveData || (navigator.deviceMemory || 8) <= 4 ||
  matchMedia("(max-width: 820px), (pointer: coarse) and (max-width: 1100px)").matches;
const small = new Set(["calacatta", "grove", "runner", "cloud", "cloudbank", "court-day", "district", "wings", "crowns",
  "flats", "heliconia", "interiors", "jasmine", "orchid", "outlook", "palm", "rain", "treetops"]);
const urls = textures.map(id => "/assets/arrival/" + (compact && small.has(id) ? "compact/" : "") + id + ".webp");
const environment = compact ? "/assets/arrival/compact/sunrise.hdr" : "/assets/hotel/sunrise.hdr";
const models = ["oasis", "court-lantern", "lounge"].map(id => "/assets/arrival/packed/" + id + ".glb");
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
const _sunOutsideOffset = new T.Vector3(-116, 99, 59);
const _sunInsideOffset = new T.Vector3(36, 57, -24);

function Building({ motion, plan, view, number, active, pins, pinLayer, onReady, onSuiteReady }) {
  const images = useLoader(T.TextureLoader, urls);
  const maps = useMemo(() => Object.fromEntries(textures.map((id, i) => [id, images[i]])), [images]);
  const { scene: oasis } = useGLTF(models[0]);
  const { scene: lantern } = useGLTF(models[1]);
  const { scene: salon } = useGLTF(models[2]);
  const { invalidate, advance, gl, scene, camera, size, setDpr } = useThree();
  const timing = useRef({});
  const [suiteRequested, setSuiteRequested] = useState(() => !!plan && motion.p >= 0.61);
  const handleSuiteReady = useMemo(() => () => {
    invalidate();
    onSuiteReady?.();
  }, [invalidate, onSuiteReady]);
  useLayoutEffect(() => {
    const rail = gl.domElement.closest(".mh-stage").offsetLeft;
    const stats = timing.current;
    stats.rail = rail;
    stats.cameraPath = createCameraPath(lensAspect(size.width, size.height, rail), view || undefined);
    stats.cameraPose = [];
    invalidate();
  }, [gl, size.width, size.height, view, invalidate]);
  const world = useMemo(() => {
    const kit = studio(maps, true);
    const court = arrivalCourt(kit, lantern, oasis);
    applyDaylight(kit, maps, [court.facade, court.woods, court.portico, court.garden]);
    const hall = lobby(kit, salon);
    const { passage, passageDetails } = gallery(kit);
    return { ...court, kit, ...hall, passage, passageDetails, canopy: chandelier(kit),
      viewPortico: interiorView(court.portico), viewHall: interiorView(hall.hall),
      viewPassage: interiorView(passage) };
  }, [maps, lantern, oasis, salon]);
  const door = useMemo(() => {
    const kit = studio(maps);
    const mesh = guestDoor(kit, number);
    const details = mesh.children.filter(o => o.material !== kit.m.oak);
    return { kit, mesh, details };
  }, [maps, number]);
  useEffect(() => () => world.kit.dispose(), [world]);
  useEffect(() => () => door.kit.dispose(), [door]);
  const sun = useRef(),
    ambient = useRef(),
    light = useRef(),
    accent = useRef();
  const mirror = useMemo(() => polishedStone(compact), []);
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
    let frame;
    stats.compiling = true;
    // Keep the cloud pass cheap while the driver links the material variants.
    // A separate readiness poll lets route changes cancel the wait immediately
    // without querying programs disposed after a guest signs out.
    frame = requestAnimationFrame(() => {
      gl.compile(scene, camera);
      const started = performance.now();
      function check() {
        if (performance.now() - started < 6000 && gl.info.programs.some(program => program.isReady && !program.isReady())) {
          frame = requestAnimationFrame(check);
          return;
        }
        stats.compiling = false;
        invalidate();
      }
      check();
    });
    return () => {
      cancelAnimationFrame(frame);
      stats.compiling = false;
    };
  }, [gl, scene, camera, motion, invalidate]);
  useLayoutEffect(() => {
    motion.invalidate = invalidate;
    // Draw immediately on the scroll follower's animation frame.
    motion.draw = () => advance(performance.now(), false);
    camera.rotation.order = "YXZ";
    camera.layers.enable(1);
    sun.current.shadow.camera.layers.enable(1);
    // Reveal the navigation by shifting the optical centre. Keep the canvas
    // full bleed so no blank strip can appear between the sky and the building.
    const { width, height } = size;
    const budget = renderBudget(width, height, window.devicePixelRatio || 1, compact,
      Math.min(gl.capabilities.maxTextureSize, gl.getContext().getParameter(gl.getContext().MAX_RENDERBUFFER_SIZE)));
    Object.assign(timing.current, { budget, roomBudget: roomBudget(width, height, budget),
      level: 1, pressure: 0, steady: 0, busy: false, constrained: false });
    setDpr(budget[0]);
    invalidate();
    return () => {
      cancelAnimationFrame(timing.current.readyFrame);
      timing.current.readyFrame = 0;
      delete motion.draw;
      delete motion.invalidate;
      clearTimeout(timing.current.id);
    };
  }, [motion, advance, invalidate, size.width, size.height, setDpr]);
  useFrame(() => {
    const now = performance.now(),
      stats = timing.current,
      dt = now - stats.last;
    stats.last = now;
    // Spring back to the route after a look around. The cutaway retains its angle.
    const wanted = motion.look || 0;
    const previous = stats.yaw || 0;
    const factor = motion.reduced ? 1 : -Math.expm1(-Math.min(dt || 16, 45) / (wanted ? 48 : 100));
    const yaw = Math.abs(previous - wanted) < 0.0005 ? wanted : previous + (wanted - previous) * factor;
    stats.yaw = yaw;
    let settling = yaw !== wanted;
    // Keep the orbit in continuous radians, even across multiple full turns.
    // Interpolate on display frames instead of stepping on pointer events.
    const dragFactor = motion.reduced ? 1 : -Math.expm1(-Math.min(dt || 16, 48) / 32);
    if (motion.p === 1) {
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
      const prior = stats.level;
      if (stats.busy) sampleBudget(stats, now - stats.lastMove, motion.interval);
      stats.lastMove = now;
      const budget = motion.p >= .86 ? stats.roomBudget : stats.budget;
      if (!stats.busy || stats.level !== prior || budget !== stats.motionBudget) setDpr(budget[stats.level]);
      stats.motionBudget = budget;
      if (!stats.busy) {
        stats.busy = true;
        // A slow GPU frame can outlast an idle timer. Only restore the
        // larger drawing buffer when all camera movement has finished.
        stats.id = setTimeout(function restore() {
          const remaining = 320 - (performance.now() - stats.lastMove);
          if (remaining > 0 || motion.scrolling || stats.settling) {
            stats.id = setTimeout(restore, Math.max(48, remaining));
            return;
          }
          stats.busy = false;
          stats.pressure = 0;
          setDpr(stats.budget[0]);
          invalidate();
        }, 320);
      }
    }
    const p = motion.p,
      inside = ease(0.395, 0.48, p),
      reveal = ease(0.91, 0.956, p);
    if (scene.background?.isColor) {
      scene.background.setRGB(.79 - .782 * reveal, .76 - .738 * reveal, .68 - .643 * reveal);
    }
    // Preload the suite early so it is already ready well before the lobby and door.
    if (plan && !suiteRequested && p >= 0.12) setSuiteRequested(true);
    const dusk = 0.73 + 0.08 * ease(0.16, 0.36, p);
    world.dusk.value = dusk;
    // A first draw beneath the opaque sky compiles the reflected variants of
    // the materials. Otherwise that work lands at the edge of the garden.
    const preparing = stats.compiling && p < 0.032;
    const warmup = !preparing && !stats.shadow && p < 0.032;
    mirror.material.uniforms.strength.value = ease(0.305, 0.344, p) * (1 - ease(0.586, 0.64, p));
    mirror.visible = warmup || mirror.material.uniforms.strength.value > 0;
    mirror.userData.constrained = stats.busy && !warmup &&
      (stats.constrained || stats.level >= 2 || motion.interval < 10);
    const rail = stats.rail * (p >= SKY_END ? 1 : ease(.146, SKY_END, p));
    stats.railOffset = rail;
    // Do not shade pixels behind the opaque sidebar. Leave two pixels of
    // overlap to cover the subpixel CSS translation of its leading edge.
    const crop = Math.max(0, Math.floor(rail) - 2);
    gl.setScissorTest(crop > 0);
    if (crop) gl.setScissor(crop, 0, size.width - crop, size.height);
    // A sliding rail shifts the principal point only. Recomputing the lens
    // from the animated width made tablet views zoom out mid-descent.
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
    // Ease the plaque into the free space beside the check-in card or above
    // the bottom sheet. Keep that framing until the door starts to open.
    const stage = size.width - rail;
    const atDoor = ease(0.762, 0.82, p) * (1 - ease(0.82, 0.873, p));
    let shiftX = 0, shiftY = 0;
    if (atDoor > 0) {
      if (size.width > 800) {
        const clearance = 0.45 * stage - Math.min(370, 0.42 * stage);
        shiftX = T.MathUtils.clamp(0.2 * size.height - clearance, 0, stage * 0.21);
      } else {
        shiftY = size.height * (0.17 + 0.11 * (1 - ease(620, 820, size.height)));
      }
    }
    const stacked = plan?.ensuite && size.width <= 670 && size.height > 580;
    const phoneLift = stacked ? ease(.94,1,p) : 0;
    // The stacked space selector takes up the upper part of a phone.
    // Move the optical centre, including the projected fixture markers.
    const topSpace = size.height < 710 ? 47 : 62;
    const shortWindow = plan?.ensuite && size.height <= 580 ? ease(.94, 1, p) : 0;
    camera.zoom = 1 - phoneLift * .16 * (1 - ease(620, 812, size.height)) - .068 * shortWindow;
    camera.setViewOffset(stage, size.height, shiftX * atDoor - rail, shiftY * atDoor - phoneLift * topSpace,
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
    world.garden.visible = !aboveClouds && p < 0.391;
    // The pool deck vanishes behind the front wing before street level.
    world.upper.visible = camera.position.y > 26;
    world.rear.visible = camera.position.y > 25.6;
    if (world.portico.visible) {
      world.lanterns.update(camera, gl.domElement.height);
      if (!warmup) world.viewPortico(camera);
    }
    world.slides.forEach((o, i) => {
      o.visible = world.portico.visible;
      o.position.x = (i ? 1 : -1) * (1 + 2.04 * ease(0.401, 0.456, p));
    });
    world.hall.visible = warmup || (p > 0.296 && p < 0.658);
    world.canopy.visible = warmup || (p > 0.305 && p < 0.521);
    world.passage.visible = warmup || (p > 0.296 && p < 0.922);
    door.mesh.visible = world.passage.visible;
    world.seating.visible = warmup || p > 0.361;
    if (!warmup && world.passage.visible) {
      if (!world.portico.visible) camera.updateMatrixWorld();
      if (world.hall.visible) world.viewHall(camera);
      const z = camera.position.z;
      // Keep the lit rooms visible through the opening. Door hardware,
      // frame edges and artwork are too small to see from the driveway.
      for (const detail of world.passageDetails) detail.visible = z < -10;
      for (const detail of door.details) detail.visible = z < -29;
      world.viewPassage(camera);
    }
    // The compact bed faces the entry. Swing the door closed behind
    // the guest once the camera has passed the full arc of the handle.
    const close = plan?.key === "compact" ? ease(.888, .906, p) : 0;
    door.mesh.rotation.y = plan ? 1.53 * ease(0.823, 0.864, p) * (1 - close) : 0;
    if (preparing) return;
    if (!stats.readyFrame) {
      stats.readyFrame = requestAnimationFrame(() => onReady(true));
    }
    const shadowStage =
      p < 0.34 ? "court" : p < 0.44 ? "canopy" :
      camera.position.y < (plan?.height || 3) - 0.22 ? "inside" : p < 0.976 ? "lift" : "cutaway";
    if (stats.shadow !== shadowStage || stats.shadowPlan !== view) {
      const outside = p < 0.44,
        radius = shadowStage === "court" ? 115 : 13;
      const source = sun.current;
      const target = source.target;
      target.position.set(0, 0, shadowStage === "court" ? -42 : outside ? 5 : -59);
      target.updateMatrixWorld();
      source.position
        .copy(target.position)
        .add(outside ? _sunOutsideOffset : _sunInsideOffset);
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
        const bath = plan.ensuite;
        const side = Math.sign(bath.cx - bath.partitionX) || 1;
        accent.current.position.set(
          bath.cx + side * .225,
          2.47,
          -55 + bath.front - 1.13,
        );
        accent.current.intensity = 4.7 * ease(.89, .901, p) * (1 - .65 * reveal);
      } else {
        accent.current.position.set(0, 2.9, -53.8);
        accent.current.intensity = 7 * (1 - roomLight);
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
    gl.domElement.dataset.progress = p.toFixed(6);
  }, -1);
  return (
    <>
      <color attach="background" args={["#e6e2d7"]} />
      <fog attach="fog" args={["#ced4c6", 79, 344]} />
      <Flight motion={motion} timing={timing} maps={maps} />
      <Environment files={environment} />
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
          <Suite maps={maps} plan={plan} view={view} motion={motion} active={active && pins} pinLayer={pinLayer} onReady={handleSuiteReady} />
        </Suspense>
      )}
    </>
  );
}
const Scene = memo(function Scene(props) {
  const drag = useRef(null);
  const pinLayer = useRef(null);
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
          if (!props.active) {
            const dx = e.clientX - start.x;
            props.motion.look = T.MathUtils.clamp(dx / Math.min(window.innerWidth * 0.4, 450), -1, 1);
            props.motion.invalidate?.();
            return;
          }
          const orbit = start.orbit - (e.clientX - start.x) * 0.009;
          // Leave vertical swipes entirely to native page scrolling on phones.
          const tilt = e.pointerType === "touch" ? start.tilt
            : T.MathUtils.clamp(start.tilt + (e.clientY - start.y) * 0.003, -0.32, 0.41);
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
          dpr={[1, 2]}
          gl={{
            antialias: false,
            powerPreference: "high-performance",
            toneMapping: T.ACESFilmicToneMapping,
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", props.onFallback, { once: true });
            useLoader.preload(T.TextureLoader, urls);
            useEnvironment.preload({ files: environment });
            for (const url of models) useGLTF.preload(url);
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
});

export default Scene;
