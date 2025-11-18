import React, { useRef, useEffect, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import Tube from "./Tube";

// Lights + grid + ground
function SceneHelpers() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[300, 500, 200]} intensity={0.9} />
      <gridHelper args={[1000, 50, "#222222", "#444444"]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, 0]}>
        <planeGeometry args={[1000, 1000]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
    </>
  );
}

export default function CanvasScene({
  tubes,
  setTubes,
  selectedId,
  setSelectedId,
  updateTube,
  snap,
  wireframe,
}) {
  const draggingRef = useRef(null);
  const raycaster = useRef(new THREE.Raycaster());
  const mouse = useRef(new THREE.Vector2());
  const cameraRef = useRef();
  const [jointBox, setJointBox] = useState(null);

  function pointerToXZPlane(event, camera) {
    const rect = event.target.getBoundingClientRect();
    mouse.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.current.setFromCamera(mouse.current, camera);
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const hit = new THREE.Vector3();
    raycaster.current.ray.intersectPlane(plane, hit);
    return hit;
  }

  function onPointerDown(e, id, camera) {
    e.stopPropagation();
    setSelectedId(id);
    draggingRef.current = {
      id,
      start: pointerToXZPlane(e, camera),
    };
  }

  function onPointerMove(e, camera) {
    if (!draggingRef.current) return;

    const info = draggingRef.current;
    const pt = pointerToXZPlane(e, camera);
    const delta = pt.clone().sub(info.start);
    const t = tubes.find((x) => x.id === info.id);
    if (!t) return;

    const newPos = {
      x: t.position.x + delta.x,
      y: t.position.y,
      z: t.position.z + delta.z,
    };

    updateTube(info.id, { position: newPos });
    draggingRef.current.start = pt;
    computeJointPreview(info.id, newPos);
  }

  function onPointerUp() {
    draggingRef.current = null;
    setJointBox(null);
  }

  // Bounding-box joint preview
  function computeJointPreview(id, posOverride) {
    const moving = tubes.find((t) => t.id === id);
    if (!moving) return setJointBox(null);

    const getBox = (t, pos) => {
      const { width, height, length } = t.params;
      const p = pos || t.position;
      const halfW = width / 2;
      const halfH = height / 2;
      const halfL = length / 2;

      return {
        min: new THREE.Vector3(p.x - halfW, p.y - halfH, p.z - halfL),
        max: new THREE.Vector3(p.x + halfW, p.y + halfH, p.z + halfL),
      };
    };

    const a = getBox(moving, posOverride);

    for (const t of tubes) {
      if (t.id === id) continue;
      const b = getBox(t);

      const intersect =
        a.min.x <= b.max.x &&
        a.max.x >= b.min.x &&
        a.min.y <= b.max.y &&
        a.max.y >= b.min.y &&
        a.min.z <= b.max.z &&
        a.max.z >= b.min.z;

      if (intersect) {
        const min = new THREE.Vector3(
          Math.max(a.min.x, b.min.x),
          Math.max(a.min.y, b.min.y),
          Math.max(a.min.z, b.min.z)
        );
        const max = new THREE.Vector3(
          Math.min(a.max.x, b.max.x),
          Math.min(a.max.y, b.max.y),
          Math.min(a.max.z, b.max.z)
        );

        setJointBox({ min, max });
        return;
      }
    }

    setJointBox(null);
  }

  function JointPreview() {
    if (!jointBox) return null;

    const size = new THREE.Vector3().subVectors(jointBox.max, jointBox.min);
    const center = new THREE.Vector3()
      .addVectors(jointBox.min, jointBox.max)
      .multiplyScalar(0.5);

    return (
      <mesh position={[center.x, center.y, center.z]}>
        <boxGeometry args={[size.x, size.y, size.z]} />
        <meshStandardMaterial
          color={0xff6666}
          transparent
          opacity={0.45}
        />
      </mesh>
    );
  }

  // Global camera preset handler
  window.setCameraPreset = function (name) {
    const cam = cameraRef.current;
    if (!cam) return;

    if (name === "front") cam.position.set(0, 0, 500);
    if (name === "side") cam.position.set(500, 0, 0);
    if (name === "top") cam.position.set(0, 500, 0);
    if (name === "iso") cam.position.set(300, 200, 300);

    cam.lookAt(0, 0, 0);
  };

  // Screenshot export
  window.saveScreenshot = function () {
    const canvas = document.querySelector("canvas");
    const data = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.download = "easyfab_screenshot.png";
    link.href = data;
    link.click();
  };

  function InteractionLayer() {
    const { camera, gl } = useThree();
    cameraRef.current = camera;

    useEffect(() => {
      const canvas = gl.domElement;

      const move = (e) => onPointerMove(e, camera);
      const up = () => onPointerUp();

      canvas.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);

      return () => {
        canvas.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      };
    }, [gl, camera, tubes]);

    return null;
  }

  return (
    <div className="canvas-wrap">
      <Canvas camera={{ position: [300, 200, 400], fov: 60 }}>
        <SceneHelpers />
        <OrbitControls makeDefault />
        <InteractionLayer />

        {tubes.map((t) => (
          <Tube
            key={t.id}
            id={t.id}
            params={t.params}
            position={t.position}
            rotationY={t.rotationY}
            selected={selectedId === t.id}
            wireframe={wireframe}
            onPointerDown={(e, id) => onPointerDown(e, id, cameraRef.current)}
            onDrag={(e, id) => {}}
          />
        ))}

        <JointPreview />
      </Canvas>
    </div>
  );
}
