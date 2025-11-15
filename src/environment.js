import * as THREE from 'three';

export function createEnvironment(scene) {
    const environmentGroup = new THREE.Group();

    // Dense forest background
    createForest(environmentGroup);

    // Fallen logs
    createFallenLogs(environmentGroup);

    // Distant waterfall
    createWaterfall(environmentGroup);

    // Stream
    createStream(environmentGroup);

    // Rocks and boulders
    createRocks(environmentGroup);

    // Mushrooms
    createMushrooms(environmentGroup);

    // Atmospheric fog layers
    createFogLayers(environmentGroup);

    scene.add(environmentGroup);
    return environmentGroup;
}

function createForest(group) {
    // Create multiple tree types at various distances
    const treeConfigs = [
        { count: 30, distance: 20, height: 12, radius: 0.4 },
        { count: 40, distance: 35, height: 15, radius: 0.5 },
        { count: 50, distance: 50, height: 18, radius: 0.6 }
    ];

    treeConfigs.forEach(config => {
        for (let i = 0; i < config.count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const distance = config.distance + Math.random() * 10;
            const x = Math.cos(angle) * distance;
            const z = Math.sin(angle) * distance;

            // Skip trees too close to the store
            if (Math.sqrt(x * x + z * z) < 15) continue;

            createTree(group, x, z, config.height, config.radius);
        }
    });

    // Add some closer, smaller trees for depth
    for (let i = 0; i < 20; i++) {
        const angle = Math.random() * Math.PI * 2;
        const distance = 12 + Math.random() * 5;
        const x = Math.cos(angle) * distance;
        const z = Math.sin(angle) * distance;

        createSmallTree(group, x, z);
    }
}

function createTree(group, x, z, height, radius) {
    // Trunk
    const trunkGeometry = new THREE.CylinderGeometry(radius, radius * 1.2, height, 8);
    const trunkMaterial = new THREE.MeshStandardMaterial({
        color: 0x4a3520,
        roughness: 0.95
    });
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
    trunk.position.set(x, height / 2, z);
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    group.add(trunk);

    // Bark texture variation
    for (let i = 0; i < 5; i++) {
        const barkGeometry = new THREE.BoxGeometry(radius * 0.2, height * 0.1, radius * 0.2);
        const bark = new THREE.Mesh(barkGeometry, trunkMaterial);
        bark.position.set(
            x + (Math.random() - 0.5) * radius,
            Math.random() * height,
            z + (Math.random() - 0.5) * radius
        );
        group.add(bark);
    }

    // Canopy (multiple layers for realistic look)
    const canopyLayers = 3;
    for (let layer = 0; layer < canopyLayers; layer++) {
        const canopyRadius = radius * 3 * (1 - layer * 0.15);
        const canopyGeometry = new THREE.SphereGeometry(canopyRadius, 8, 8);
        const canopyMaterial = new THREE.MeshStandardMaterial({
            color: layer === 0 ? 0x2d5016 : layer === 1 ? 0x3a6625 : 0x4a7c2c,
            roughness: 0.9
        });
        const canopy = new THREE.Mesh(canopyGeometry, canopyMaterial);
        canopy.position.set(
            x + (Math.random() - 0.5) * radius,
            height + layer * 1.5,
            z + (Math.random() - 0.5) * radius
        );
        canopy.castShadow = true;
        group.add(canopy);
    }

    // Branches
    for (let i = 0; i < 5; i++) {
        const branchLength = 2 + Math.random() * 2;
        const branchGeometry = new THREE.CylinderGeometry(0.05, 0.1, branchLength, 6);
        const branch = new THREE.Mesh(branchGeometry, trunkMaterial);
        const branchHeight = height * 0.6 + Math.random() * height * 0.3;
        const branchAngle = Math.random() * Math.PI * 2;

        branch.position.set(
            x + Math.cos(branchAngle) * (branchLength / 2),
            branchHeight,
            z + Math.sin(branchAngle) * (branchLength / 2)
        );
        branch.rotation.z = Math.PI / 3 + (Math.random() - 0.5) * 0.5;
        branch.rotation.y = branchAngle;
        group.add(branch);
    }
}

