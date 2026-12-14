import * as THREE from 'three';
import { MaterialLibrary } from './MaterialLibrary';

export interface SohraiDeerOptions {
  scale?: number;
  mirror?: boolean;
  invertPanelColors?: boolean;
}

export interface SohraiDeerRig {
  root: THREE.Group;
  body: THREE.Group;
  head: THREE.Group;
  baseY: number;
}

/**
 * Reconstructs the two iconic facing Sohrai deer and botanical leaf clusters
 * using custom extruded Bezier silhouettes, raised 3D segmented armor panels,
 * beveled structural dark outlines, sculpted legs, stylized heads/eyes, and
 * sweeping antler-foliage curves.
 */
export class SohraiSculptureBuilder {
  private readonly mat: MaterialLibrary;

  constructor(materials: MaterialLibrary) {
    this.mat = materials;
  }

  /**
   * Creates a sleek, organic 3D tube along a CatmullRomCurve3
   * with variable radius tapering at the ends for handcrafted metalwork.
   */
  createTaperedTube(
    points: [number, number, number][],
    radiusStart: number,
    radiusMid: number,
    radiusEnd: number,
    tubularSegments = 48,
    radialSegments = 12
  ): THREE.TubeGeometry {
    const curve = new THREE.CatmullRomCurve3(
      points.map((p) => new THREE.Vector3(p[0], p[1], p[2]))
    );
    const geo = new THREE.TubeGeometry(curve, tubularSegments, 1, radialSegments, false);
    const pos = geo.attributes.position;
    const ringCount = tubularSegments + 1;
    const vertsPerRing = radialSegments + 1;

    const center = new THREE.Vector3();
    const v = new THREE.Vector3();

    for (let i = 0; i < ringCount; i++) {
      const t = i / tubularSegments;
      curve.getPointAt(t, center);

      // Smooth quadratic interpolation between start, mid, and end radii
      const r =
        (1 - t) * (1 - t) * radiusStart +
        2 * (1 - t) * t * radiusMid +
        t * t * radiusEnd;

      for (let j = 0; j < vertsPerRing; j++) {
        const idx = i * vertsPerRing + j;
        v.fromBufferAttribute(pos, idx);
        v.sub(center).multiplyScalar(r).add(center);
        pos.setXYZ(idx, v.x, v.y, v.z);
      }
    }
    geo.computeVertexNormals();
    return geo;
  }

