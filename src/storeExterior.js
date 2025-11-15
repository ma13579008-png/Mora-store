import * as THREE from 'three';

export function createStoreExterior(scene) {
    const exteriorGroup = new THREE.Group();

    // Main building structure - reclaimed wood and bamboo
    const buildingGeometry = new THREE.BoxGeometry(12, 6, 10);
    const woodTexture = createWoodTexture();
    const buildingMaterial = new THREE.MeshStandardMaterial({
        map: woodTexture,
        color: 0x8b6f47,
        roughness: 0.8,
        metalness: 0.1
    });
    const building = new THREE.Mesh(buildingGeometry, buildingMaterial);
    building.position.y = 3;
    building.castShadow = true;
    building.receiveShadow = true;
    exteriorGroup.add(building);

    // Thatched moss roof with wildflowers
    const roofGeometry = new THREE.ConeGeometry(9, 2.5, 4);
    const roofMaterial = new THREE.MeshStandardMaterial({
        color: 0x5a7a4a,
        roughness: 1,
        metalness: 0
    });
    const roof = new THREE.Mesh(roofGeometry, roofMaterial);
    roof.position.y = 7.5;
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    exteriorGroup.add(roof);

    // Moss detail on roof
    for (let i = 0; i < 30; i++) {
        const mossGeometry = new THREE.SphereGeometry(0.1 + Math.random() * 0.15, 4, 4);
        const mossMaterial = new THREE.MeshStandardMaterial({
            color: 0x3d5a2f,
            roughness: 1
        });
        const moss = new THREE.Mesh(mossGeometry, mossMaterial);
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 7;
        moss.position.set(
            Math.cos(angle) * radius,
            6.5 + Math.random() * 1.5,
            Math.sin(angle) * radius
        );
        exteriorGroup.add(moss);
    }

    // Wildflowers on roof
    for (let i = 0; i < 20; i++) {
        const flowerStem = new THREE.Mesh(
            new THREE.CylinderGeometry(0.02, 0.02, 0.4),
            new THREE.MeshStandardMaterial({ color: 0x4a7c2c })
        );
        const flowerHead = new THREE.Mesh(
            new THREE.SphereGeometry(0.08, 6, 6),
            new THREE.MeshStandardMaterial({
                color: [0xff69b4, 0xffd700, 0x9370db, 0xff6347][Math.floor(Math.random() * 4)],
                emissive: 0x222222
            })
        );

        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 6;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;

        flowerStem.position.set(x, 7.2, z);
        flowerHead.position.set(x, 7.5, z);

        exteriorGroup.add(flowerStem, flowerHead);
    }

    // Rustic wooden door with botanical carvings
    const doorGeometry = new THREE.BoxGeometry(2, 4, 0.2);
    const doorMaterial = new THREE.MeshStandardMaterial({
        color: 0x654321,
        roughness: 0.9,
        metalness: 0.1
    });
    const door = new THREE.Mesh(doorGeometry, doorMaterial);
    door.position.set(0, 2, 5.1);
    door.castShadow = true;
    exteriorGroup.add(door);

    // Door frame carved details
    const frameGeometry = new THREE.TorusGeometry(1.2, 0.1, 8, 24);
    const frameMaterial = new THREE.MeshStandardMaterial({
        color: 0x4a3520,
        roughness: 0.8
    });
    const doorFrame = new THREE.Mesh(frameGeometry, frameMaterial);
    doorFrame.position.set(0, 2, 5.15);
    exteriorGroup.add(doorFrame);

    // Door handle
    const handleGeometry = new THREE.TorusGeometry(0.15, 0.05, 8, 16);
    const handleMaterial = new THREE.MeshStandardMaterial({
        color: 0x8b7355,
        roughness: 0.4,
        metalness: 0.6
    });
    const handle = new THREE.Mesh(handleGeometry, handleMaterial);
    handle.position.set(0.7, 2, 5.25);
    handle.rotation.y = Math.PI / 2;
    exteriorGroup.add(handle);

    // Windows with vine frames
    createWindow(exteriorGroup, -4, 3, 5.1);
    createWindow(exteriorGroup, 4, 3, 5.1);
    createWindow(exteriorGroup, -6, 3, 2);
    createWindow(exteriorGroup, 6, 3, 2);

    // Potted trees flanking the door
    createPottedTree(exteriorGroup, -2.5, 0, 7);
    createPottedTree(exteriorGroup, 2.5, 0, 7);

    // Gravel path with solar lanterns
    createGravelPath(exteriorGroup);
    createSolarLanterns(exteriorGroup);

    // Wild garden surroundings
    createWildGarden(exteriorGroup);

    // Support posts/columns (bamboo)
    for (let i = 0; i < 4; i++) {
        const columnGeometry = new THREE.CylinderGeometry(0.15, 0.18, 6, 8);
        const columnMaterial = new THREE.MeshStandardMaterial({
            color: 0x9aad7c,
            roughness: 0.7
        });
        const column = new THREE.Mesh(columnGeometry, columnMaterial);
        const positions = [
            [-5.5, 3, 4.5],
            [5.5, 3, 4.5],
            [-5.5, 3, -4.5],
            [5.5, 3, -4.5]
        ];
        column.position.set(...positions[i]);
        column.castShadow = true;
        exteriorGroup.add(column);

        // Bamboo segments
        for (let j = 0; j < 3; j++) {
            const ring = new THREE.Mesh(
                new THREE.TorusGeometry(0.17, 0.02, 8, 16),
                columnMaterial
            );
            ring.position.set(positions[i][0], 1.5 + j * 2, positions[i][2]);
            ring.rotation.x = Math.PI / 2;
            exteriorGroup.add(ring);
        }
    }

    scene.add(exteriorGroup);
    return exteriorGroup;
}

