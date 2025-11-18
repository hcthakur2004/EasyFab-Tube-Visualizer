# EasyFab Tube Visualizer — Desktop Application  
Built with **Electron + React + Vite + Three.js**

An interactive 3D desktop application to create, visualize, and manipulate **rectangular and square hollow tubes** with customizable dimensions, drag/rotate controls, joint previews, camera presets, presets, and export features.

This project is developed as part of the **EasyFab Software Development Intern Technical Challenge**.

---

## 🚀 Features

### ✔ Tube Types  
- Rectangular Tube  
- Square Tube  
- Auto-default dimensions when switching types  
- Fully editable: Width, Height, Thickness, Length  

### ✔ Geometry & Visualization  
- Hollow tube construction using 4-wall geometry  
- CAD-style **black edge outlines**  
- Wireframe / Solid modes  
- Real-time **2D profile preview** in sidebar  
- Tube presets (60×40, 50×50, 80×40)  

### ✔ Interaction & Controls  
- Drag tubes in workspace (XZ plane)  
- Rotate tubes using angle input  
- Optional **45° rotation snapping**  
- Select and highlight tubes  
- Duplicate tube  
- Remove tube  

### ✔ Joint Preview  
- Real-time bounding box intersection  
- Intersection zone highlighted in semi-transparent red  

### ✔ Camera Controls  
- Orbit, Pan, Zoom  
- Camera Presets  
  - Front  
  - Side  
  - Top  
  - Isometric  

### ✔ Extra Tools  
- Export scene screenshot (PNG)  
- Smooth selection pulse animation  
- Clean and simple UI  

---

## 🛠 Tech Stack
- **React + Vite** (UI, Dev Environment)  
- **Three.js + @react-three/fiber** (3D Rendering)  
- **Electron** (Desktop Framework)  
- **Electron-builder** (Packaging)  

---

## 📂 Project Structure

```

easyfab-tube-visualizer/
├── electron/
│   ├── main.js
│   └── preload.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── styles.css
│   └── components/
│       ├── CanvasScene.jsx
│       ├── Sidebar.jsx
│       └── Tube.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md

````

---

## ▶️ Running the Application (Development Mode)

### 1. Install dependencies  
```bash
npm install
````

### 2. Run the app (Vite + Electron)

```bash
npm run dev
```

The app opens automatically in an Electron window.

---

## 📦 Build the Standalone Executable

(Required by the EasyFab assignment)

### Build for production:

```bash
npm run dist
```