  /**
   * Creates a sculpted 3D Sohrai Leaf Blade with a raised metallic
   * ochre/copper core and a dark gunmetal beveled outer rim.
   */
  createSohraiLeaf(
    length = 0.85,
    width = 0.24,
    curveBend = 0.12,
    fillMat: THREE.Material = this.mat.ochreGold
  ): THREE.Group {
    const leafGroup = new THREE.Group();

    // Leaf silhouette in 2D
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(width * 0.85, length * 0.28, width * 0.9, length * 0.72, 0, length);
    shape.bezierCurveTo(-width * 0.9, length * 0.72, -width * 0.85, length * 0.28, 0, 0);

    // Outer Dark Gunmetal Frame
    const frameGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.022,
      bevelThickness: 0.022,
    });
    frameGeo.center();

    // Inner Raised Ochre/Copper Plate
    const innerShape = new THREE.Shape();
    const s = 0.84;
    innerShape.moveTo(0, length * 0.05);
    innerShape.bezierCurveTo(
      width * 0.85 * s,
      length * 0.28,
      width * 0.9 * s,
      length * 0.72,
      0,
      length * 0.95
    );
    innerShape.bezierCurveTo(
      -width * 0.9 * s,
      length * 0.72,
      -width * 0.85 * s,
      length * 0.28,
      0,
      length * 0.05
    );

    const plateGeo = new THREE.ExtrudeGeometry(innerShape, {
      depth: 0.072,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.012,
      bevelThickness: 0.015,
    });
    plateGeo.center();

    // Apply subtle organic longitudinal arch to both geometries
    [frameGeo, plateGeo].forEach((geo) => {
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        const normY = (y + length * 0.5) / length;
        const zOffset = Math.sin(normY * Math.PI) * curveBend;
        pos.setZ(i, pos.getZ(i) + zOffset);
      }
      geo.computeVertexNormals();
    });

    const frameMesh = new THREE.Mesh(frameGeo, this.mat.gunmetal);
    const plateMesh = new THREE.Mesh(plateGeo, fillMat);

    // Central spine rib in gunmetal
    const spineGeo = this.createTaperedTube(
      [
        [0, -length * 0.46, 0.032],
        [0, 0, 0.042 + curveBend],
        [0, length * 0.46, 0.032],
      ],
      0.015,
      0.011,
      0.004,
      20,
      8
    );
    const spineMesh = new THREE.Mesh(spineGeo, this.mat.gunmetal);

    leafGroup.add(frameMesh, plateMesh, spineMesh);
    // Shift pivot to base of leaf
    leafGroup.children.forEach((c) => {
      c.position.y += length * 0.5;
    });
    return leafGroup;
  }

  /**
   * Builds a sculpted slender Sohrai leg with joint articulation and hoof.
   */
  createSculptedLeg(
    hipPos: [number, number],
    kneePos: [number, number],
    anklePos: [number, number],
    hoofPos: [number, number],
    isBackLayer = false
  ): THREE.Group {
    const legGroup = new THREE.Group();
    const zDepth = isBackLayer ? -0.14 : 0.14;

    const pts: [number, number, number][] = [
      [hipPos[0], hipPos[1], zDepth * 0.85],
      [kneePos[0], kneePos[1], zDepth],
      [anklePos[0], anklePos[1], zDepth * 0.95],
      [hoofPos[0], hoofPos[1], zDepth * 0.95],
    ];

    // Primary gunmetal leg shaft
    const shaftGeo = this.createTaperedTube(pts, 0.075, 0.036, 0.022, 36, 12);
    const shaftMesh = new THREE.Mesh(shaftGeo, this.mat.gunmetal);
    legGroup.add(shaftMesh);

    // Subtle warm bronze inlay strip along the upper-mid leg (signature Sohrai detail)
    const inlayPts: [number, number, number][] = [
      [hipPos[0] * 0.98 + kneePos[0] * 0.02, hipPos[1] - 0.08, zDepth * 0.92],
      [kneePos[0], kneePos[1], zDepth * 1.04],
      [anklePos[0], anklePos[1] + 0.12, zDepth * 0.98],
    ];
    const inlayGeo = this.createTaperedTube(inlayPts, 0.032, 0.018, 0.012, 24, 8);
    const inlayMesh = new THREE.Mesh(inlayGeo, this.mat.ochreGold);
    legGroup.add(inlayMesh);

    // Sculpted flared hoof base
    const hoofGeo = new THREE.CylinderGeometry(0.022, 0.044, 0.07, 12);
    const hoofMesh = new THREE.Mesh(hoofGeo, this.mat.gunmetal);
    hoofMesh.position.set(hoofPos[0], hoofPos[1] + 0.03, zDepth * 0.95);
    legGroup.add(hoofMesh);

    return legGroup;
  }

  /**
   * Builds a complete Monumental Sohrai Deer Sculpture.
   * Constructed facing RIGHT (+X) in local coordinates; can be mirrored cleanly.
   */
  buildSohraiDeer(options: SohraiDeerOptions = {}): SohraiDeerRig {
    const { scale = 1.0, mirror = false, invertPanelColors = false } = options;

    const deerRoot = new THREE.Group();
    const bodyGroup = new THREE.Group();
    const headGroup = new THREE.Group(); // Separate pivot for subtle independent head motion

    // 1. CONTINUOUS SCULPTED BODY CHASSIS (Extruded Beveled Silhouette)
    const torsoShape = new THREE.Shape();
    torsoShape.moveTo(0.62, 0.22);
    torsoShape.bezierCurveTo(0.55, -0.22, 0.15, -0.32, -0.45, -0.24);
    torsoShape.bezierCurveTo(-0.82, -0.18, -0.95, 0.18, -0.76, 0.44);
    torsoShape.bezierCurveTo(-0.52, 0.64, -0.05, 0.34, 0.36, 0.42);
    torsoShape.bezierCurveTo(0.54, 0.46, 0.62, 0.85, 0.64, 1.32);
    torsoShape.lineTo(0.84, 1.3);
    torsoShape.bezierCurveTo(0.82, 0.78, 0.8, 0.42, 0.62, 0.22);

    const chassisGeo = new THREE.ExtrudeGeometry(torsoShape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 2,
      bevelSize: 0.055,
      bevelThickness: 0.065,
    });
    chassisGeo.center();
    chassisGeo.translate(-0.05, 0.5, 0);

    const chassisMesh = new THREE.Mesh(chassisGeo, this.mat.gunmetal);
    bodyGroup.add(chassisMesh);

    // 2. RAISED GUNMETAL STRUCTURAL CONTOUR TUBES (Highlighting the silhouette rim)
    const topContour = this.createTaperedTube(
      [
        [-0.86, 0.26, 0.14],
        [-0.72, 0.48, 0.15],
        [-0.25, 0.46, 0.15],
        [0.35, 0.42, 0.15],
        [0.6, 0.85, 0.12],
        [0.64, 1.32, 0.09],
      ],
      0.036,
      0.044,
      0.032,
      44,
      10
    );
    const topContourBack = topContour.clone();
    topContourBack.translate(0, 0, -0.28);

    const bellyContour = this.createTaperedTube(
      [
        [-0.84, 0.05, 0.14],
        [-0.5, -0.24, 0.15],
        [0.1, -0.28, 0.15],
        [0.58, -0.14, 0.15],
        [0.78, 0.45, 0.13],
        [0.83, 1.28, 0.09],
      ],
      0.034,
      0.042,
      0.03,
      44,
      10
    );
    const bellyContourBack = bellyContour.clone();
    bellyContourBack.translate(0, 0, -0.28);

    bodyGroup.add(
      new THREE.Mesh(topContour, this.mat.gunmetal),
      new THREE.Mesh(topContourBack, this.mat.gunmetal),
      new THREE.Mesh(bellyContour, this.mat.gunmetal),
      new THREE.Mesh(bellyContourBack, this.mat.gunmetal)
    );

    // 3. SEGMENTED METALLIC TORSO PANELS (Raised Ochre Gold & Terracotta Copper)
    type SegmentDef = [
      number,
      number,
      number,
      number,
      number,
      number,
      number,
      number,
      THREE.Material
    ];

    const segmentDefs: SegmentDef[] = [
      [
        -0.78,
        -0.75,
        -0.49,
        -0.45,
        0.34,
        -0.06,
        0.45,
        -0.19,
        invertPanelColors ? this.mat.terracottaCopper : this.mat.ochreGold,
      ],
      [
        -0.45,
        -0.41,
        -0.16,
        -0.13,
        0.45,
        -0.2,
        0.4,
        -0.23,
        invertPanelColors ? this.mat.ochreGold : this.mat.terracottaCopper,
      ],
      [
        -0.12,
        -0.09,
        0.17,
        0.19,
        0.39,
        -0.23,
        0.38,
        -0.2,
        invertPanelColors ? this.mat.terracottaCopper : this.mat.ochreGold,
      ],
      [
        0.21,
        0.23,
        0.48,
        0.5,
        0.38,
        -0.19,
        0.42,
        -0.1,
        invertPanelColors ? this.mat.ochreGold : this.mat.terracottaCopper,
      ],
      [0.52, 0.54, 0.71, 0.72, 0.44, -0.08, 0.68, 0.15, this.mat.deepBronze],
    ];

    segmentDefs.forEach(([xLT, xLB, xRT, xRB, yTL, yBL, yTR, yBR, panelMat], idx) => {
      const segShape = new THREE.Shape();
      segShape.moveTo(xLB, yBL);
      segShape.quadraticCurveTo((xLT + xLB) * 0.5 - 0.04, (yTL + yBL) * 0.5, xLT, yTL);
      segShape.quadraticCurveTo((xLT + xRT) * 0.5, (yTL + yTR) * 0.5 + 0.03, xRT, yTR);
      segShape.quadraticCurveTo((xRT + xRB) * 0.5 - 0.04, (yTR + yBR) * 0.5, xRB, yBR);
      segShape.quadraticCurveTo((xLB + xRB) * 0.5, (yBL + yBR) * 0.5 - 0.03, xLB, yBL);

      const panelGeo = new THREE.ExtrudeGeometry(segShape, {
        depth: 0.32,
        bevelEnabled: true,
        bevelSegments: 3,
        steps: 1,
        bevelSize: 0.016,
        bevelThickness: 0.022,
      });
      panelGeo.translate(0, 0, -0.16);

      const panelMesh = new THREE.Mesh(panelGeo, panelMat);
      bodyGroup.add(panelMesh);

      // Raised Gunmetal Divider Rib between segments
      if (idx < segmentDefs.length - 1) {
        const ribXTop = xRT + 0.02;
        const ribXBot = xRB + 0.02;
        const ribMidX = (ribXTop + ribXBot) * 0.5 - 0.035;
        const ribMidY = (yTR + yBR) * 0.5;

        const frontRib = this.createTaperedTube(
          [
            [ribXBot, yBR - 0.01, 0.175],
            [ribMidX, ribMidY, 0.195],
            [ribXTop, yTR + 0.01, 0.175],
          ],
          0.022,
          0.026,
          0.022,
          18,
          8
        );
        const backRib = frontRib.clone();
        backRib.translate(0, 0, -0.36);

        bodyGroup.add(
          new THREE.Mesh(frontRib, this.mat.gunmetal),
          new THREE.Mesh(backRib, this.mat.gunmetal)
        );
      }
    });

    // 4. FOUR SLENDER SCULPTED LEGS (Grounded at y = -1.35)
    const groundY = -1.35;
    bodyGroup.add(
      this.createSculptedLeg([-0.74, 0.05], [-0.82, -0.58], [-0.79, -1.02], [-0.79, groundY], true)
    );
    bodyGroup.add(
      this.createSculptedLeg([-0.64, 0.02], [-0.69, -0.6], [-0.66, -1.04], [-0.66, groundY], false)
    );
    bodyGroup.add(
      this.createSculptedLeg([0.46, -0.05], [0.47, -0.65], [0.47, -1.05], [0.47, groundY], true)
    );
    bodyGroup.add(
      this.createSculptedLeg([0.6, -0.02], [0.62, -0.65], [0.62, -1.05], [0.62, groundY], false)
    );

    // 5. SWEEPING S-CURVED SOHRAI TAIL WITH METALLIC LEAF FINIAL
    const tailTube = this.createTaperedTube(
      [
        [-0.84, 0.3, 0],
        [-1.12, 0.42, 0.02],
        [-1.18, 0.72, 0.03],
        [-0.95, 1.02, 0.01],
        [-0.92, 1.32, 0],
      ],
      0.044,
      0.026,
      0.014,
      36,
      10
    );
    bodyGroup.add(new THREE.Mesh(tailTube, this.mat.gunmetal));

    const tailLeaf = this.createSohraiLeaf(0.46, 0.14, 0.07, this.mat.ochreGold);
    tailLeaf.position.set(-0.92, 1.3, 0);
    tailLeaf.rotation.z = 0.58;
    bodyGroup.add(tailLeaf);

    // 6. STYLIZED HEAD, MUZZLE, EYE & FLOWING BOTANICAL ANTLERS
    headGroup.position.set(0.74, 1.28, 0);

    const headShape = new THREE.Shape();
    headShape.moveTo(-0.14, -0.04);
    headShape.bezierCurveTo(-0.12, 0.14, 0.05, 0.22, 0.22, 0.18);
    headShape.lineTo(0.56, 0.11);
    headShape.bezierCurveTo(0.6, 0.08, 0.58, 0.02, 0.5, 0.0);
    headShape.lineTo(0.16, -0.08);
    headShape.bezierCurveTo(0.02, -0.12, -0.1, -0.1, -0.14, -0.04);

    const headGeo = new THREE.ExtrudeGeometry(headShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.035,
      bevelThickness: 0.04,
    });
    headGeo.translate(0, 0, -0.08);
    headGroup.add(new THREE.Mesh(headGeo, this.mat.gunmetal));

    // Raised Ochre/Pale-Gold Cheek & Snout Plates (both sides)
    const cheekShape = new THREE.Shape();
    cheekShape.moveTo(-0.06, -0.02);
    cheekShape.quadraticCurveTo(0.06, 0.12, 0.2, 0.11);
    cheekShape.lineTo(0.44, 0.06);
    cheekShape.lineTo(0.14, -0.03);
    cheekShape.closePath();

    const cheekGeo = new THREE.ExtrudeGeometry(cheekShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.01,
      bevelThickness: 0.015,
    });
    cheekGeo.translate(0, 0, -0.11);
    headGroup.add(new THREE.Mesh(cheekGeo, this.mat.paleGold));

    // Almond-shaped Sohrai Eye (Pale gold sclera + Gunmetal iris)
    const eyeOuterGeo = new THREE.SphereGeometry(0.055, 16, 12);
    eyeOuterGeo.scale(1.45, 0.78, 2.3);
    const eyeOuter = new THREE.Mesh(eyeOuterGeo, this.mat.paleGold);
    eyeOuter.position.set(0.11, 0.075, 0);
    eyeOuter.rotation.z = -0.18;

    const eyePupilGeo = new THREE.SphereGeometry(0.03, 12, 10);
    eyePupilGeo.scale(1.3, 0.75, 4.4);
    const eyePupil = new THREE.Mesh(eyePupilGeo, this.mat.gunmetal);
    eyePupil.position.set(0.12, 0.075, 0);
    eyePupil.rotation.z = -0.18;

    headGroup.add(eyeOuter, eyePupil);

    // Two Stylized Leaf-Shaped Ears Sweeping Backward
    const earBack = this.createSohraiLeaf(0.44, 0.13, 0.06, this.mat.terracottaCopper);
    earBack.position.set(-0.06, 0.12, -0.06);
    earBack.rotation.z = 1.02;
    earBack.rotation.x = -0.18;

    const earFront = this.createSohraiLeaf(0.48, 0.14, 0.07, this.mat.ochreGold);
    earFront.position.set(-0.04, 0.14, 0.06);
    earFront.rotation.z = 0.88;
    earFront.rotation.x = 0.18;

    headGroup.add(earBack, earFront);

    // Flowing Sculptural Antler Branches (Signature graceful Sohrai curves)
    const antlerCurves: [number, number, number][][] = [
      [
        [-0.08, 0.16, 0.03],
        [-0.35, 0.34, 0.07],
        [-0.78, 0.38, 0.11],
        [-1.18, 0.56, 0.08],
      ],
      [
        [-0.1, 0.14, -0.03],
        [-0.42, 0.22, -0.06],
        [-0.86, 0.14, -0.09],
        [-1.16, 0.26, -0.06],
      ],
      [
        [-0.12, 0.1, 0.02],
        [-0.44, 0.04, 0.05],
        [-0.76, -0.18, 0.07],
        [-1.02, -0.1, 0.05],
      ],
    ];

    antlerCurves.forEach((pts, idx) => {
      const branchGeo = this.createTaperedTube(pts, 0.032, 0.021, 0.008, 36, 10);
      headGroup.add(new THREE.Mesh(branchGeo, this.mat.gunmetal));

      const tip = pts[pts.length - 1];
      const tipLeaf = this.createSohraiLeaf(
        0.42 - idx * 0.04,
        0.12,
        0.05,
        idx % 2 === 0 ? this.mat.ochreGold : this.mat.terracottaCopper
      );
      tipLeaf.position.set(tip[0], tip[1], tip[2]);
      tipLeaf.rotation.z = 1.15 + idx * 0.22;
      headGroup.add(tipLeaf);
    });

    // Subtle upward brow-crest sweeping forward over the forehead
    const crestTube = this.createTaperedTube(
      [
        [0.08, 0.18, 0],
        [0.36, 0.36, 0.02],
        [0.72, 0.44, 0.01],
        [0.95, 0.56, 0],
      ],
      0.026,
      0.018,
      0.007,
      30,
      8
    );
    headGroup.add(new THREE.Mesh(crestTube, this.mat.gunmetal));

    const crestLeaf = this.createSohraiLeaf(0.45, 0.12, 0.06, this.mat.ochreGold);
    crestLeaf.position.set(0.24, 0.25, 0.02);
    crestLeaf.rotation.z = -0.95;
    headGroup.add(crestLeaf);

    deerRoot.add(bodyGroup, headGroup);

    if (mirror) {
      deerRoot.scale.set(-scale, scale, scale);
    } else {
      deerRoot.scale.set(scale, scale, scale);
    }

    return {
      root: deerRoot,
      body: bodyGroup,
      head: headGroup,
      baseY: 0,
    };
  }

  /**
   * Builds the signature Sohrai Botanical Fan Clusters (under the bellies and
   * rising symmetrically between the two deer).
   */
  buildBotanicalCluster(variant: 'center' | 'belly' = 'center'): THREE.Group {
    const cluster = new THREE.Group();

    if (variant === 'center') {
      const leftStem = this.createTaperedTube(
        [
          [0, 0, 0],
          [-0.08, 0.55, 0.02],
          [-0.28, 1.05, 0.03],
          [-0.52, 1.48, 0.01],
        ],
        0.032,
        0.022,
        0.01,
        32,
        8
      );
      const rightStem = this.createTaperedTube(
        [
          [0.04, 0, 0],
          [0.12, 0.52, -0.02],
          [0.34, 1.02, -0.03],
          [0.58, 1.45, -0.01],
        ],
        0.032,
        0.022,
        0.01,
        32,
        8
      );
      cluster.add(
        new THREE.Mesh(leftStem, this.mat.gunmetal),
        new THREE.Mesh(rightStem, this.mat.gunmetal)
      );

      const centerLeaf = this.createSohraiLeaf(0.68, 0.17, 0.06, this.mat.terracottaCopper);
      centerLeaf.position.set(0.02, 0.76, 0.01);
      cluster.add(centerLeaf);

      const l1 = this.createSohraiLeaf(0.55, 0.14, 0.05, this.mat.ochreGold);
      l1.position.set(-0.07, 0.44, 0.02);
      l1.rotation.z = 0.48;

      const r1 = this.createSohraiLeaf(0.55, 0.14, 0.05, this.mat.ochreGold);
      r1.position.set(0.11, 0.42, -0.02);
      r1.rotation.z = -0.48;

      cluster.add(l1, r1);
    } else {
      const angles = [-0.72, -0.34, 0.05, 0.44];
      const lengths = [0.78, 0.92, 0.84, 0.68];

      angles.forEach((ang, i) => {
        const leaf = this.createSohraiLeaf(
          lengths[i],
          0.17,
          0.07,
          i === 1 ? this.mat.ochreGold : i === 2 ? this.mat.terracottaCopper : this.mat.paleGold
        );
        leaf.rotation.z = ang;
        leaf.position.z = (i - 1.5) * 0.025;
        cluster.add(leaf);
      });
    }

    return cluster;
  }
}