function createWindow(group, x, y, z) {
    // Window frame
    const frameGeometry = new THREE.BoxGeometry(1.5, 2, 0.15);
    const frameMaterial = new THREE.MeshStandardMaterial({
        color: 0x654321,
        roughness: 0.8
    });
    const frame = new THREE.Mesh(frameGeometry, frameMaterial);
    frame.position.set(x, y, z);
    frame.castShadow = true;
    group.add(frame);

    // Glass (transparent)
    const glassGeometry = new THREE.PlaneGeometry(1.3, 1.8);
    const glassMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xaaddff,
        transparent: true,
        opacity: 0.3,
        roughness: 0.1,
        metalness: 0.1,
        transmission: 0.9,
        thickness: 0.5
    });
    const glass = new THREE.Mesh(glassGeometry, glassMaterial);
    glass.position.set(x, y, z + 0.05);
    group.add(glass);

    // Vines around window
    for (let i = 0; i < 8; i++) {
        const vineGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.5 + Math.random() * 0.5);
        const vineMaterial = new THREE.MeshStandardMaterial({ color: 0x3a5a2a });
        const vine = new THREE.Mesh(vineGeometry, vineMaterial);
        vine.position.set(
            x + (Math.random() - 0.5) * 2,
            y + (Math.random() - 0.5) * 2,
            z + 0.1
        );
        vine.rotation.z = (Math.random() - 0.5) * Math.PI / 4;
        group.add(vine);
    }
}

function createPottedTree(group, x, y, z) {
    // Ceramic planter
    const planterGeometry = new THREE.CylinderGeometry(0.4, 0.3, 0.6, 8);
    const planterMaterial = new THREE.MeshStandardMaterial({
        color: 0x8b7355,
        roughness: 0.6
    });
    const planter = new THREE.Mesh(planterGeometry, planterMaterial);
    planter.position.set(x, y + 0.3, z);
    planter.castShadow = true;
    group.add(planter);

    // Tree trunk (bonsai style)
    const trunkGeometry = new THREE.CylinderGeometry(0.08, 0.12, 1.5, 8);
    const trunkMaterial = new THREE.MeshStandardMaterial({
        color: 0x4a3520,
        roughness: 0.9
    });
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
    trunk.position.set(x, y + 1.35, z);
    trunk.castShadow = true;
    group.add(trunk);

    // Foliage
    const foliageGeometry = new THREE.SphereGeometry(0.6, 8, 8);
    const foliageMaterial = new THREE.MeshStandardMaterial({
        color: 0x4a7c2c,
        roughness: 0.9
    });
    const foliage = new THREE.Mesh(foliageGeometry, foliageMaterial);
    foliage.position.set(x, y + 2.3, z);
    foliage.castShadow = true;
    group.add(foliage);
}

function createGravelPath(group) {
    // Main path
    const pathGeometry = new THREE.PlaneGeometry(3, 12);
    const pathMaterial = new THREE.MeshStandardMaterial({
        color: 0x9c8970,
        roughness: 0.95
    });
    const path = new THREE.Mesh(pathGeometry, pathMaterial);
    path.rotation.x = -Math.PI / 2;
    path.position.set(0, 0.02, 10);
    path.receiveShadow = true;
    group.add(path);

    // Gravel details
    for (let i = 0; i < 100; i++) {
        const gravelGeometry = new THREE.SphereGeometry(0.05 + Math.random() * 0.05, 4, 4);
        const gravel = new THREE.Mesh(gravelGeometry, pathMaterial);
        gravel.position.set(
            (Math.random() - 0.5) * 3,
            0.05,
            4 + Math.random() * 12
        );
        group.add(gravel);
    }
}

