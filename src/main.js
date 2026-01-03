import * as THREE from 'three';
import './../style.css';


// Create a new scene
const scene = new THREE.Scene();


// create our sphere
const geometry = new THREE.SphereGeometry(3, 64, 64);
const material = new THREE.MeshStandardMaterial({
  color: "#00ff83",
})

const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

// sizes 

const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
}


// lights
const light = new THREE.PointLight(0xffffff, 1, 100);
light.position.set(0, 10, 10);
scene.add(light);


// camera
const camera = new THREE.PerspectiveCamera(
  45,
  sizes.width / sizes.height,
  0.1,
  100,
);
camera.position.z = 20;
scene.add(camera);


// renderer
const canvas = document.querySelector(".webgl");
const renderer = new THREE.WebGLRenderer({ canvas })
renderer.setSize(sizes.width, sizes.height);
renderer.render(scene, camera);



// Resize

window.addEventListener('resize', () => {
  // update sizes

  console.log(window.innerHeight, "ssss")

  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  camera.aspect = sizes.width / sizes.height;
});