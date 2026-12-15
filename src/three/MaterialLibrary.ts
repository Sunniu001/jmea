import * as THREE from 'three';
import { ProceduralTextureFactory } from './ProceduralTextureFactory';

/**
 * Physically-based PBR shaders for Gunmetal contours, Ochre Gold,
 * Burnt Terracotta, Antique Copper, Pale Gold, and Basalt Rock.
 */
export class MaterialLibrary {
  readonly gunmetal: THREE.MeshPhysicalMaterial;
  readonly ochreGold: THREE.MeshStandardMaterial;
  readonly terracottaCopper: THREE.MeshStandardMaterial;
  readonly deepBronze: THREE.MeshStandardMaterial;
  readonly paleGold: THREE.MeshStandardMaterial;
  readonly alienRock: THREE.MeshStandardMaterial;

  private readonly textures: THREE.Texture[];

  constructor() {
    const { roughnessMap, bumpMap, patinaMap } =
      ProceduralTextureFactory.createWeatheredMetalMaps();
    const basalt = ProceduralTextureFactory.createBasaltMaps(10, 6);
    this.textures = [
      roughnessMap,
      patinaMap,
      basalt.map,
      basalt.normalMap,
      basalt.roughnessMap,
    ];

    // Dark Gunmetal Structural Contour Metal (High specular edge catch)
    this.gunmetal = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1c1e29'),
      metalness: 0.92,
      roughness: 0.28,
      roughnessMap,
      bumpMap,
      bumpScale: 0.012,
      clearcoat: 0.35,
      clearcoatRoughness: 0.25,
      reflectivity: 0.95,
    });

    // Ochre / Antique Gold Raised Body Panel
    this.ochreGold = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#e29a2e'),
      map: patinaMap,
      metalness: 0.84,
      roughness: 0.34,
      roughnessMap,
      bumpMap,
      bumpScale: 0.018,
    });

    // Burnt Terracotta / Oxidized Copper Raised Body Panel
    this.terracottaCopper = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#b8491e'),
      map: patinaMap,
      metalness: 0.82,
      roughness: 0.38,
      roughnessMap,
      bumpMap,
      bumpScale: 0.02,
    });

    // Deep Burnt Umber / Bronze Accent Panel
    this.deepBronze = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#8a3819'),
      map: patinaMap,
      metalness: 0.86,
      roughness: 0.36,
      roughnessMap,
      bumpMap,
      bumpScale: 0.016,
    });

    // Luminous Pale Gold (Eye & Leaf Highlights)
    this.paleGold = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#f0be59'),
      map: patinaMap,
      metalness: 0.88,
      roughness: 0.26,
      roughnessMap,
      bumpMap,
      bumpScale: 0.01,
    });

    // Sculptural Alien Basalt Rock (Normal-mapped dark obsidian strata)
    this.alienRock = new THREE.MeshStandardMaterial({
      map: basalt.map,
      normalMap: basalt.normalMap,
      normalScale: new THREE.Vector2(2.4, 2.4),
      roughnessMap: basalt.roughnessMap,
      roughness: 0.56,
      metalness: 0.42,
      vertexColors: true,
    });
  }

  dispose(): void {
    this.gunmetal.dispose();
    this.ochreGold.dispose();
    this.terracottaCopper.dispose();
    this.deepBronze.dispose();
    this.paleGold.dispose();
    this.alienRock.dispose();
    for (const tex of this.textures) {
      tex.dispose();
    }
  }
}
