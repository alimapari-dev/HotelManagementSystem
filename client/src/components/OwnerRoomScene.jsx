import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import RoomMesh from "./RoomMesh.jsx";
import { ownerModelPalette as ice } from "./ownerModelPalette.js";

export default function OwnerRoomScene({ cameraPos, roomId, visibleLayout, activeRoom, selectedRoomId,
  openIssuesByRoom, setSelectedRoomId, setSelectedIssue }) {
  return (
    <Canvas
      frameloop="demand"
      shadows
      style={{ isolation: "isolate" }}
      camera={{ position: cameraPos, fov: 45 }}
      onPointerMissed={() => {
        if (!roomId) setSelectedRoomId(null);
        setSelectedIssue(null);
      }}
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[14, 22, 14]} intensity={1.1} castShadow />
      <gridHelper args={[48, 48, ice.glass, "#c7dfed"]} position={[0, -0.01, 0]} />

      {visibleLayout.map(({ room: r, position }) => (
        <RoomMesh
          key={r._id}
          room={r}
          ownerColors
          position={position}
          selected={activeRoom?._id === r._id && Boolean(selectedRoomId || roomId)}
          openIssues={openIssuesByRoom.get(String(r._id)) || []}
          onToggleSelect={(clicked) => {
            setSelectedIssue(null);
            setSelectedRoomId((prev) =>
              prev === clicked._id && !roomId ? null : clicked._id,
            );
          }}
          onSelectIssue={(issueItem) => {
            setSelectedIssue(issueItem);
            setSelectedRoomId(String(issueItem.room?._id || issueItem.room));
          }}
        />
      ))}

      <OrbitControls
        makeDefault
        enableDamping
        enableRotate
        enableZoom
        target={[0, roomId ? (Number(activeRoom?.wallHeight) || 3) / 2 : 2, 0]}
      />
    </Canvas>
  );
}
