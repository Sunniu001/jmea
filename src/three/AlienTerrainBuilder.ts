import * as THREE from 'three';

/**
 * Sculpted volcanic/alien craggy plateau with vertex-colored
 * purple-charcoal stone and cyan rim-lit ridges.
 */
export class AlienTerrainBuilder {
  static build(rockMaterial: THREE.Material): THREE.Group {
    const terrainGroup = new THREE.Group();

    const width = 26;
    const depth = 16;
    const segX = 140;
    const segZ = 85;

    const geo = new THREE.PlaneGeometry(width, depth, segX, segZ);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);

    const colDeepPurple = new THREE.Color('#130c24');
    const colCharcoal = new THREE.Color('#1e1c2e');
    const colCyanRidge = new THREE.Color('#27547d');
    const colWarmBounce = new THREE.Color('#472826');
    const tempColor = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);

      // Plateau profile: elevated around center (-5 to +5), dropping off in foreground/background
      const plateauMask = Math.exp(-(x * x) / 38) * Math.exp(-(z * z) / 14);

      // Multi-octave pseudo-ridged rock noise
      const n1 = Math.sin(x * 0.75 + 0.4) * Math.cos(z * 0.85);
      const n2 = Math.abs(Math.sin(x * 1.9 - z * 1.4)) * 0.55;
      const n3 = Math.cos(x * 4.3 + z * 3.8) * 0.18;
      const n4 = Math.sin(x * 9.5 - z * 8.2) * 0.06;

      // Keep central standing plinth slightly flatter so hooves plant firmly
      const plinthFlatness = Math.exp(-((x * x) / 11 + (z * z) / 2.2));
      const cragAmplitude = THREE.MathUtils.lerp(1.15, 0.22, plinthFlatness);

      let y = -1.42 + plateauMask * 0.35 + (n1 * 0.45 + n2 + n3 + n4) * cragAmplitude;

      // Foreground boulder outcrop on the far left
      const leftBoulder = Math.exp(-((x + 4.8) ** 2) / 1.8 - ((z - 1.4) ** 2) / 1.4);
      y += leftBoulder * 1.15;

      // Right foreground rocky step
      const rightBoulder = Math.exp(-((x - 4.5) ** 2) / 2.4 - ((z - 1.2) ** 2) / 1.6);
      y += rightBoulder * 0.65;

      pos.setY(i, y);

      // Vertex color grading: deep purple crevices, charcoal midtones, cyan-lit upper ridges
      const ridgeFactor = THREE.MathUtils.clamp((y + 1.45) / 1.15, 0, 1);
      tempColor.copy(colDeepPurple).lerp(colCharcoal, ridgeFactor);

      if (x > 1.2) {
        tempColor.lerp(colCyanRidge, ridgeFactor * 0.55);
      } else if (Math.abs(x) < 2.8) {
        tempColor.lerp(colWarmBounce, ridgeFactor * 0.32);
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
      { x: -4.7, y: -0.95, z: 1.35, sx: 1.15, sy: 0.85, sz: 0.9, ry: 0.4 },
      { x: -3.9, y: -1.18, z: 1.65, sx: 0.75, sy: 0.55, sz: 0.7, ry: -0.6 },
      { x: 4.4, y: -1.08, z: 1.25, sx: 1.1, sy: 0.65, sz: 0.85, ry: 0.8 },
      { x: 5.3, y: -0.92, z: 0.65, sx: 1.3, sy: 0.95, sz: 1.0, ry: -0.3 },
    ];

    shardPositions.forEach((cfg) => {
      const shardGeo = new THREE.DodecahedronGeometry(0.65, 1);
      const sPos = shardGeo.attributes.position;
      const sCol = new Float32Array(sPos.count * 3);

      for (let i = 0; i < sPos.count; i++) {
        const vx = sPos.getX(i);
        const vy = sPos.getY(i);
        const vz = sPos.getZ(i);
        const jitter = 0.82 + 0.28 * Math.sin(vx * 5.0 + vy * 4.0) * Math.cos(vz * 5.0);
        sPos.setXYZ(i, vx * jitter, vy * jitter, vz * jitter);

        const c = colCharcoal.clone();
        if (vy > 0.1) c.lerp(cfg.x > 0 ? colCyanRidge : colWarmBounce, 0.45);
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
