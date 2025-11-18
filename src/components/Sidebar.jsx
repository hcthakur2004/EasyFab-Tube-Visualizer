import React, { useState, useEffect } from "react";

export default function Sidebar({
  addTube,
  selected,
  setSelectedId,
  snap,
  setSnap,
  wireframe,
  setWireframe,
  updateSelectedRotation,
  removeSelected,
}) {
  // Tube params
  const [type, setType] = useState("rect");
  const [width, setWidth] = useState(60);
  const [height, setHeight] = useState(40);
  const [thickness, setThickness] = useState(4);
  const [length, setLength] = useState(200);
  const [angle, setAngle] = useState(0);

  // Apply default width/height when switching type
  useEffect(() => {
    if (type === "rect") {
      setWidth(60);
      setHeight(40);
    } else if (type === "square") {
      setWidth(50);
      setHeight(50);
    }
  }, [type]);

  return (
    <div className="sidebar">
      <div className="controls">
        <h2>Tube Controls</h2>

        <label>
          Type
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="rect">Rectangular</option>
            <option value="square">Square</option>
          </select>
        </label>

        <label>
          Width
          <input
            type="number"
            value={width}
            onChange={(e) => setWidth(+e.target.value)}
          />
        </label>

        <label>
          Height
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(+e.target.value)}
          />
        </label>

        <label>
          Thickness
          <input
            type="number"
            value={thickness}
            onChange={(e) => setThickness(+e.target.value)}
          />
        </label>

        <label>
          Length
          <input
            type="number"
            value={length}
            onChange={(e) => setLength(+e.target.value)}
          />
        </label>

        {/* 2D Profile preview */}
        <div
          style={{
            width: "100%",
            height: "120px",
            border: "1px solid #ccc",
            margin: "10px 0",
            position: "relative",
            background: "#fff",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: `${width}px`,
              height: `${height}px`,
              transform: "translate(-50%, -50%)",
              border: "2px solid #333",
              background: "rgba(80,150,250,0.25)",
            }}
          ></div>
        </div>

        {/* Presets */}
        <h3>Presets</h3>
        <button
          onClick={() => {
            setType("rect");
            setWidth(60);
            setHeight(40);
          }}
        >
          60 × 40
        </button>

        <button
          onClick={() => {
            setType("square");
            setWidth(50);
            setHeight(50);
          }}
        >
          50 × 50
        </button>

        <button
          onClick={() => {
            setType("rect");
            setWidth(80);
            setHeight(40);
          }}
        >
          80 × 40
        </button>

        <hr />

        <button
          onClick={() => {
            addTube({ type, width, height, thickness, length });
          }}
        >
          Add Tube
        </button>

        <button
          onClick={() => {
            if (!selected) return;
            const t = selected;
            addTube({
              type: t.params.type,
              width: t.params.width,
              height: t.params.height,
              thickness: t.params.thickness,
              length: t.params.length,
            });
          }}
        >
          Duplicate Tube
        </button>

        <hr />

        <h3>Camera Views</h3>
        <button onClick={() => window.setCameraPreset("front")}>Front</button>
        <button onClick={() => window.setCameraPreset("side")}>Side</button>
        <button onClick={() => window.setCameraPreset("top")}>Top</button>
        <button onClick={() => window.setCameraPreset("iso")}>Iso</button>

        <hr />

        <h3>Selection</h3>
        <div>{selected ? selected.id : "No selection"}</div>

        <label>
          Rotate (deg)
          <input
            type="number"
            value={angle}
            onChange={(e) => setAngle(+e.target.value)}
          />
        </label>

        <button onClick={() => updateSelectedRotation(angle)}>
          Apply Rotation
        </button>

        <button onClick={() => setSnap(!snap)}>
          {snap ? "Snap: ON (45°)" : "Snap: OFF"}
        </button>

        <button onClick={() => setWireframe(!wireframe)}>
          {wireframe ? "Wireframe: ON" : "Wireframe: OFF"}
        </button>

        <button onClick={() => selected && removeSelected()}>
          Remove Selected
        </button>

        <hr />
        <button onClick={() => window.saveScreenshot()}>Save Screenshot</button>

        <div className="footer">
          <p>Drag to move. Scroll to zoom. Right-drag to pan.</p>
          <p>EasyFab — Harish</p>
        </div>
      </div>
    </div>
  );
}