function createSolarLanterns(group) {
    for (let i = 0; i < 6; i++) {
        const side = i % 2 === 0 ? -1.8 : 1.8;
        const z = 5 + i * 2;

        // Lantern post
        const postGeometry = new THREE.CylinderGeometry(0.05, 0.05, 1.2);
        const postMaterial = new THREE.MeshStandardMaterial({
            color: 0x2c3e1f,
            roughness: 0.7,
            metalness: 0.3
        });
        const post = new THREE.Mesh(postGeometry, postMaterial);
        post.position.set(side, 0.6, z);
        post.castShadow = true;
        group.add(post);

        // Lantern head
        const lanternGeometry = new THREE.SphereGeometry(0.15, 8, 8);
        const lanternMaterial = new THREE.MeshStandardMaterial({
            color: 0xffd700,
            emissive: 0xffaa00,
            emissiveIntensity: 0.5,
            transparent: true,
            opacity: 0.8
        });
        const lantern = new THREE.Mesh(lanternGeometry, lanternMaterial);
        lantern.position.set(side, 1.3, z);
        group.add(lantern);

        // Point light for glow
        const lanternLight = new THREE.PointLight(0xffd700, 0.3, 3);
        lanternLight.position.set(side, 1.3, z);
        group.add(lanternLight);
    }
}

function createWildGarden(group) {
    // Ferns
    for (let i = 0; i < 30; i++) {
        const fernGeometry = new THREE.ConeGeometry(0.3, 0.8, 6);
        const fernMaterial = new THREE.MeshStandardMaterial({
            color: 0x2d5016,
            roughness: 0.9
        });
        const fern = new THREE.Mesh(fernGeometry, fernMaterial);
        const angle = Math.random() * Math.PI * 2;
        const radius = 8 + Math.random() * 5;
        fern.position.set(
            Math.cos(angle) * radius,
            0.4,
            Math.sin(angle) * radius
        );
        fern.rotation.x = (Math.random() - 0.5) * 0.3;
        group.add(fern);
    }

    // Wildflowers
    for (let i = 0; i < 50; i++) {
        const stemGeometry = new THREE.CylinderGeometry(0.01, 0.01, 0.3 + Math.random() * 0.4);
        const stemMaterial = new THREE.MeshStandardMaterial({ color: 0x4a7c2c });
        const stem = new THREE.Mesh(stemGeometry, stemMaterial);

        const flowerGeometry = new THREE.SphereGeometry(0.05 + Math.random() * 0.05, 6, 6);
        const flowerColors = [0xff69b4, 0xffd700, 0x9370db, 0xff6347, 0x00ced1];
        const flowerMaterial = new THREE.MeshStandardMaterial({
            color: flowerColors[Math.floor(Math.random() * flowerColors.length)],
            emissive: 0x111111
        });
        const flower = new THREE.Mesh(flowerGeometry, flowerMaterial);

        const angle = Math.random() * Math.PI * 2;
        const radius = 7 + Math.random() * 6;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;

        stem.position.set(x, 0.2, z);
        flower.position.set(x, 0.4 + Math.random() * 0.3, z);

        group.add(stem, flower);
    }

    // Herbs (lavender, mint, jasmine)
    for (let i = 0; i < 20; i++) {
        const herbGeometry = new THREE.BoxGeometry(0.4, 0.6, 0.4);
        const herbMaterial = new THREE.MeshStandardMaterial({
            color: [0x9370db, 0x90ee90, 0xf0e68c][i % 3],
            roughness: 0.8
        });
        const herb = new THREE.Mesh(herbGeometry, herbMaterial);
        const angle = Math.random() * Math.PI * 2;
        const radius = 7 + Math.random() * 4;
        herb.position.set(
            Math.cos(angle) * radius,
            0.3,
            Math.sin(angle) * radius
        );
        group.add(herb);
    }
}

function createWoodTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    // Base wood color
    ctx.fillStyle = '#8b6f47';
    ctx.fillRect(0, 0, 256, 256);

    // Wood grain
    for (let i = 0; i < 20; i++) {
        ctx.strokeStyle = `rgba(70, 50, 30, ${0.1 + Math.random() * 0.2})`;
        ctx.lineWidth = 2 + Math.random() * 3;
        ctx.beginPath();
        ctx.moveTo(0, Math.random() * 256);
        ctx.bezierCurveTo(
            64, Math.random() * 256,
            192, Math.random() * 256,
            256, Math.random() * 256
        );
        ctx.stroke();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(2, 2);
    return texture;
}
