import * as THREE from 'three';

export function createLighting(scene) {
    // Ambient light - soft, warm base lighting
    const ambientLight = new THREE.AmbientLight(0xffd9a8, 0.4);
    scene.add(ambientLight);

    // Directional light - Golden hour sun
    const directionalLight = new THREE.DirectionalLight(0xffa94d, 1.2);
    directionalLight.position.set(40, 35, 30);
    directionalLight.castShadow = true;

    // Shadow configuration for optimal quality
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 150;
    directionalLight.shadow.camera.left = -50;
    directionalLight.shadow.camera.right = 50;
    directionalLight.shadow.camera.top = 50;
    directionalLight.shadow.camera.bottom = -50;
    directionalLight.shadow.bias = -0.0001;
    directionalLight.shadow.normalBias = 0.02;

    scene.add(directionalLight);

    // Secondary fill light - cooler blue from sky
    const fillLight = new THREE.DirectionalLight(0xa8d5ff, 0.3);
    fillLight.position.set(-20, 15, -20);
    scene.add(fillLight);

    // Hemisphere light for natural sky/ground color blending
    const hemisphereLight = new THREE.HemisphereLight(
        0x87ceeb, // Sky color (light blue)
        0x4a6b3a, // Ground color (forest green)
        0.6
    );
    scene.add(hemisphereLight);

    // Point light near store entrance - warm inviting glow
    const entranceLight = new THREE.PointLight(0xffd4a3, 0.8, 15);
    entranceLight.position.set(0, 3, 8);
    entranceLight.castShadow = true;
    entranceLight.shadow.mapSize.width = 512;
    entranceLight.shadow.mapSize.height = 512;
    scene.add(entranceLight);

    // Spotlight for dramatic store highlighting
    const spotLight = new THREE.SpotLight(0xffeaa7, 0.6);
    spotLight.position.set(10, 20, 10);
    spotLight.angle = Math.PI / 6;
    spotLight.penumbra = 0.3;
    spotLight.decay = 2;
    spotLight.distance = 40;
    spotLight.castShadow = true;
    spotLight.shadow.mapSize.width = 1024;
    spotLight.shadow.mapSize.height = 1024;
    spotLight.target.position.set(0, 0, 0);
    scene.add(spotLight);
    scene.add(spotLight.target);

    // Add volumetric god rays effect (simulated with light shafts)
    const godRayGeometry = new THREE.ConeGeometry(0.5, 30, 8, 1, true);
    const godRayMaterial = new THREE.MeshBasicMaterial({
        color: 0xfff4e6,
        transparent: true,
        opacity: 0.08,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    for (let i = 0; i < 5; i++) {
        const godRay = new THREE.Mesh(godRayGeometry, godRayMaterial.clone());
        godRay.position.set(
            (Math.random() - 0.5) * 20,
            15,
            (Math.random() - 0.5) * 20
        );
        godRay.rotation.x = Math.PI;
        godRay.material.opacity = 0.04 + Math.random() * 0.06;
        scene.add(godRay);
    }

    return {
        ambientLight,
        directionalLight,
        fillLight,
        hemisphereLight,
        entranceLight,
        spotLight
    };
}
