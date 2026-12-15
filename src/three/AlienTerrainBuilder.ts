import * as THREE from 'three';

/**
 * Sculpted volcanic/basalt craggy plateau with obsidian crevices,
 * warm amber left-center ridges, and electric-blue right-side ridges.
 */
export class AlienTerrainBuilder {
  static build(rockMaterial: THREE.Material): THREE.Group {
    const terrainGroup = new THREE.Group();

    const width = 26;
    const depth = 16;
    const segX = 200;
    const segZ = 110;

    const geo = new THREE.PlaneGeometry(width, depth, segX, segZ);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);

    const colObsidian = new THREE.Color('#040208');
    const colBasalt = new THREE.Color('#1d172a');
    const colWarmRidge = new THREE.Color('#6a2408');
    const colBlueRidge = new THREE.Color('#0f3c7a');
    const tempColor = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);

      // Plateau profile: elevated around center (-5 to +5), dropping off in foreground/background
      const plateauMask = Math.exp(-(x * x) / 38) * Math.exp(-(z * z) / 14);

      // Sharp ridged rock shelves + strata
      const shelf1 = Math.sin(x * 0.7 + z * 0.5) * 0.28;
      const shelf2 = (1.0 - Math.abs(Math.sin(x * 1.55 - z * 1.05))) * 0.28;
      const shelf3 = (1.0 - Math.abs(Math.cos(x * 3.4 + z * 2.9))) * 0.1;

      // Keep central standing plinth flatter so hooves plant firmly at y = -1.35
      const plinthFlatness = Math.exp(-((x - 0.5) ** 2) / 11 - (z * z) / 2.0);
      const cragAmplitude = THREE.MathUtils.lerp(1.0, 0.2, plinthFlatness);

      let y = -1.44 + plateauMask * 0.24 + (shelf1 + shelf2 + shelf3) * cragAmplitude;

      // Foreground boulder outcrop on the far left
      const leftBoulder = Math.exp(-((x + 4.8) ** 2) / 1.8 - ((z - 1.4) ** 2) / 1.4);
      y += leftBoulder * 0.95;

      // Right foreground rocky step
      const rightBoulder = Math.exp(-((x - 4.5) ** 2) / 2.4 - ((z - 1.2) ** 2) / 1.6);
      y += rightBoulder * 0.58;

      pos.setY(i, y);

      const hNorm = THREE.MathUtils.clamp((y + 1.55) / 0.85, 0, 1);
      tempColor.copy(colObsidian).lerp(colBasalt, hNorm * 0.85);

      if (x < 1.0) {
        tempColor.lerp(colWarmRidge, Math.pow(hNorm, 1.3) * 0.72);
      } else {
        tempColor.lerp(colBlueRidge, Math.pow(hNorm, 1.3) * 0.78);
      }

      colors[i * 3] = tempColor.r;
      colors[i * 3 + 1] = tempColor.g;
      colors[i * 3 + 2] = tempColor.b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const groundMesh = new THREE.Mesh(geo, rockMaterial);
    terrainGroup.add(groundMesh);

    // Sculptural angular rock monolith shards flanking the hero pedestal
    const shardPositions = [
      { x: -4.7, y: -1.0, z: 1.35, sx: 1.2, sy: 0.75, sz: 0.9, ry: 0.4 },
      { x: -3.9, y: -1.2, z: 1.65, sx: 0.8, sy: 0.52, sz: 0.7, ry: -0.6 },
      { x: 4.4, y: -1.1, z: 1.25, sx: 1.15, sy: 0.62, sz: 0.85, ry: 0.8 },
      { x: 5.3, y: -0.95, z: 0.65, sx: 1.35, sy: 0.88, sz: 1.0, ry: -0.3 },
    ];

    shardPositions.forEach((cfg) => {
      const shardGeo = new THREE.DodecahedronGeometry(0.65, 1);
      const sPos = shardGeo.attributes.position;
      const sCol = new Float32Array(sPos.count * 3);

      for (let i = 0; i < sPos.count; i++) {
        const vx = sPos.getX(i);
        const vy = sPos.getY(i);
        const vz = sPos.getZ(i);
        const jitter = 0.8 + 0.32 * Math.sin(vx * 5.0 + vy * 4.0) * Math.cos(vz * 5.0);
        sPos.setXYZ(i, vx * jitter, vy * jitter, vz * jitter);

        const c = colBasalt.clone();
        if (vy > 0.05) c.lerp(cfg.x > 0 ? colBlueRidge : colWarmRidge, 0.6);
        else c.lerp(colObsidian, 0.55);
        sCol[i * 3] = c.r;
        sCol[i * 3 + 1] = c.g;
        sCol[i * 3 + 2] = c.b;
      }
      shardGeo.setAttribute('color', new THREE.BufferAttribute(sCol, 3));
      shardGeo.computeVertexNormals();

      const shard = new THREE.Mesh(shardGeo, rockMaterial);
      shard.position.set(cfg.x, cfg.y, cfg.z);
      shard.scale.set(cfg.sx, cfg.sy, cfg.sz);
      shard.rotation.set(0.15, cfg.ry, -0.1);
      terrainGroup.add(shard);
    });

    return terrainGroup;
  }
}
