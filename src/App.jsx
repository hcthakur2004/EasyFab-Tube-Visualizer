import React, { useState, useRef } from 'react';
import CanvasScene from './components/CanvasScene';
import Sidebar from './components/Sidebar';

export default function App() {
  const [tubes, setTubes] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [snap, setSnap] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const nextId = useRef(1);

  function addTube(params) {
    const id = 'tube-' + nextId.current++;
    const defaultPos = { x: (tubes.length % 5) * 120 - 240, y: 0, z: 0 };
    setTubes(t => [...t, { id, params, position: defaultPos, rotationY: 0 }]);
  }

  function updateTube(id, patch) {
    setTubes(t => t.map(tt => (tt.id === id ? { ...tt, ...patch } : tt)));
  }

  function removeTube(id) {
    setTubes(t => t.filter(tt => tt.id !== id));
    if (selectedId === id) setSelectedId(null);
  }

  return (
    <div className="app-root">
      <Sidebar
        addTube={addTube}
        selected={tubes.find(t => t.id === selectedId)}
        setSelectedId={setSelectedId}
        snap={snap}
        setSnap={setSnap}
        wireframe={wireframe}
        setWireframe={setWireframe}
        updateSelectedRotation={(deg) => {
          if (!selectedId) return;
          const angle = snap ? Math.round(deg / 45) * 45 : deg;
          updateTube(selectedId, { rotationY: (angle * Math.PI) / 180 });
        }}
        removeSelected={() => selectedId && removeTube(selectedId)}
      />
      <CanvasScene
        tubes={tubes}
        setTubes={setTubes}
        selectedId={selectedId}
        setSelectedId={setSelectedId}
        updateTube={updateTube}
        snap={snap}
        wireframe={wireframe}
      />
    </div>
  );
}
