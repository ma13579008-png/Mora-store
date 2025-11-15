import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { createStoreExterior } from './storeExterior.js';
import { createStoreInterior } from './storeInterior.js';
import { createEnvironment } from './environment.js';
import { createLighting } from './lighting.js';
import { createParticleSystem, animateParticles } from './particles.js';

// Scene setup
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x6b8e5d, 0.015);
scene.background = new THREE.Color(0x87ceeb);

// Camera setup
const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(25, 15, 35);
camera.lookAt(0, 2, 0);

// Renderer setup
const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance'
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
renderer.outputColorSpace = THREE.SRGBColorSpace;

document.getElementById('canvas-container').appendChild(renderer.domElement);

// Controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 10;
controls.maxDistance = 80;
controls.maxPolarAngle = Math.PI / 2.1;
controls.target.set(0, 2, 0);

// Create scene elements
const lighting = createLighting(scene);
const environment = createEnvironment(scene);
const storeExterior = createStoreExterior(scene);
const storeInterior = createStoreInterior(scene);
const particleSystem = createParticleSystem(scene);

// Ground plane
const groundGeometry = new THREE.PlaneGeometry(200, 200, 50, 50);
const groundMaterial = new THREE.MeshStandardMaterial({
    color: 0x3a5a2a,
    roughness: 0.9,
    metalness: 0.1
});

// Add terrain variation
const groundMesh = new THREE.Mesh(groundGeometry, groundMaterial);
groundMesh.rotation.x = -Math.PI / 2;
groundMesh.receiveShadow = true;

// Terrain displacement
const positions = groundGeometry.attributes.position;
for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const y = positions.getY(i);
    const noise = Math.sin(x * 0.1) * Math.cos(y * 0.1) * 0.5;
    positions.setZ(i, noise);
}
positions.needsUpdate = true;
groundGeometry.computeVertexNormals();

scene.add(groundMesh);

// Animation clock
const clock = new THREE.Clock();

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    // Update controls
    controls.update();

    // Animate all particle systems (dust, fireflies, leaves, light shafts)
    animateParticles(scene, elapsedTime);

    // Gentle rotation on main dust particles
    if (particleSystem) {
        particleSystem.rotation.y = elapsedTime * 0.02;
    }

    // Animate lighting (subtle sun movement for golden hour effect)
    if (lighting.directionalLight) {
        const sunAngle = Math.sin(elapsedTime * 0.05) * 0.1;
        lighting.directionalLight.position.x = 40 + sunAngle * 10;
    }

    // Subtle camera sway for immersion (optional - can be disabled)
    // camera.position.y += Math.sin(elapsedTime * 0.3) * 0.005;

    // Render
    renderer.render(scene, camera);
}

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Double-click to reset view
renderer.domElement.addEventListener('dblclick', () => {
    camera.position.set(25, 15, 35);
    controls.target.set(0, 2, 0);
    controls.update();
});

// Hide loading screen and start animation
setTimeout(() => {
    const loadingScreen = document.getElementById('loading-screen');
    loadingScreen.classList.add('hidden');
    animate();
}, 1500);

// Export for debugging
window.scene = scene;
window.camera = camera;
window.renderer = renderer;
