import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createBuildingTexture, createGrassTexture, createRoadTexture } from './textures.js';

// 1. Scene & Renderer Setup
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#a8c9e0');

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Android Chrome performance ke liye
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

// 2. True Isometric (Orthographic) Camera - SimCity 4 Style
const aspect = window.innerWidth / window.innerHeight;
const frustumSize = 48;
const camera = new THREE.OrthographicCamera(
  (-frustumSize * aspect) / 2,
  (frustumSize * aspect) / 2,
  frustumSize / 2,
  -frustumSize / 2,
  1,
  500
);
camera.position.set(60, 58, 60);
camera.lookAt(0, 0, 0);

// 3. Smooth PC + Android Touch Controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.minZoom = 0.55;
controls.maxZoom = 3.2;
controls.maxPolarAngle = Math.PI / 2.3; // Ground ke neeche na jaye
controls.minPolarAngle = Math.PI / 5;
controls.screenSpacePanning = false;
// Left-click / 1-finger drag se map pan hoga (City Builder feel)
controls.mouseButtons = {
  LEFT: THREE.MOUSE.PAN,
  MIDDLE: THREE.MOUSE.DOLLY,
  RIGHT: THREE.MOUSE.ROTATE
};
controls.touches = {
  ONE: THREE.TOUCH.PAN,
  TWO: THREE.TOUCH.DOLLY_ROTATE
};

// 4. Crisp Daylight Lighting & Shadows
const hemiLight = new THREE.HemisphereLight('#ffffff', '#4e7a3b', 0.85);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight('#fff6e5', 1.6);
sunLight.position.set(45, 75, 30);
sunLight.castShadow = true;
sunLight.shadow.mapSize.width = 2048;
sunLight.shadow.mapSize.height = 2048;
sunLight.shadow.camera.near = 10;
sunLight.shadow.camera.far = 200;
const d = 55;
sunLight.shadow.camera.left = -d;
sunLight.shadow.camera.right = d;
sunLight.shadow.camera.top = d;
sunLight.shadow.camera.bottom = -d;
sunLight.shadow.bias = -0.0005;
scene.add(sunLight);

// 5. Samayun City Base Terrain (Lush Green Plains)
const grassMat = new THREE.MeshStandardMaterial({
  map: createGrassTexture(),
  roughness: 0.92
});
const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), grassMat);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// 6. Samayun River (Winding Blue Water + Sandy Banks)
const riverMat = new THREE.MeshStandardMaterial({
  color: '#6da9d2',
  roughness: 0.25,
  metalness: 0.15
});
const river = new THREE.Mesh(new THREE.PlaneGeometry(14, 140), riverMat);
river.rotation.x = -Math.PI / 2;
river.position.set(18, 0.04, 0);
river.receiveShadow = true;
scene.add(river);

// River Banks (Beige edges)
const bankMat = new THREE.MeshStandardMaterial({ color: '#c8b88a', roughness: 0.95 });
[-7.6, 7.6].forEach((offset) => {
  const bank = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 140), bankMat);
  bank.rotation.x = -Math.PI / 2;
  bank.position.set(18 + offset, 0.02, 0);
  bank.receiveShadow = true;
  scene.add(bank);
});

// 7. Starter Road Grid + Bridge + Roundabout
const roadTex = createRoadTexture();

function addRoad(x, z, width, length, rotateY = false) {
  const tex = roadTex.clone();
  tex.needsUpdate = true;
  tex.repeat.set(1, length / 4);
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, length), mat);
  mesh.rotation.x = -Math.PI / 2;
  if (rotateY) mesh.rotation.z = Math.PI / 2;
  mesh.position.set(x, 0.06, z);
  mesh.receiveShadow = true;
  scene.add(mesh);
}

// Main Avenues
addRoad(-6, 0, 3.2, 68, false);  // North-South Avenue
addRoad(6, 0, 2.6, 60, false);   // Riverfront Road
addRoad(0, -10, 3.2, 74, true);  // East-West Avenue (crosses Samayun River)
addRoad(-12, 12, 2.6, 44, true); // South Street

// Roundabout at (-6, -10)
const roundaboutOuter = new THREE.Mesh(
  new THREE.CylinderGeometry(3.2, 3.2, 0.08, 32),
  new THREE.MeshStandardMaterial({ color: '#36393f', roughness: 0.85 })
);
roundaboutOuter.position.set(-6, 0.04, -10);
roundaboutOuter.receiveShadow = true;
scene.add(roundaboutOuter);

const roundaboutPark = new THREE.Mesh(
  new THREE.CylinderGeometry(1.5, 1.5, 0.14, 24),
  new THREE.MeshStandardMaterial({ color: '#4c8c38', roughness: 0.9 })
);
roundaboutPark.position.set(-6, 0.08, -10);
scene.add(roundaboutPark);

