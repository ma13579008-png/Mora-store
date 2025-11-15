import * as THREE from 'three';

export function createParticleSystem(scene) {
    // Create multiple particle systems for different effects

    // 1. Floating dust/pollen particles
    const dustParticles = createDustParticles();
    scene.add(dustParticles);

    // 2. Fireflies/glowing particles
    const fireflies = createFireflies();
    scene.add(fireflies);

    // 3. Leaf particles falling
    const leaves = createFallingLeaves();
    scene.add(leaves);

    // 4. Light shafts particles (God rays effect)
    const lightShaftParticles = createLightShaftParticles();
    scene.add(lightShaftParticles);

    // Return the main particle system for animation
    return dustParticles;
}

function createDustParticles() {
    const particleCount = 2000;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;

        // Distribute particles in a large volume
        positions[i3] = (Math.random() - 0.5) * 80;
        positions[i3 + 1] = Math.random() * 20;
        positions[i3 + 2] = (Math.random() - 0.5) * 80;

        // Golden hour dust color (warm whites and yellows)
        colors[i3] = 0.95 + Math.random() * 0.05;
        colors[i3 + 1] = 0.9 + Math.random() * 0.1;
        colors[i3 + 2] = 0.7 + Math.random() * 0.2;

        sizes[i] = Math.random() * 0.3 + 0.1;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.PointsMaterial({
        size: 0.15,
        vertexColors: true,
        transparent: true,
        opacity: 0.3,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const particles = new THREE.Points(geometry, material);
    return particles;
}

function createFireflies() {
    const fireflyCount = 50;
    const positions = new Float32Array(fireflyCount * 3);
    const colors = new Float32Array(fireflyCount * 3);
    const sizes = new Float32Array(fireflyCount);

    for (let i = 0; i < fireflyCount; i++) {
        const i3 = i * 3;

        // Distribute near ground and around vegetation
        const angle = Math.random() * Math.PI * 2;
        const radius = 5 + Math.random() * 15;
        positions[i3] = Math.cos(angle) * radius;
        positions[i3 + 1] = 0.5 + Math.random() * 3;
        positions[i3 + 2] = Math.sin(angle) * radius;

        // Warm yellow-green glow
        colors[i3] = 0.8 + Math.random() * 0.2;
        colors[i3 + 1] = 1.0;
        colors[i3 + 2] = 0.3 + Math.random() * 0.3;

        sizes[i] = 0.2 + Math.random() * 0.3;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.PointsMaterial({
        size: 0.4,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const fireflies = new THREE.Points(geometry, material);

    // Animate fireflies with pulsing effect
    fireflies.userData.animate = (elapsedTime) => {
        const positions = fireflies.geometry.attributes.position.array;
        const sizes = fireflies.geometry.attributes.size.array;

        for (let i = 0; i < fireflyCount; i++) {
            const i3 = i * 3;

            // Gentle floating motion
            positions[i3 + 1] += Math.sin(elapsedTime * 2 + i) * 0.002;

            // Pulsing size for twinkling effect
            sizes[i] = (0.2 + Math.random() * 0.3) * (0.8 + Math.sin(elapsedTime * 3 + i) * 0.2);
        }

        fireflies.geometry.attributes.position.needsUpdate = true;
        fireflies.geometry.attributes.size.needsUpdate = true;
    };

    return fireflies;
}

function createFallingLeaves() {
    const leafCount = 100;
    const positions = new Float32Array(leafCount * 3);
    const colors = new Float32Array(leafCount * 3);
    const sizes = new Float32Array(leafCount);
    const velocities = new Float32Array(leafCount * 3);

    for (let i = 0; i < leafCount; i++) {
        const i3 = i * 3;

        // Start at various heights
        positions[i3] = (Math.random() - 0.5) * 40;
        positions[i3 + 1] = Math.random() * 20 + 5;
        positions[i3 + 2] = (Math.random() - 0.5) * 40;

        // Autumn leaf colors
        const colorChoice = Math.random();
        if (colorChoice < 0.33) {
            // Brown
            colors[i3] = 0.55 + Math.random() * 0.15;
            colors[i3 + 1] = 0.35 + Math.random() * 0.15;
            colors[i3 + 2] = 0.15 + Math.random() * 0.1;
        } else if (colorChoice < 0.66) {
            // Orange
            colors[i3] = 0.9 + Math.random() * 0.1;
            colors[i3 + 1] = 0.5 + Math.random() * 0.2;
            colors[i3 + 2] = 0.1 + Math.random() * 0.1;
        } else {
            // Yellow-green
            colors[i3] = 0.7 + Math.random() * 0.2;
            colors[i3 + 1] = 0.8 + Math.random() * 0.2;
            colors[i3 + 2] = 0.2 + Math.random() * 0.2;
        }

        sizes[i] = 0.2 + Math.random() * 0.3;

        // Falling velocities
        velocities[i3] = (Math.random() - 0.5) * 0.01; // x drift
        velocities[i3 + 1] = -0.01 - Math.random() * 0.01; // y fall
        velocities[i3 + 2] = (Math.random() - 0.5) * 0.01; // z drift
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.PointsMaterial({
        size: 0.5,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        sizeAttenuation: true,
        depthWrite: false,
        map: createLeafTexture()
    });

    const leaves = new THREE.Points(geometry, material);

    // Store velocities for animation
    leaves.userData.velocities = velocities;
    leaves.userData.animate = (elapsedTime) => {
        const positions = leaves.geometry.attributes.position.array;
        const velocities = leaves.userData.velocities;

        for (let i = 0; i < leafCount; i++) {
            const i3 = i * 3;

            // Apply velocity with wind effect
            const windEffect = Math.sin(elapsedTime * 0.5 + positions[i3]) * 0.005;
            positions[i3] += velocities[i3] + windEffect;
            positions[i3 + 1] += velocities[i3 + 1];
            positions[i3 + 2] += velocities[i3 + 2];

            // Spiral motion as they fall
            const spiralAngle = elapsedTime + i;
            positions[i3] += Math.cos(spiralAngle) * 0.002;
            positions[i3 + 2] += Math.sin(spiralAngle) * 0.002;

            // Reset position when leaf reaches ground
            if (positions[i3 + 1] < 0) {
                positions[i3] = (Math.random() - 0.5) * 40;
                positions[i3 + 1] = 20 + Math.random() * 5;
                positions[i3 + 2] = (Math.random() - 0.5) * 40;
            }
        }

        leaves.geometry.attributes.position.needsUpdate = true;
    };

    return leaves;
}

function createLightShaftParticles() {
    const particleCount = 800;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    // Position particles along light shaft rays from sun direction
    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;

        // Create particles in cone shape from sun direction
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 15;
        const height = Math.random() * 15;

        positions[i3] = 20 + Math.cos(angle) * radius;
        positions[i3 + 1] = height;
        positions[i3 + 2] = 15 + Math.sin(angle) * radius;

        // Golden sunlight color
        colors[i3] = 1.0;
        colors[i3 + 1] = 0.9 + Math.random() * 0.1;
        colors[i3 + 2] = 0.6 + Math.random() * 0.2;

        sizes[i] = 0.1 + Math.random() * 0.2;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.PointsMaterial({
        size: 0.2,
        vertexColors: true,
        transparent: true,
        opacity: 0.15,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const lightShafts = new THREE.Points(geometry, material);

    lightShafts.userData.animate = (elapsedTime) => {
        const positions = lightShafts.geometry.attributes.position.array;

        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;

            // Slow floating motion
            positions[i3 + 1] += Math.sin(elapsedTime + i) * 0.001;
        }

        lightShafts.geometry.attributes.position.needsUpdate = true;
    };

    return lightShafts;
}

function createLeafTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');

    // Draw simple leaf shape
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.ellipse(16, 16, 12, 8, Math.PI / 4, 0, Math.PI * 2);
    ctx.fill();

    const texture = new THREE.CanvasTexture(canvas);
    return texture;
}

// Export animation function for external use
export function animateParticles(scene, elapsedTime) {
    scene.traverse((object) => {
        if (object instanceof THREE.Points && object.userData.animate) {
            object.userData.animate(elapsedTime);
        }
    });
}
