# Three.js Sphere Animation - Documentation

## Project Overview
This is an interactive 3D sphere built with Three.js, featuring smooth animations, auto-rotation, and mouse-based color changing effects.

---

## Code Breakdown

### 1. **Imports & Setup**
```javascript
import * as THREE from 'three';
import { gsap } from 'gsap';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
```
- **THREE**: Core Three.js library for 3D graphics
- **gsap**: Animation library for smooth transitions
- **OrbitControls**: Allows camera rotation around the sphere

---

### 2. **Scene Creation**
```javascript
const scene = new THREE.Scene();
```
- Creates the 3D world where all objects live

---

### 3. **Sphere (Mesh) Creation**
```javascript
const geometry = new THREE.SphereGeometry(3, 64, 64);
const material = new THREE.MeshStandardMaterial({
  color: "#00ff83",
  roughness: 0.5,
})
const mesh = new THREE.Mesh(geometry, material);
```
- **Geometry**: Defines the shape (sphere with radius 3, 64 segments for smoothness)
- **Material**: Defines appearance (green color, realistic lighting)
- **Mesh**: Combines geometry + material

---

### 4. **Lighting Setup**
```javascript
const ambient = new THREE.AmbientLight(0xffffff, 0.05);
const light = new THREE.PointLight(0xffffff, 70);
light.position.set(0, 10, 10);
```
- **Ambient Light**: Provides base illumination (very low at 0.05 for dramatic shadows)
- **Point Light**: Creates the bright highlight (intensity 70, positioned above and to the side)

**To match your target image:**
```javascript
const ambient = new THREE.AmbientLight(0xffffff, 0.3);
const light = new THREE.PointLight(0xffffff, 100);
light.position.set(5, 10, 10);
```

---

### 5. **Camera Setup**
```javascript
const camera = new THREE.PerspectiveCamera(45, sizes.width / sizes.height, 0.1, 100);
camera.position.z = 20;
```
- **FOV**: 45 degrees
- **Aspect Ratio**: Matches window size
- **Position**: 20 units back on Z-axis

---

### 6. **Renderer**
```javascript
const renderer = new THREE.WebGLRenderer({ canvas })
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(2);
```
- Draws the scene to the canvas
- `setPixelRatio(2)`: Makes it sharp on high-DPI screens

---

### 7. **OrbitControls**
```javascript
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.autoRotate = true;
controls.autoRotateSpeed = 5;
```
- **enableDamping**: Smooth camera movement
- **autoRotate**: Sphere spins automatically
- **Speed**: 5 units per frame

---

### 8. **Animation Loop**
```javascript
const loop = () => {
  controls.update();
  renderer.render(scene, camera);
  window.requestAnimationFrame(loop);
}
```
- Runs 60 times per second
- Updates controls and re-renders the scene

---

### 9. **GSAP Timeline Animations**
```javascript
const tl = gsap.timeline({ defaults: { duration: 1 } });
tl.fromTo(mesh.scale, { z: 0, x: 0, y: 0 }, { z: 1, x: 1, y: 1 });
tl.fromTo('nav', { y: '-100%' }, { y: '0%' });
tl.fromTo('.title', { opacity: 0 }, { opacity: 1 });
```
- **Line 1**: Sphere scales from 0 to full size (zoom-in effect on page load)
- **Line 2**: Navigation slides down from top
- **Line 3**: Title fades in

---

### 10. **Mouse Color Interaction**
```javascript
window.addEventListener('mousemove', (e) => {
  if (mouseDown) {
    rgb = [
      Math.round((e.pageX / sizes.width) * 255),
      Math.round((e.pageY / sizes.height) * 255),
      150,
    ]
    let newColur = new THREE.Color(`rgb(${rgb.join(',')})`);
    gsap.to(mesh.material.color, {
      r: newColur.r,
      g: newColur.g,
      b: newColur.b,
    });
  }
})
```
- **When mouse is held down**: Sphere color changes based on mouse position
- **X-axis** → Red channel (0-255)
- **Y-axis** → Green channel (0-255)
- **Blue** → Fixed at 150

---

## 🎯 To Match Your Target Image

Replace your lighting code with:

```javascript
// lights
const ambient = new THREE.AmbientLight(0xffffff, 0.3);
scene.add(ambient);

// lights
const light = new THREE.PointLight(0xffffff, 100);
light.position.set(5, 10, 10);
scene.add(light);
```

**Why this works:**
- `ambient: 0.3` → Shows more of the sphere (not too dark)
- `point light: 100` → Creates a bright highlight
- `position (5, 10, 10)` → Light comes from upper-right, creating gradient effect

---

## Key Concepts

1. **MeshStandardMaterial NEEDS light** - Without light, it's black
2. **Ambient light** = base illumination (fills shadows)
3. **Point light** = directional highlight (creates depth)
4. **Lower ambient + strong point light** = dramatic gradient effect

---

## Live Demo
🌐 [View Live Site](https://vite-three-js-ten.vercel.app/)
