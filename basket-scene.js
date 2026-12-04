import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const container = document.getElementById("basket-canvas");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene(); // transparent: the CSS gradient shows through
const camera = new THREE.PerspectiveCamera(35, 1, 0.01, 1000);

// Drag to spin only: no zoom or pan, so the page still scrolls over the canvas
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enableZoom = false;
controls.enablePan = false;
controls.autoRotate = !reducedMotion;
controls.autoRotateSpeed = 1.2;
controls.minPolarAngle = Math.PI * 0.3;
controls.maxPolarAngle = Math.PI * 0.6;

// Neutral studio lighting instead of the old HDR photo, so the metal reflects
// soft white light rather than a winter evening scene
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
pmrem.dispose();

const key = new THREE.DirectionalLight(0xffffff, 1.2);
key.position.set(3, 5, 4);
scene.add(key);

let radius = 1;

function frame() {
  // Fit the model's bounding sphere to the canvas, whichever axis is tighter
  const vFov = THREE.MathUtils.degToRad(camera.fov);
  const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
  const dist = (radius * 0.92) / Math.sin(Math.min(vFov, hFov) / 2);
  const dir = camera.position.clone().normalize();
  if (dir.lengthSq() === 0) dir.set(0, 0.15, 1).normalize();
  camera.position.copy(dir.multiplyScalar(dist));
  camera.near = dist / 100;
  camera.far = dist * 10;
  camera.updateProjectionMatrix();
}

function resize() {
  const { clientWidth: w, clientHeight: h } = container;
  if (!w || !h) return;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  frame();
}

new GLTFLoader().load("/basket.glb", (gltf) => {
  const model = gltf.scene;
  const box = new THREE.Box3().setFromObject(model);
  model.position.sub(box.getCenter(new THREE.Vector3()));
  scene.add(model);

  radius = box.getBoundingSphere(new THREE.Sphere()).radius;
  camera.position.set(0, 0.15, 1);
  resize();
  container.classList.add("is-loaded");
});

new ResizeObserver(resize).observe(container);

// Only render while the hero is on screen
let visible = true;
new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(container);

renderer.setAnimationLoop(() => {
  if (!visible) return;
  controls.update();
  renderer.render(scene, camera);
});
