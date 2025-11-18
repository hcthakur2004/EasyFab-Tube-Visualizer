import React, { useRef, useMemo, useEffect } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

export default function Tube({
  id,
  params,
  position,
  rotationY,
  selected,
  onPointerDown,
  onDrag,
  wireframe,
}) {
  const groupRef = useRef();

  const walls = useMemo(() => {
    const { width, height, thickness, length } = params;
    const halfW = width / 2;
    const halfH = height / 2;

    return [
      { size: [width, thickness, length], pos: [0, halfH - thickness / 2, 0] },
      { size: [width, thickness, length], pos: [0, -halfH + thickness / 2, 0] },
      {
        size: [thickness, height - 2 * thickness, length],
        pos: [-halfW + thickness / 2, 0, 0],
      },
      {
        size: [thickness, height - 2 * thickness, length],
        pos: [halfW - thickness / 2, 0, 0],
      },
    ];
  }, [params]);

  useEffect(() => {
    if (!groupRef.current) return;
    groupRef.current.position.set(position.x, position.y + 0.01, position.z);
    groupRef.current.rotation.y = rotationY || 0;
  }, [position, rotationY]);

  useFrame(() => {
    if (groupRef.current && selected) {
      const s = 1 + 0.02 * Math.sin(Date.now() / 200);
      groupRef.current.scale.set(s, s, s);
    } else if (groupRef.current) {
      groupRef.current.scale.set(1, 1, 1);
    }
  });

  return (
    <group
      ref={groupRef}
      name={id}
      onPointerDown={(e) => {
        e.stopPropagation();
        onPointerDown && onPointerDown(e, id);
      }}
      onPointerMove={(e) => {
        if (e.buttons === 1) onDrag && onDrag(e, id);
      }}
    >
      {walls.map((w, i) => (
        <group key={i}>
          {/* Tube wall */}
          <mesh position={w.pos}>
            <boxGeometry args={w.size} />
            <meshStandardMaterial
              color={selected ? 0x77aaff : 0x6ea8fe}
              metalness={0.2}
              roughness={0.5}
              wireframe={wireframe}
            />
          </mesh>

          {/* Outline edges */}
          <lineSegments position={w.pos}>
            <edgesGeometry args={[new THREE.BoxGeometry(...w.size)]} />
            <lineBasicMaterial color="black" linewidth={1} />
          </lineSegments>
        </group>
      ))}
    </group>
  );
}