// Samayun River Bridge at z = -10
const bridgeDeck = new THREE.Mesh(
  new THREE.BoxGeometry(17, 0.5, 3.8),
  new THREE.MeshStandardMaterial({ color: '#5c6168', roughness: 0.8 })
);
bridgeDeck.position.set(18, 0.8, -10);
bridgeDeck.castShadow = true;
bridgeDeck.receiveShadow = true;
scene.add(bridgeDeck);

// Bridge Pillars
[13, 23].forEach((px) => {
  const pillar = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 5.5, 4.2),
    new THREE.MeshStandardMaterial({ color: '#7d838c', roughness: 0.7 })
  );
  pillar.position.set(px, 2.6, -10);
  pillar.castShadow = true;
  scene.add(pillar);
});

// 8. Detailed Buildings Generator (SimCity 4 Style)
function addBuilding(x, z, w, h, d, wallColor, winColor, rows, cols, hasRoofBox = true) {
  const group = new THREE.Group();
  const sideTex = createBuildingTexture(wallColor, winColor, rows, cols);

  const sideMat = new THREE.MeshStandardMaterial({ map: sideTex, roughness: 0.55 });
  const roofMat = new THREE.MeshStandardMaterial({ color: '#59616a', roughness: 0.85 });

  const materials = [sideMat, sideMat, roofMat, roofMat, sideMat, sideMat];
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), materials);
  body.position.y = h / 2;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Rooftop mechanical unit / penthouse for realism
  if (hasRoofBox) {
    const roofBox = new THREE.Mesh(
      new THREE.BoxGeometry(w * 0.45, Math.min(1.2, h * 0.15), d * 0.45),
      new THREE.MeshStandardMaterial({ color: '#7b838c', roughness: 0.8 })
    );
    roofBox.position.y = h + Math.min(0.6, h * 0.075);
    roofBox.castShadow = true;
    group.add(roofBox);
  }

  group.position.set(x, 0, z);
  scene.add(group);
}

// Starter Downtown Samayun Skyscrapers & Mid-rises
addBuilding(0, -1, 4.5, 16, 4.5, '#d8dee4', '#6ba3be', 14, 5); // Samayun Tower
addBuilding(0, 5, 4.2, 11, 3.8, '#b89f85', '#4f6d7a', 10, 4);  // Classic Brick Mid-rise
addBuilding(-12, -2, 5.0, 7, 4.5, '#cfd6dc', '#5d8aa8', 6, 5); // Samayun Town Hall
addBuilding(-12, 5, 3.8, 12, 3.8, '#3b4a59', '#7ec0ee', 11, 4);// Glass Office Tower
addBuilding(0, -16, 4.0, 14, 4.0, '#e3e7eb', '#5e8fa8', 12, 4);// Riverfront High-rise
addBuilding(-12, -16, 4.5, 8, 4.0, '#c28b73', '#495867', 7, 4);// Heritage Apartments
addBuilding(29, -4, 4.2, 13, 4.2, '#d5dce2', '#5b8ea6', 12, 4);// East Bank Tower
addBuilding(29, -16, 3.8, 9, 3.8, '#a68c74', '#4d6575', 8, 4); // East Bank Plaza

// Residential Houses (Small pitched-style blocks)
const houseCoords = [
  [-20, -4], [-20, 1], [-20, 6], [-25, -4], [-25, 1], [-25, 6],
  [-18, 17], [-13, 17], [-8, 17], [0, 17], [5, 17]
];
houseCoords.forEach(([hx, hz]) => {
  addBuilding(hx, hz, 2.4, 2.2, 2.4, '#e6d8c3', '#4a6070', 2, 2, false);
});

// 9. Lush Trees along Riverfront & Parks
const trunkMat = new THREE.MeshStandardMaterial({ color: '#5c4033' });
const leavesMat = new THREE.MeshStandardMaterial({ color: '#3b6e28', roughness: 0.9 });

function addTree(x, z) {
  const tree = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 0.8, 6), trunkMat);
  trunk.position.y = 0.4;
  tree.add(trunk);

  const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85, 0), leavesMat);
  crown.position.y = 1.3;
  crown.castShadow = true;
  tree.add(crown);

  tree.position.set(x, 0, z);
  scene.add(tree);
}

for (let z = -28; z <= 28; z += 4.5) {
  if (Math.abs(z + 10) > 4) {
    addTree(9.2, z);
    addTree(26.5, z);
  }
}

// 10. Responsive Resize
window.addEventListener('resize', () => {
  const newAspect = window.innerWidth / window.innerHeight;
  camera.left = (-frustumSize * newAspect) / 2;
  camera.right = (frustumSize * newAspect) / 2;
  camera.top = frustumSize / 2;
  camera.bottom = -frustumSize / 2;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// 11. Animation Loop
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();
