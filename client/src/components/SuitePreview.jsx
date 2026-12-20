import { useLayoutEffect, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import RoomMesh, { getRoomBounds } from "./RoomMesh.jsx";

function PreviewOrbit({ span, height }) {
  const controls = useRef(null);
  const camera = useThree(state => state.camera);
  const invalidate = useThree(state => state.invalidate);
  useLayoutEffect(() => {
    camera.position.set(0.77 * span, 1.47 * span, span);
    camera.far = span * 25;
    camera.updateProjectionMatrix();
    controls.current.target.set(0, height * 0.4, 0);
    controls.current.update();
    invalidate();
  }, [camera, height, span, invalidate]);
  return <OrbitControls ref={controls} makeDefault minDistance={span * 0.45}
    maxDistance={span * 4} maxPolarAngle={Math.PI * 0.485} />;
}

export default function SuitePreview({ room, active = false }) {
  const { width, depth, cx, cz } = getRoomBounds(room);
  const h = Number(room.wallHeight) || 3;
  const span = Math.max(width, depth, h * 1.45);
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      fallback={<p>3D needs WebGL. You can continue editing the plan.</p>}
      camera={{ fov: 47, near: 0.01 }}
    >
      <color attach="background" args={["#112b36"]} />
      <ambientLight intensity={1.45} />
      <directionalLight position={[5, 10, 9]} intensity={2} />
      <gridHelper args={[span * 6, 60, "#457171", "#244350"]} position={[0, -0.08, 0]} />
      <RoomMesh room={room} hideLabel ownerColors openIssues={active ? [{}] : []} />
      {room.amenities
        .filter((a) => a.type === "WiFi router")
        .map((a, i) => (
          <group key={i} position={[a.x - cx, h + 0.1, a.y - cz]}>
            {[0.22, 0.43, 0.64].map((radius) => (
              <mesh key={radius} rotation-x={-Math.PI / 2}>
                <ringGeometry args={[radius, radius + 0.065, 48]} />
                <meshBasicMaterial color="#ffcc66" toneMapped={false} />
              </mesh>
            ))}
            <mesh>
              <sphereGeometry args={[0.13, 24, 16]} />
              <meshBasicMaterial color="#ffb238" />
            </mesh>
          </group>
        ))}
      <PreviewOrbit span={span} height={h} />
    </Canvas>
  );
}
