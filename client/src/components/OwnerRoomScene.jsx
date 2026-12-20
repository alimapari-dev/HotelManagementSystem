import { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import RoomMesh, { RoomLabel } from "./RoomMesh.jsx";
import { ownerModelPalette as ice } from "./ownerModelPalette.js";

export default function OwnerRoomScene({ cameraPos, roomId, visibleLayout, activeRoom, selectedRoomId,
  openIssuesByRoom, setSelectedRoomId, setSelectedIssue }) {
  // The DOM labels share the page's React root, including during floor changes.
  const labels = useRef(new Map());
  const items = visibleLayout.map(({ room, position }) => ({
    room, position,
    selected: activeRoom?._id === room._id && Boolean(selectedRoomId || roomId),
    openIssues: openIssuesByRoom.get(String(room._id)) || [],
    onToggleSelect(clicked) {
      setSelectedIssue(null);
      setSelectedRoomId(prev => prev === clicked._id && !roomId ? null : clicked._id);
    },
    onSelectIssue(issue) {
      setSelectedIssue(issue);
      setSelectedRoomId(String(issue.room?._id || issue.room));
    },
  }));
  return (
    <div style={{position:"relative", height:"100%", isolation:"isolate", overflow:"hidden"}}>
      <Canvas
        frameloop="demand"
        dpr={[1, 1.5]}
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

        {items.map(item => <RoomMesh key={item.room._id} {...item} ownerColors labels={labels} />)}

        <OrbitControls
          makeDefault
          enableDamping
          enableRotate
          enableZoom
          target={[0, roomId ? (Number(activeRoom?.wallHeight) || 3) / 2 : 2, 0]}
        />
      </Canvas>
      {items.map(item => <div key={item.room._id} style={{position:"absolute", top:0, left:0, width:"max-content"}}
        ref={el => {
          if (el) labels.current.set(item.room._id, el);
          else labels.current.delete(item.room._id);
        }}>
        <RoomLabel {...item}/>
      </div>)}
    </div>
  );
}