function createSmallTree(group, x, z) {
    const height = 3 + Math.random() * 3;
    const radius = 0.15 + Math.random() * 0.15;

    const trunkGeometry = new THREE.CylinderGeometry(radius, radius * 1.3, height, 6);
    const trunkMaterial = new THREE.MeshStandardMaterial({
        color: 0x4a3520,
        roughness: 0.9
    });
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
    trunk.position.set(x, height / 2, z);
    trunk.castShadow = true;
    group.add(trunk);

    const foliageGeometry = new THREE.ConeGeometry(radius * 3, height * 0.6, 8);
    const foliageMaterial = new THREE.MeshStandardMaterial({
        color: 0x3a6625,
        roughness: 0.9
    });
    const foliage = new THREE.Mesh(foliageGeometry, foliageMaterial);
    foliage.position.set(x, height + 1, z);
    foliage.castShadow = true;
    group.add(foliage);
}

function createFallenLogs(group) {
    for (let i = 0; i < 8; i++) {
        const logLength = 3 + Math.random() * 4;
        const logRadius = 0.3 + Math.random() * 0.3;
        const logGeometry = new THREE.CylinderGeometry(logRadius, logRadius, logLength, 8);
        const logMaterial = new THREE.MeshStandardMaterial({
            color: 0x5c4033,
            roughness: 0.95
        });
        const log = new THREE.Mesh(logGeometry, logMaterial);

        const angle = Math.random() * Math.PI * 2;
        const distance = 10 + Math.random() * 15;

        log.position.set(
            Math.cos(angle) * distance,
            logRadius / 2,
            Math.sin(angle) * distance
        );
        log.rotation.z = Math.PI / 2;
        log.rotation.y = Math.random() * Math.PI * 2;
        log.castShadow = true;
        log.receiveShadow = true;
        group.add(log);

        // Moss on logs
        for (let j = 0; j < 10; j++) {
            const mossGeometry = new THREE.SphereGeometry(0.08, 4, 4);
            const mossMaterial = new THREE.MeshStandardMaterial({ color: 0x3d5a2f });
            const moss = new THREE.Mesh(mossGeometry, mossMaterial);
            moss.position.set(
                log.position.x + (Math.random() - 0.5) * logLength,
                log.position.y + logRadius / 2,
                log.position.z + (Math.random() - 0.5) * logLength
            );
            group.add(moss);
        }
    }
}

function createWaterfall(group) {
    // Distant waterfall backdrop
    const waterfallGeometry = new THREE.PlaneGeometry(3, 8);
    const waterfallMaterial = new THREE.MeshStandardMaterial({
        color: 0xadd8e6,
        transparent: true,
        opacity: 0.6,
        emissive: 0x4682b4,
        emissiveIntensity: 0.2,
        side: THREE.DoubleSide
    });
    const waterfall = new THREE.Mesh(waterfallGeometry, waterfallMaterial);
    waterfall.position.set(-40, 4, -50);
    waterfall.rotation.y = Math.PI / 6;
    group.add(waterfall);

    // Waterfall mist
    const mistGeometry = new THREE.SphereGeometry(2, 8, 8);
    const mistMaterial = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.15,
        depthWrite: false
    });
    const mist = new THREE.Mesh(mistGeometry, mistMaterial);
    mist.position.set(-40, 1, -50);
    group.add(mist);

    // Rocks around waterfall base
    for (let i = 0; i < 10; i++) {
        const rockGeometry = new THREE.DodecahedronGeometry(0.5 + Math.random() * 0.8);
        const rockMaterial = new THREE.MeshStandardMaterial({
            color: 0x696969,
            roughness: 0.95
        });
        const rock = new THREE.Mesh(rockGeometry, rockMaterial);
        rock.position.set(
            -40 + (Math.random() - 0.5) * 5,
            0.3,
            -50 + (Math.random() - 0.5) * 3
        );
        group.add(rock);
    }
}

