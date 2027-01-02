import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { positionMarkers } from "./markerLayout.js";
import { useGLTF } from "@react-three/drei";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { TextureLoader, Vector3 } from "three";
import { Equipment, Floor } from "../../roomAssets.jsx";
import { ownerModelPalette as ice } from "../../ownerModelPalette.js";
import { studio } from "./studio.js";
import { furnish } from "./furnish.js";
import { washroom } from "./washroom.js";
import { contactMap, roomLight } from "./roomLight.js";
import { ease, roomAngle } from "./path.js";
import { guestBedFinishes, guestRoomPalette } from "./roomPalette.js";

const style = { wood: ice.limestone, fabric: guestRoomPalette.bedBase, bath: false };
const height = {
  bed: 1,
  TV: 1.56,
  wardrobe: 2,
  minibar: 1,
  AC: 2.45,
  "washroom unit": 1,
  "WiFi router": 0.94,
};

export default function Suite({ plan, view, maps, motion, active, pinLayer, onReady }) {
  const { gl, scene, camera, invalidate } = useThree();
  const reportedReady = useRef(false);
  useLayoutEffect(() => { invalidate(); }, [active, invalidate, view]);
  const { scene: chair } = useGLTF("/assets/arrival/packed/salon.glb");
  const city = useLoader(TextureLoader, "/assets/arrival/city.webp");
  const ceiling = useRef();
  const room = useRef();
  const main = useRef();
  const bathGroup = useRef();
  const projected = useMemo(() => view.items.map(() => new Vector3()), [view]);
  const isolated = view.key === "washroom";
  const structuralView = !!plan.ensuite && (view === plan || view === plan.ensuite);
  const bedroom = plan.bedroom || plan;
  const twinBeds = bedroom.key === "twin" || bedroom.items.filter(item => item.type === "bed").length > 1;
  const objects = useMemo(() => {
    const kit = studio({ ...maps, city });
    const furnishings = furnish(kit, bedroom, chair);
    const bath = plan.ensuite ? washroom(kit, {
      bathtub: plan.ensuite.bathtub !== false,
      window: plan.key === "compact",
    }) : null;
    return { kit, contact: contactMap(kit, plan), ...furnishings, bath };
  }, [maps, plan, bedroom, chair, city]);
  const bathTransform = plan.bathTransform || { position: [0, 0, 0], scale: [1, 1, 1] };
  useLayoutEffect(() => roomLight(room.current, plan, objects.contact, objects.kit), [objects, plan]);
  useLayoutEffect(() => {
    // The suite mounts only after unlock. Warm the shaders for objects
    // outside the doorway's narrow field of view before the overhead lift.
    if (motion.p >= 0.032 && motion.p < 0.87 && gl.extensions.has("KHR_parallel_shader_compile"))
      gl.compile(room.current, camera, scene);
  }, [gl, camera, scene, motion, objects]);
  useEffect(() => () => objects.kit.dispose(), [objects]);
  const floor = useMemo(() => bedroom.outline.map((p) => ({ x: p.x, y: p.z })), [bedroom]);
  useFrame(({ camera, size }) => {
    room.current.visible = motion.p >= 0.818;
    if (!room.current.visible) return;
    if (!reportedReady.current && onReady) {
      reportedReady.current = true;
      requestAnimationFrame(() => onReady());
    }
    if (active && pinLayer.current) {
      camera.updateMatrixWorld();
      for (let i = 0; i < projected.length; i++) {
        const { x, z, type, markerHeight } = view.items[i];
        const p = projected[i].set(x, markerHeight ?? height[type] ?? .9, z - 55).project(camera);
        p.x = (p.x + 1) * size.width * .5;
        p.y = (1 - p.y) * size.height * .5;
      }
      positionMarkers(pinLayer.current, projected, size.width, size.height, -camera.view.offsetX);
    }
    objects.cut.scale.y = 1 - (structuralView ? 0.42 : 0.735) * ease(0.91, 0.975, motion.p);
    // Keep the adjoining room visible through the doorway at eye level.
    const cutaway = isolated && motion.p > .936;
    main.current.visible = !cutaway;
    const angle = roomAngle(motion.p, motion.orbit, view.key,
      view.ensuite ? camera.view.fullWidth / size.height : undefined);
    const reveal = ease(.915,.973,motion.p);
    for (const edge of objects.perimeter) {
      edge.layer.visible = !cutaway;
      const face =
        (edge.x * Math.sin(angle) + edge.z * Math.cos(angle)) / Math.hypot(edge.x, edge.z || 0.001);
      edge.layer.scale.y = 1 - (structuralView ? .34 : .81) * reveal *
        ease(-.24, .23, isolated ? -face : face);
    }
    objects.roof.visible = camera.position.y < plan.height - 0.22;
    const bath = objects.bath;
    if (bath) {
      bathGroup.current.visible = view !== plan.bedroom || motion.p <= .936;
      const [east, front, back, divider] = bath.walls;
      front.visible = divider.visible = !cutaway;
      east.scale.y = 1 - (structuralView ? .38 : .79) * reveal * ease(-.24, .23, Math.sin(angle));
      front.scale.y = 1 - (structuralView ? .48 : .90) * reveal * ease(-.24, .23, Math.cos(angle));
      back.scale.y = 1 - (structuralView ? .38 : .79) * reveal * ease(-.24, .23, -Math.cos(angle));
      divider.scale.y = objects.perimeter.find(edge => edge.type === "partition").layer.scale.y;
      bath.screen.scale.y = 1 - .39 * reveal;
      bath.roof.visible = objects.roof.visible;
      bath.mirror.visible = isolated && bath.roof.visible;
    }
    for (const mirror of objects.mirrors) mirror.visible = objects.roof.visible && motion.p > 0.863;
    if (ceiling.current) ceiling.current.visible = objects.roof.visible;
    const lift = ease(0.924, 0.949, motion.p);
    objects.kit.m.city.opacity = 1 - lift;
    objects.kit.m.vista.opacity = .88 * lift;
    objects.outside.visible = motion.p < 0.949;
  }, -0.5);
  return (
    <group ref={room} position={[0, 0, -55]}>
      <group ref={main}>
        <Floor points={floor} ownerColors />
        {bedroom.items.filter(item => item.type === "bed").map(({ _id, x, z, ry }, i) => (
          <group key={_id || i} position={[x, 0, z]} rotation-y={ry}>
            <Equipment type="bed" style={style} small={twinBeds} ownerColors finishes={guestBedFinishes} />
          </group>
        ))}
        {[objects.base, objects.cut, objects.roof].map(o => <primitive key={o.uuid} object={o} />)}
      </group>
      {objects.perimeter.map(({ layer }) => (
        <primitive key={layer.uuid} object={layer} />
      ))}
      <primitive object={objects.outside} />
      {objects.bath && <group ref={bathGroup} position={bathTransform.position} scale={bathTransform.scale}>
        {[objects.bath.base, objects.bath.roof, objects.bath.screen, ...objects.bath.walls].map((o) => (
          <primitive key={o.uuid} object={o} />
        ))}
      </group>}
      {!isolated && plan.items.map(({ _id, type, x, z, ry }, i) =>
        type !== "bed" && !(plan.ensuite && type === "washroom unit") &&
        (plan.key === "compact" ? type === "minibar" : (!plan.key || type !== "TV")) && (
          <group key={_id || type + i} position={[x, 0, z]} rotation-y={ry}
            ref={plan.key && type === "AC" ? ceiling : undefined}>
            <Equipment type={type} style={style} ownerColors />
          </group>
        )
      )}
    </group>
  );
}
