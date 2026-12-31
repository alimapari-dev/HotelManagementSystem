import {useEffect, useMemo} from "react";
import {Clone, RoundedBox, useGLTF, useTexture} from "@react-three/drei";
import {DoubleSide, RepeatWrapping, SRGBColorSpace} from "three";
import earcut from "earcut";
import { ownerModelPalette as ice } from "./ownerModelPalette.js";
const root="/assets/hotel/";
const ownerBedFinishes = { teak: ice.limestone, cane: ice.cream, linen: ice.cream, olive: ice.glass };

export function Model({ name, finishes, ...props }) {
  const { nodes } = useGLTF(root + "furniture.glb");
  const model = nodes[name];
  const { object, materials } = useMemo(() => {
    const materials = new Map();
    if (!finishes) return { object: model, materials };
    const object = model.clone(true);
    function recolor(material) {
      const color = finishes[material.name];
      if (!color) return material;
      if (!materials.has(material)) {
        const copy = material.clone();
        copy.color.set(color);
        materials.set(material, copy);
      }
      return materials.get(material);
    }
    object.traverse(mesh => {
      if (mesh.isMesh) mesh.material = Array.isArray(mesh.material)
        ? mesh.material.map(recolor) : recolor(mesh.material);
    });
    return { object, materials };
  }, [model, finishes]);
  useEffect(() => () => { for (const material of materials.values()) material.dispose(); }, [materials]);
  return (
    <group {...props}>
      <Clone object={object} castShadow receiveShadow />
    </group>
  );
}

export function Floor({ points, ownerColors = false }) {
  const [map, normal, arm] = useTexture(["diff", "nor_gl", "arm"].map((s) => root + "oak-" + s + ".jpg"));
  const [positions, uv, index] = useMemo(() => {
    const flat = points.flatMap((p) => [p.x, p.y]);
    return [
      new Float32Array(points.flatMap((p) => [p.x, 0, p.y])),
      new Float32Array(flat.map((v) => v / 3)),
      new Uint32Array(earcut(flat).reverse()),
    ];
  }, [points]);
  map.colorSpace = SRGBColorSpace;
  for (const tex of [map, normal, arm]) tex.wrapS = tex.wrapT = RepeatWrapping;
  return (
    <mesh receiveShadow>
      {/* Rebuild the normal buffer if a new floor has more or fewer vertices. */}
      <bufferGeometry key={points.length} onUpdate={(g) => g.computeVertexNormals()}>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-uv" args={[uv, 2]} />
        <bufferAttribute attach="index" args={[index, 1]} />
      </bufferGeometry>
      <meshStandardMaterial
        name="oak-floor"
        side={DoubleSide}
        map={ownerColors ? null : map}
        normalMap={normal}
        roughnessMap={arm}
        aoMap={arm}
        color={ownerColors ? ice.floor : "#a8d8ea"}
      />
    </mesh>
  );
}

function Panel({ at, size, color, glass, round = 0 }) {
  const surface = (
    <meshStandardMaterial
      color={color}
      transparent={!!glass}
      opacity={glass ? 0.18 : 1}
      depthWrite={!glass}
      roughness={glass ? 0.14 : 0.65}
    />
  );
  return round ? (
    <RoundedBox radius={round} smoothness={2} args={size} position={at} castShadow receiveShadow>
      {surface}
    </RoundedBox>
  ) : (
    <mesh position={at} castShadow={!glass} receiveShadow>
      <boxGeometry args={size} />
      {surface}
    </mesh>
  );
}

export function Equipment({ type, style, small, ownerColors = false, finishes }) {
  const wood = style.wood;
  if (type === "bed")
    return (
      <>
        <Panel size={[small ? 1.22 : 2.19, 0.02, 2.37]} at={[0, 0.015, 0.14]} color={style.fabric} />
        <Model name={small ? "Twin" : "King"} finishes={finishes || (ownerColors ? ownerBedFinishes : undefined)} />
      </>
    );
  if (type === "washroom unit" && style.bath)
    return (
      <group>
        <Panel size={[1.45, 0.54, 0.72]} at={[0, 0.29, 0]} color="#e1dacc" round={0.19} />
        <Panel size={[1.25, 0.08, 0.56]} at={[0, 0.544, 0]} color="#88b6ad" round={0.04} />
        <Panel size={[0.04, 0.82, 0.04]} at={[-0.78, 0.41, 0]} color="#b29662" />
        <Panel size={[0.28, 0.04, 0.04]} at={[-0.66, 0.82, 0]} color="#b29662" />
      </group>
    );
  if (type === "washroom unit")
    return (
      <group>
        <Panel size={[0.73, 0.58, 0.47]} at={[0, 0.31, 0]} color={wood} round={0.05} />
        <Panel size={[0.77, 0.14, 0.51]} at={[0, 0.67, 0]} color="#fff8ec" round={0.06} />
        <mesh position={[0, 0.754, 0]} rotation-x={Math.PI / 2} scale={[1, 0.77, 1]}>
          <torusGeometry args={[0.206, 0.051, 12, 32]} />
          <meshStandardMaterial color="white" />
        </mesh>
        <Panel size={[0.025, 0.22, 0.04]} at={[0, 0.825, -0.195]} color="#d9ad64" />
      </group>
    );
  if (type === "AC")
    return (
      <>
        <Panel size={[0.94, 0.31, 0.24]} at={[0, 2.2, 0]} color="#f7f6ed" round={0.046} />
        <Panel size={[0.83, 0.043, 0.025]} at={[0, 2.13, 0.12]} color="#444440" />
      </>
    );
  if (type === "socket")
    return (
      <>
        <Panel size={[0.23, 0.2, 0.06]} at={[0, 0.4, 0]} color="#fffaf4" round={0.018} />
        {[-1, 1].map((i) => (
          <Panel key={i} size={[0.025, 0.05, 0.02]} at={[i * 0.044, 0.4, 0.03]} color="#38372e" />
        ))}
      </>
    );
  const cabinet = type === "wardrobe" || type === "minibar";
  const h = type === "wardrobe" ? 1.92 : type === "minibar" ? 0.82 : 0.56;
  const width = type === "TV" ? 1.36 : cabinet ? 0.91 : 0.49;
  return (
    <>
      <Panel size={[width, h, 0.46]} at={[0, h / 2, 0]} color={wood} round={0.03} />
      {[-1, 1].map((i) => (
        <Panel key={i} size={[0.019, 0.19, 0.04]} at={[i * 0.055, h * 0.6, 0.239]} color="#dfbe78" />
      ))}
      {type === "TV" && (
        <>
          <Panel size={[1.2, 0.72, 0.065]} at={[0, 1.14, 0]} color="#171e20" round={0.02} />
          <Panel size={[0.055, 0.28, 0.07]} at={[0, 0.69, 0]} color="#282828" />
        </>
      )}
      {type === "WiFi router" && (
        <>
          <Panel size={[0.29, 0.077, 0.18]} at={[0, 0.61, 0]} color="#fffcf4" round={0.035} />
          {[-1, 1].map((i) => (
            <Panel key={i} size={[0.012, 0.21, 0.012]} at={[i * 0.11, 0.75, -0.07]} color="#38372e" />
          ))}
        </>
      )}
    </>
  );
}

