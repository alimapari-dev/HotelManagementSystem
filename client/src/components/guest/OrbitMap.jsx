import { Component, Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Edges, OrbitControls, useTexture } from "@react-three/drei";
import { Shape, Vector3 } from "three";
import { useHotelMedia } from "./MapView.jsx";

const fallback = <p role="status">3D is unavailable. Choose Floor plan to continue exploring.</p>;
class MapBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? fallback : this.props.children; }
}

function Diagram({ url, width, depth }) {
  const image = useTexture(url);
  return <mesh rotation-x={-Math.PI/2}>
    <planeGeometry args={[width, depth]} />
    <meshBasicMaterial map={image} />
  </mesh>;
}

function Plan({ map, pins, url }) {
  const ratio = map.aspectRatio || 1.6;
  const width = Math.min(8, 8 * ratio), depth = width / ratio;
  // Keep accessible controls in the dialog's DOM. Project their tips into
  // screen space on demand while orbiting, zooming or resizing the canvas.
  const position = useMemo(() => new Vector3(), []);
  useFrame(({ camera, size }) => {
    map.places.forEach((place, index) => {
      const pin = pins.current[index];
      if (!pin) return;
      position.set((place.x - .5) * width, .78, (place.y - .5) * depth).project(camera);
      pin.hidden = position.z > 1 || position.z < -1;
      pin.style.left = (position.x + 1) * size.width / 2 + "px";
      pin.style.top = (1 - position.y) * size.height / 2 + "px";
    });
  });
  const outlines = useMemo(() => (map.geometry || []).map(polygon => {
    const shape = new Shape();
    polygon.forEach(({ x, y }, i) => shape[i ? "lineTo" : "moveTo"]((x - .5) * width, (.5 - y) * depth));
    shape.closePath();
    return shape;
  }), [map, width, depth]);
  return <>
    <ambientLight intensity={1.7} />
    <directionalLight position={[5, 9, 3]} intensity={2.2} />
    <mesh position-y={-.09}>
      <boxGeometry args={[width + .2, .16, depth + .2]} />
      <meshStandardMaterial color="#c8d6dd" />
    </mesh>
    {url ? <Diagram url={url} width={width} depth={depth}/> :
      outlines.map((shape, i) => <mesh key={i} rotation-x={-Math.PI/2}>
        <extrudeGeometry args={[shape, { depth: .23, bevelEnabled: false }]} />
        <meshStandardMaterial color="#f8f1dc" />
        <Edges color="#967b54"/>
      </mesh>)}
    {map.places.map(place => <group key={place._id} position={[(place.x-.5)*width,.38,(place.y-.5)*depth]}>
      <mesh><cylinderGeometry args={[.032,.032,.68,8]} /><meshStandardMaterial color="#59482f"/></mesh>
    </group>)}
    <OrbitControls makeDefault minDistance={2} maxDistance={22} maxPolarAngle={Math.PI * .47} enablePan={false}/>
  </>;
}

export default function OrbitMap(props) {
  const pins = useRef([]);
  const asset = useHotelMedia(props.map.diagram);
  return <MapBoundary>
    <div className="tour-viewport" aria-label="3D floor map">
      <Canvas frameloop="demand" camera={{ position: [0, 10, 9], fov: 48 }} dpr={[1, 1.5]} fallback={fallback}>
        <Suspense fallback={null}><Plan map={props.map} pins={pins} url={asset?.url}/></Suspense>
      </Canvas>
      {props.map.places.map((place, index) => <button key={place._id} ref={node => { pins.current[index] = node; }}
        type="button" className="tour-pin" aria-label={place.name} aria-pressed={props.selected === index}
        onClick={() => props.select(index)}>{index + 1}</button>)}
    </div>
    <small>Drag to rotate. Pinch or scroll to zoom. Select a numbered pin to visit.</small>
  </MapBoundary>;
}