function createStream(group) {
    // Meandering stream from waterfall
    const streamPoints = [];
    let x = -35;
    let z = -48;

    for (let i = 0; i < 30; i++) {
        streamPoints.push(new THREE.Vector3(x, 0.05, z));
        x += 1.5 + Math.random();
        z += 1 + (Math.random() - 0.5) * 2;
    }

    const streamCurve = new THREE.CatmullRomCurve3(streamPoints);
    const streamGeometry = new THREE.TubeGeometry(streamCurve, 50, 0.6, 8, false);
    const streamMaterial = new THREE.MeshStandardMaterial({
        color: 0x4682b4,
        transparent: true,
        opacity: 0.7,
        roughness: 0.1,
        metalness: 0.3,
        emissive: 0x87ceeb,
        emissiveIntensity: 0.1
    });
    const stream = new THREE.Mesh(streamGeometry, streamMaterial);
    stream.receiveShadow = true;
    group.add(stream);

    // Pebbles along stream
    for (let i = 0; i < 50; i++) {
        const point = streamCurve.getPoint(Math.random());
        const pebbleGeometry = new THREE.SphereGeometry(0.1 + Math.random() * 0.15, 6, 6);
        const pebbleMaterial = new THREE.MeshStandardMaterial({
            color: [0x808080, 0xa9a9a9, 0x696969][Math.floor(Math.random() * 3)],
            roughness: 0.8
        });
        const pebble = new THREE.Mesh(pebbleGeometry, pebbleMaterial);
        pebble.position.set(
            point.x + (Math.random() - 0.5) * 2,
            0.05,
            point.z + (Math.random() - 0.5) * 2
        );
        pebble.receiveShadow = true;
        group.add(pebble);
    }
}

function createRocks(group) {
    for (let i = 0; i < 25; i++) {
        const rockSize = 0.5 + Math.random() * 1.5;
        const rockGeometry = new THREE.DodecahedronGeometry(rockSize);
        const rockMaterial = new THREE.MeshStandardMaterial({
            color: [0x696969, 0x808080, 0x5c5c5c][Math.floor(Math.random() * 3)],
            roughness: 0.9,
            metalness: 0.1
        });
        const rock = new THREE.Mesh(rockGeometry, rockMaterial);

        const angle = Math.random() * Math.PI * 2;
        const distance = 8 + Math.random() * 20;

        rock.position.set(
            Math.cos(angle) * distance,
            rockSize / 2,
            Math.sin(angle) * distance
        );
        rock.rotation.set(
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI
        );
        rock.castShadow = true;
        rock.receiveShadow = true;
        group.add(rock);
    }
}

function createMushrooms(group) {
    for (let i = 0; i < 30; i++) {
        const stemHeight = 0.2 + Math.random() * 0.3;
        const capRadius = 0.1 + Math.random() * 0.15;

        // Stem
        const stemGeometry = new THREE.CylinderGeometry(0.02, 0.03, stemHeight, 8);
        const stemMaterial = new THREE.MeshStandardMaterial({
            color: 0xf5f5dc,
            roughness: 0.8
        });
        const stem = new THREE.Mesh(stemGeometry, stemMaterial);

        const angle = Math.random() * Math.PI * 2;
        const distance = 8 + Math.random() * 15;
        const x = Math.cos(angle) * distance;
        const z = Math.sin(angle) * distance;

        stem.position.set(x, stemHeight / 2, z);
        group.add(stem);

        // Cap
        const capGeometry = new THREE.SphereGeometry(capRadius, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2);
        const capMaterial = new THREE.MeshStandardMaterial({
            color: [0xff6347, 0xff8c00, 0xdaa520][Math.floor(Math.random() * 3)],
            roughness: 0.7
        });
        const cap = new THREE.Mesh(capGeometry, capMaterial);
        cap.position.set(x, stemHeight + 0.05, z);
        group.add(cap);

        // White spots on some mushrooms
        if (Math.random() > 0.5) {
            for (let j = 0; j < 5; j++) {
                const spotGeometry = new THREE.SphereGeometry(0.02, 4, 4);
                const spotMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });
                const spot = new THREE.Mesh(spotGeometry, spotMaterial);
                spot.position.set(
                    x + (Math.random() - 0.5) * capRadius,
                    stemHeight + 0.08,
                    z + (Math.random() - 0.5) * capRadius
                );
                group.add(spot);
            }
        }
    }
}

function createFogLayers(group) {
    // Create layered fog planes for depth
    for (let i = 0; i < 5; i++) {
        const fogGeometry = new THREE.PlaneGeometry(150, 30);
        const fogMaterial = new THREE.MeshBasicMaterial({
            color: 0xc8d8e4,
            transparent: true,
            opacity: 0.05 + i * 0.02,
            side: THREE.DoubleSide,
            depthWrite: false,
            blending: THREE.AdditiveBlending
        });
        const fogLayer = new THREE.Mesh(fogGeometry, fogMaterial);
        fogLayer.position.set(0, 2 + i * 1.5, -40 - i * 10);
        fogLayer.rotation.x = -Math.PI / 12;
        group.add(fogLayer);
    }
}
