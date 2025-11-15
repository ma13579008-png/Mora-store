import * as THREE from 'three';

export function createStoreInterior(scene) {
    const interiorGroup = new THREE.Group();

    // Polished bamboo flooring with embedded LED lights
    const floorGeometry = new THREE.PlaneGeometry(11, 9);
    const floorMaterial = new THREE.MeshStandardMaterial({
        color: 0xd4a574,
        roughness: 0.3,
        metalness: 0.1,
        emissive: 0xffedd5,
        emissiveIntensity: 0.05
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0.1, 0);
    floor.receiveShadow = true;
    interiorGroup.add(floor);

    // Floor LED strips (embedded lighting)
    for (let i = 0; i < 5; i++) {
        const ledGeometry = new THREE.PlaneGeometry(0.1, 9);
        const ledMaterial = new THREE.MeshBasicMaterial({
            color: 0xfffacd,
            transparent: true,
            opacity: 0.3,
            side: THREE.DoubleSide
        });
        const led = new THREE.Mesh(ledGeometry, ledMaterial);
        led.rotation.x = -Math.PI / 2;
        led.position.set(-4 + i * 2, 0.11, 0);
        interiorGroup.add(led);
    }

    // Living walls with vertical gardens
    createLivingWall(interiorGroup, -5.8, 3, 0, Math.PI / 2);
    createLivingWall(interiorGroup, 5.8, 3, 0, -Math.PI / 2);

    // Exposed beam ceiling with hanging planters
    createCeiling(interiorGroup);

    // Central display area - perfume bottles
    createCentralDisplay(interiorGroup);

    // Consultation counter
    createConsultationCounter(interiorGroup);

    // Sampling/tasting nook
    createSamplingNook(interiorGroup);

    // Minimalist sustainable furniture
    createFurniture(interiorGroup);

    // Aromatic herb displays
    createHerbDisplays(interiorGroup);

    // Decorative elements
    createDecorativeElements(interiorGroup);

    scene.add(interiorGroup);
    return interiorGroup;
}

function createLivingWall(group, x, y, z, rotationY) {
    // Wall base structure
    const wallGeometry = new THREE.PlaneGeometry(9, 5);
    const wallMaterial = new THREE.MeshStandardMaterial({
        color: 0x3a5a2a,
        roughness: 0.95
    });
    const wall = new THREE.Mesh(wallGeometry, wallMaterial);
    wall.position.set(x, y, z);
    wall.rotation.y = rotationY;
    wall.receiveShadow = true;
    group.add(wall);

    // Vertical garden elements
    const gardenElements = [
        { color: 0x2d5016, count: 40, size: 0.15 }, // Ferns
        { color: 0x4a7c2c, count: 30, size: 0.12 }, // Succulents
        { color: 0x9370db, count: 15, size: 0.08 }, // Lavender
        { color: 0x90ee90, count: 15, size: 0.08 }, // Mint
        { color: 0xf0e68c, count: 10, size: 0.08 }  // Jasmine
    ];

    gardenElements.forEach(element => {
        for (let i = 0; i < element.count; i++) {
            const plantGeometry = new THREE.SphereGeometry(element.size, 6, 6);
            const plantMaterial = new THREE.MeshStandardMaterial({
                color: element.color,
                roughness: 0.9
            });
            const plant = new THREE.Mesh(plantGeometry, plantMaterial);

            const offsetX = Math.cos(rotationY) * 0.15;
            const offsetZ = Math.sin(rotationY) * 0.15;

            plant.position.set(
                x + offsetX + (Math.random() - 0.5) * 0.3,
                y + (Math.random() - 0.5) * 4,
                z + offsetZ + (Math.random() - 0.5) * 0.3
            );
            plant.castShadow = true;
            group.add(plant);
        }
    });
}

function createCeiling(group) {
    // Exposed wooden beams
    const beamGeometry = new THREE.BoxGeometry(0.3, 0.3, 12);
    const beamMaterial = new THREE.MeshStandardMaterial({
        color: 0x654321,
        roughness: 0.8
    });

    for (let i = 0; i < 4; i++) {
        const beam = new THREE.Mesh(beamGeometry, beamMaterial);
        beam.position.set(-4 + i * 2.5, 5.5, 0);
        beam.castShadow = true;
        group.add(beam);
    }

    // Cross beams
    const crossBeamGeometry = new THREE.BoxGeometry(12, 0.3, 0.3);
    for (let i = 0; i < 3; i++) {
        const crossBeam = new THREE.Mesh(crossBeamGeometry, beamMaterial);
        crossBeam.position.set(0, 5.5, -3 + i * 3);
        crossBeam.castShadow = true;
        group.add(crossBeam);
    }

    // Hanging planters with orchids and trailing vines
    const hangerPositions = [
        [-3, 5.3, -2], [3, 5.3, -2],
        [-3, 5.3, 2], [3, 5.3, 2],
        [0, 5.3, 0]
    ];

    hangerPositions.forEach(pos => {
        // Rope/chain
        const ropeGeometry = new THREE.CylinderGeometry(0.02, 0.02, 1.5);
        const ropeMaterial = new THREE.MeshStandardMaterial({ color: 0x4a3520 });
        const rope = new THREE.Mesh(ropeGeometry, ropeMaterial);
        rope.position.set(pos[0], pos[1] - 0.75, pos[2]);
        group.add(rope);

        // Planter
        const planterGeometry = new THREE.CylinderGeometry(0.25, 0.2, 0.3, 8);
        const planterMaterial = new THREE.MeshStandardMaterial({
            color: 0x8b7355,
            roughness: 0.6
        });
        const planter = new THREE.Mesh(planterGeometry, planterMaterial);
        planter.position.set(pos[0], pos[1] - 1.6, pos[2]);
        planter.castShadow = true;
        group.add(planter);

        // Orchid flowers
        for (let i = 0; i < 3; i++) {
            const orchidGeometry = new THREE.SphereGeometry(0.06, 6, 6);
            const orchidMaterial = new THREE.MeshStandardMaterial({
                color: [0xff69b4, 0x9370db, 0xffffff][i % 3],
                emissive: 0x222222
            });
            const orchid = new THREE.Mesh(orchidGeometry, orchidMaterial);
            orchid.position.set(
                pos[0] + (Math.random() - 0.5) * 0.3,
                pos[1] - 1.4 + Math.random() * 0.2,
                pos[2] + (Math.random() - 0.5) * 0.3
            );
            group.add(orchid);
        }

        // Trailing vines
        for (let i = 0; i < 5; i++) {
            const vineGeometry = new THREE.CylinderGeometry(0.01, 0.01, 0.8 + Math.random() * 0.5);
            const vineMaterial = new THREE.MeshStandardMaterial({ color: 0x3a5a2a });
            const vine = new THREE.Mesh(vineGeometry, vineMaterial);
            vine.position.set(
                pos[0] + (Math.random() - 0.5) * 0.3,
                pos[1] - 2.1,
                pos[2] + (Math.random() - 0.5) * 0.3
            );
            vine.rotation.z = (Math.random() - 0.5) * 0.3;
            group.add(vine);
        }
    });
}

function createCentralDisplay(group) {
    // Display island - circular platform
    const platformGeometry = new THREE.CylinderGeometry(2, 2, 0.1, 16);
    const platformMaterial = new THREE.MeshStandardMaterial({
        color: 0xd4a574,
        roughness: 0.4,
        metalness: 0.2
    });
    const platform = new THREE.Mesh(platformGeometry, platformMaterial);
    platform.position.set(0, 1, -1);
    platform.castShadow = true;
    platform.receiveShadow = true;
    group.add(platform);

    // Perfume bottles arranged in circle
    const bottleCount = 12;
    const bottleColors = [
        0xff69b4, 0x9370db, 0xffd700, 0x00ced1,
        0xff6347, 0x98fb98, 0xdda0dd, 0xf0e68c
    ];

    for (let i = 0; i < bottleCount; i++) {
        const angle = (i / bottleCount) * Math.PI * 2;
        const radius = 1.5;
        const x = Math.cos(angle) * radius;
        const z = -1 + Math.sin(angle) * radius;

        // Bottle base
        const bottleGeometry = new THREE.CylinderGeometry(0.08, 0.1, 0.25, 8);
        const bottleMaterial = new THREE.MeshPhysicalMaterial({
            color: bottleColors[i % bottleColors.length],
            transparent: true,
            opacity: 0.7,
            roughness: 0.1,
            metalness: 0.3,
            transmission: 0.5,
            thickness: 0.5,
            clearcoat: 1.0
        });
        const bottle = new THREE.Mesh(bottleGeometry, bottleMaterial);
        bottle.position.set(x, 1.2, z);
        bottle.castShadow = true;
        group.add(bottle);

        // Bottle cap
        const capGeometry = new THREE.CylinderGeometry(0.06, 0.08, 0.08, 8);
        const capMaterial = new THREE.MeshStandardMaterial({
            color: 0xd4af37,
            roughness: 0.3,
            metalness: 0.8
        });
        const cap = new THREE.Mesh(capGeometry, capMaterial);
        cap.position.set(x, 1.4, z);
        group.add(cap);

        // Subtle glow around bottles
        const glowLight = new THREE.PointLight(bottleColors[i % bottleColors.length], 0.2, 1);
        glowLight.position.set(x, 1.2, z);
        group.add(glowLight);
    }

    // Central decorative element (flower arrangement)
    const centerVaseGeometry = new THREE.CylinderGeometry(0.15, 0.2, 0.3, 8);
    const centerVaseMaterial = new THREE.MeshStandardMaterial({
        color: 0x8b7355,
        roughness: 0.5
    });
    const centerVase = new THREE.Mesh(centerVaseGeometry, centerVaseMaterial);
    centerVase.position.set(0, 1.15, -1);
    group.add(centerVase);

    // Flowers in center vase
    for (let i = 0; i < 5; i++) {
        const flowerGeometry = new THREE.SphereGeometry(0.08, 8, 8);
        const flowerMaterial = new THREE.MeshStandardMaterial({
            color: bottleColors[i],
            emissive: 0x222222
        });
        const flower = new THREE.Mesh(flowerGeometry, flowerMaterial);
        flower.position.set(
            (Math.random() - 0.5) * 0.2,
            1.4 + Math.random() * 0.2,
            -1 + (Math.random() - 0.5) * 0.2
        );
        group.add(flower);
    }
}

function createConsultationCounter(group) {
    // Counter base
    const counterGeometry = new THREE.BoxGeometry(3, 1, 0.8);
    const counterMaterial = new THREE.MeshStandardMaterial({
        color: 0x8b6f47,
        roughness: 0.6
    });
    const counter = new THREE.Mesh(counterGeometry, counterMaterial);
    counter.position.set(-3, 0.5, -3.5);
    counter.castShadow = true;
    counter.receiveShadow = true;
    group.add(counter);

    // Counter top (polished wood)
    const topGeometry = new THREE.BoxGeometry(3.2, 0.1, 1);
    const topMaterial = new THREE.MeshStandardMaterial({
        color: 0xa0826d,
        roughness: 0.2,
        metalness: 0.3
    });
    const top = new THREE.Mesh(topGeometry, topMaterial);
    top.position.set(-3, 1.05, -3.5);
    group.add(top);

    // Register/payment area
    const registerGeometry = new THREE.BoxGeometry(0.3, 0.2, 0.4);
    const registerMaterial = new THREE.MeshStandardMaterial({
        color: 0x333333,
        roughness: 0.4,
        metalness: 0.6
    });
    const register = new THREE.Mesh(registerGeometry, registerMaterial);
    register.position.set(-3.8, 1.2, -3.5);
    group.add(register);

    // Decorative items on counter
    const decorItems = [
        { x: -2.5, z: -3.3, color: 0x90ee90, size: 0.1 }, // Small plant
        { x: -3.5, z: -3.2, color: 0xffd700, size: 0.08 }  // Candle
    ];

    decorItems.forEach(item => {
        const itemGeometry = new THREE.CylinderGeometry(item.size, item.size, item.size * 2, 8);
        const itemMaterial = new THREE.MeshStandardMaterial({
            color: item.color,
            emissive: item.color === 0xffd700 ? 0xffaa00 : 0x000000,
            emissiveIntensity: item.color === 0xffd700 ? 0.3 : 0
        });
        const decor = new THREE.Mesh(itemGeometry, itemMaterial);
        decor.position.set(item.x, 1.2, item.z);
        group.add(decor);
    });
}

function createSamplingNook(group) {
    // Small table
    const tableTopGeometry = new THREE.CylinderGeometry(0.6, 0.6, 0.05, 16);
    const tableMaterial = new THREE.MeshStandardMaterial({
        color: 0xa0826d,
        roughness: 0.3
    });
    const tableTop = new THREE.Mesh(tableTopGeometry, tableMaterial);
    tableTop.position.set(3.5, 0.8, 2.5);
    tableTop.castShadow = true;
    tableTop.receiveShadow = true;
    group.add(tableTop);

    // Table leg
    const legGeometry = new THREE.CylinderGeometry(0.05, 0.05, 0.8);
    const leg = new THREE.Mesh(legGeometry, tableMaterial);
    leg.position.set(3.5, 0.4, 2.5);
    leg.castShadow = true;
    group.add(leg);

    // Sampling bottles
    for (let i = 0; i < 5; i++) {
        const sampleGeometry = new THREE.CylinderGeometry(0.03, 0.04, 0.1, 6);
        const sampleMaterial = new THREE.MeshPhysicalMaterial({
            color: [0xff69b4, 0x9370db, 0xffd700, 0x00ced1, 0xff6347][i],
            transparent: true,
            opacity: 0.8,
            roughness: 0.2
        });
        const sample = new THREE.Mesh(sampleGeometry, sampleMaterial);
        const angle = (i / 5) * Math.PI * 2;
        sample.position.set(
            3.5 + Math.cos(angle) * 0.3,
            0.87,
            2.5 + Math.sin(angle) * 0.3
        );
        group.add(sample);
    }

    // Stool
    const stoolTopGeometry = new THREE.CylinderGeometry(0.25, 0.25, 0.05, 12);
    const stoolTop = new THREE.Mesh(stoolTopGeometry, tableMaterial);
    stoolTop.position.set(3.5, 0.5, 3.3);
    stoolTop.castShadow = true;
    group.add(stoolTop);

    const stoolLegGeometry = new THREE.CylinderGeometry(0.04, 0.04, 0.5);
    const stoolLeg = new THREE.Mesh(stoolLegGeometry, tableMaterial);
    stoolLeg.position.set(3.5, 0.25, 3.3);
    group.add(stoolLeg);
}

function createFurniture(group) {
    // Minimalist benches
    for (let i = 0; i < 2; i++) {
        const benchGeometry = new THREE.BoxGeometry(1.5, 0.1, 0.4);
        const benchMaterial = new THREE.MeshStandardMaterial({
            color: 0x8b6f47,
            roughness: 0.5
        });
        const bench = new THREE.Mesh(benchGeometry, benchMaterial);
        bench.position.set(i === 0 ? -4 : 4, 0.5, 1);
        bench.castShadow = true;
        group.add(bench);

        // Bench legs
        const legPositions = [
            [bench.position.x - 0.6, 0.25, bench.position.z],
            [bench.position.x + 0.6, 0.25, bench.position.z]
        ];
        legPositions.forEach(pos => {
            const legGeometry = new THREE.BoxGeometry(0.1, 0.5, 0.1);
            const leg = new THREE.Mesh(legGeometry, benchMaterial);
            leg.position.set(...pos);
            group.add(leg);
        });
    }
}

function createHerbDisplays(group) {
    // Wall-mounted herb shelves
    const shelfPositions = [
        [-4, 1.5, -3.8],
        [-4, 2.5, -3.8],
        [4, 1.5, -3.8]
    ];

    shelfPositions.forEach(pos => {
        // Shelf
        const shelfGeometry = new THREE.BoxGeometry(1.2, 0.05, 0.3);
        const shelfMaterial = new THREE.MeshStandardMaterial({
            color: 0xa0826d,
            roughness: 0.4
        });
        const shelf = new THREE.Mesh(shelfGeometry, shelfMaterial);
        shelf.position.set(...pos);
        shelf.castShadow = true;
        group.add(shelf);

        // Herb pots on shelf
        for (let i = 0; i < 3; i++) {
            const potGeometry = new THREE.CylinderGeometry(0.08, 0.06, 0.12, 8);
            const potMaterial = new THREE.MeshStandardMaterial({
                color: 0x8b7355,
                roughness: 0.6
            });
            const pot = new THREE.Mesh(potGeometry, potMaterial);
            pot.position.set(
                pos[0] - 0.4 + i * 0.4,
                pos[1] + 0.12,
                pos[2]
            );
            group.add(pot);

            // Herb leaves
            const herbGeometry = new THREE.SphereGeometry(0.06, 6, 6);
            const herbColors = [0x9370db, 0x90ee90, 0xf0e68c];
            const herbMaterial = new THREE.MeshStandardMaterial({
                color: herbColors[i],
                roughness: 0.8
            });
            const herb = new THREE.Mesh(herbGeometry, herbMaterial);
            herb.position.set(
                pos[0] - 0.4 + i * 0.4,
                pos[1] + 0.22,
                pos[2]
            );
            group.add(herb);
        }
    });
}

function createDecorativeElements(group) {
    // Woven basket with dried flowers
    const basketGeometry = new THREE.CylinderGeometry(0.3, 0.25, 0.35, 12);
    const basketMaterial = new THREE.MeshStandardMaterial({
        color: 0xd2b48c,
        roughness: 0.9
    });
    const basket = new THREE.Mesh(basketGeometry, basketMaterial);
    basket.position.set(2, 0.2, 3.5);
    group.add(basket);

    // Dried flowers in basket
    for (let i = 0; i < 8; i++) {
        const stemGeometry = new THREE.CylinderGeometry(0.01, 0.01, 0.4);
        const stemMaterial = new THREE.MeshStandardMaterial({ color: 0xd2691e });
        const stem = new THREE.Mesh(stemGeometry, stemMaterial);
        stem.position.set(
            2 + (Math.random() - 0.5) * 0.2,
            0.5,
            3.5 + (Math.random() - 0.5) * 0.2
        );
        group.add(stem);
    }

    // Natural fiber rug
    const rugGeometry = new THREE.PlaneGeometry(2.5, 2);
    const rugMaterial = new THREE.MeshStandardMaterial({
        color: 0xdeb887,
        roughness: 1
    });
    const rug = new THREE.Mesh(rugGeometry, rugMaterial);
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(0, 0.11, 1);
    rug.receiveShadow = true;
    group.add(rug);
}
