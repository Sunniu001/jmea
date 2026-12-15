import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

import { createHeroSceneConfig, detectMobile, HeroSceneConfig } from './config';
import { MaterialLibrary } from './MaterialLibrary';
import { SohraiDeerRig, SohraiSculptureBuilder } from './SohraiSculptureBuilder';
import { EmberParticleSystem } from './EmberParticleSystem';

/**
 * Super-wide Three.js banner scene for the pre-footer CTA.
 * Positions the complete Sohrai monument (hooves to antlers, unclipped) atop a
 * dark, normal-mapped basalt rock ridge with fiery amber & electric-blue lighting,
 * no OrbitControls, no scroll/zoom, and only restrained horizontal cursor parallax.
 */
export class JMEABannerScene {
  private readonly container: HTMLElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly config: HeroSceneConfig;
  private readonly clock = new THREE.Clock();

  private isDisposed = false;
  private isIntersecting = false;
  private isDocumentVisible = !document.hidden;
  private prefersReducedMotion: boolean;

  private mouseX = 0;
  private targetMouseX = 0;

  // Mathematically framed so hooves (-1.08) to antlers (+1.57) sit inside [-1.72, +2.16]
  private readonly baseCamPos = new THREE.Vector3(0, 0.24, 6.35);
  private readonly lookTarget = new THREE.Vector3(0.05, 0.2, 0);

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private envRenderTarget: THREE.WebGLRenderTarget | null = null;
  private camera!: THREE.PerspectiveCamera;
  private composer!: EffectComposer;
  private bloomPass: UnrealBloomPass | null = null;

  private materials!: MaterialLibrary;
  private rockTextures: THREE.Texture[] = [];
  private bannerRockMat!: THREE.MeshStandardMaterial;

  private monumentGroup!: THREE.Group;
  private leftDeer!: SohraiDeerRig;
  private rightDeer!: SohraiDeerRig;
  private centerFoliage!: THREE.Group;
  private terrain!: THREE.Group;
  private embers!: EmberParticleSystem;

  private warmLeftLight!: THREE.PointLight;
  private centerWarmLight!: THREE.PointLight;

  private rafId: number | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private intersectionObserver: IntersectionObserver | null = null;
  private motionQuery: MediaQueryList;

  constructor(container: HTMLElement, canvas: HTMLCanvasElement) {
    this.container = container;
    this.canvas = canvas;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 420;
    this.config = createHeroSceneConfig(width);

    this.motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.prefersReducedMotion = this.motionQuery.matches;

    this.initRenderer(width, height);
    this.initSceneAndCamera(width, height);
    this.initLighting();
    this.buildMonumentAndBasaltRidge();
    this.initPostProcessing(width, height);
    this.bindEvents();

    this.composer.render();
    this.animate();
  }

  private initRenderer(width: number, height: number): void {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: !this.config.isMobile,
      powerPreference: 'high-performance',
      stencil: false,
    });
    this.renderer.setPixelRatio(this.config.dpr);
    this.renderer.setSize(width, height, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
  }

  private initSceneAndCamera(width: number, height: number): void {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#06030d');
    this.scene.fog = new THREE.FogExp2('#070310', 0.052);

    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    this.scene.environment = this.envRenderTarget.texture;
    (this.scene as THREE.Scene & { environmentIntensity?: number }).environmentIntensity = 0.45;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const aspect = width / Math.max(height, 1);
    this.camera = new THREE.PerspectiveCamera(this.getFov(width, aspect), aspect, 0.1, 60);
    this.camera.position.copy(this.baseCamPos);
    this.camera.lookAt(this.lookTarget);
  }

  private getFov(width: number, aspect: number): number {
    if (detectMobile(width)) return 46;
    return aspect > 2.7 ? 34 : 37;
  }

  private initLighting(): void {
    const hemiLight = new THREE.HemisphereLight('#121a3a', '#060205', 0.16);
    this.scene.add(hemiLight);

    // Electric-Blue Directional Key/Rim from Right
    const blueKeyLight = new THREE.DirectionalLight('#1e82ff', 5.8);
    blueKeyLight.position.set(6.5, 3.8, 2.2);
    this.scene.add(blueKeyLight);

    // Secondary Cyan Rim Backlight
    const cyanRimLight = new THREE.DirectionalLight('#38bdf8', 3.8);
    cyanRimLight.position.set(2.5, 3.2, -5.0);
    this.scene.add(cyanRimLight);

    // Fiery Amber-Orange Light catching left-front rock strata & deer bellies
    this.warmLeftLight = new THREE.PointLight('#ff5e0a', 28.0, 11, 1.4);
    this.warmLeftLight.position.set(-1.9, -0.45, 2.25);
    this.scene.add(this.warmLeftLight);

    // Warm Golden Core Light between the deer
    this.centerWarmLight = new THREE.PointLight('#ff8a1e', 14.0, 8.5, 1.45);
    this.centerWarmLight.position.set(0.15, -0.42, 1.45);
    this.scene.add(this.centerWarmLight);

    // Right-side low electric-blue light raking across right rock strata
    const rightBlueRockLight = new THREE.PointLight('#1478ff', 24.0, 10.5, 1.4);
    rightBlueRockLight.position.set(2.6, -0.42, 2.2);
    this.scene.add(rightBlueRockLight);

    // Deep Violet Back Glow
    const backPurpleLight = new THREE.PointLight('#4c1d95', 9.0, 16, 1.3);
    backPurpleLight.position.set(-1.2, 2.2, -4.5);
    this.scene.add(backPurpleLight);
  }

  /**
   * Generates a procedural 512x512 tangent-space rock normal map, roughness map,
   * and dark basalt albedo map using multi-scale mineral grain & fracture crevices.
   */
  private createBasaltMaps(): {
    map: THREE.CanvasTexture;
    normalMap: THREE.CanvasTexture;
    roughnessMap: THREE.CanvasTexture;
  } {
    const size = 512;
    const heightField = new Float32Array(size * size);

    // Base multi-octave periodic mineral heightfield
    for (let y = 0; y < size; y++) {
      const ny = (y / size) * Math.PI * 2;
      for (let x = 0; x < size; x++) {
        const nx = (x / size) * Math.PI * 2;
        const h1 = 1.0 - Math.abs(Math.sin(nx * 2.0 + Math.cos(ny * 2.0)));
        const h2 = 1.0 - Math.abs(Math.sin(nx * 5.0 - ny * 4.0));
        const h3 = Math.sin(nx * 11.0 + ny * 9.0) * 0.5 + 0.5;
        const micro = Math.sin(nx * 29.0) * Math.cos(ny * 31.0) * 0.5 + 0.5;
        heightField[y * size + x] =
          h1 * 0.45 + h2 * 0.28 + h3 * 0.17 + micro * 0.1;
      }
    }

    // Add sharp fracture veins via canvas, then sample into heightField
    const crackCanvas = document.createElement('canvas');
    crackCanvas.width = size;
    crackCanvas.height = size;
    const cCtx = crackCanvas.getContext('2d');
    if (cCtx) {
      cCtx.fillStyle = '#808080';
      cCtx.fillRect(0, 0, size, size);
      for (let i = 0; i < 180; i++) {
        let cx = Math.random() * size;
        let cy = Math.random() * size;
        cCtx.strokeStyle = i % 3 === 0 ? 'rgba(20,20,20,0.65)' : 'rgba(220,220,220,0.3)';
        cCtx.lineWidth = 1.2 + Math.random() * 2.2;
        cCtx.beginPath();
        cCtx.moveTo(cx, cy);
        for (let s = 0; s < 6; s++) {
          cx += (Math.random() - 0.5) * 48;
          cy += (Math.random() - 0.5) * 32;
          cCtx.lineTo(cx, cy);
        }
        cCtx.stroke();
      }
      const cData = cCtx.getImageData(0, 0, size, size).data;
      for (let i = 0; i < size * size; i++) {
        heightField[i] = heightField[i] * 0.65 + (cData[i * 4] / 255) * 0.35;
      }
    }

    // Build tangent-space NormalMap using Sobel filter + Albedo & Roughness canvases
    const normalCanvas = document.createElement('canvas');
    normalCanvas.width = size;
    normalCanvas.height = size;
    const nCtx = normalCanvas.getContext('2d')!;
    const nImg = nCtx.createImageData(size, size);

    const albedoCanvas = document.createElement('canvas');
    albedoCanvas.width = size;
    albedoCanvas.height = size;
    const aCtx = albedoCanvas.getContext('2d')!;
    const aImg = aCtx.createImageData(size, size);

    const roughCanvas = document.createElement('canvas');
    roughCanvas.width = size;
    roughCanvas.height = size;
    const rCtx = roughCanvas.getContext('2d')!;
    const rImg = rCtx.createImageData(size, size);

    const strength = 4.2;
    const sample = (x: number, y: number) =>
      heightField[((y + size) % size) * size + ((x + size) % size)];

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const tl = sample(x - 1, y - 1);
        const t = sample(x, y - 1);
        const tr = sample(x + 1, y - 1);
        const l = sample(x - 1, y);
        const r = sample(x + 1, y);
        const bl = sample(x - 1, y + 1);
        const b = sample(x, y + 1);
        const br = sample(x + 1, y + 1);

        const dX = tr + 2 * r + br - (tl + 2 * l + bl);
        const dY = bl + 2 * b + br - (tl + 2 * t + tr);
        const nx = -dX * strength;
        const ny = -dY * strength;
        const nz = 1.0;
        const len = Math.hypot(nx, ny, nz);

        const idx = (y * size + x) * 4;
        nImg.data[idx] = Math.floor(((nx / len) * 0.5 + 0.5) * 255);
        nImg.data[idx + 1] = Math.floor(((ny / len) * 0.5 + 0.5) * 255);
        nImg.data[idx + 2] = Math.floor(((nz / len) * 0.5 + 0.5) * 255);
        nImg.data[idx + 3] = 255;

        const h = sample(x, y);
        const shade = Math.floor(32 + h * 76);
        aImg.data[idx] = shade;
        aImg.data[idx + 1] = Math.floor(shade * 0.92);
        aImg.data[idx + 2] = Math.floor(shade * 1.12);
        aImg.data[idx + 3] = 255;

        const rough = Math.floor(125 + (1 - h) * 95);
        rImg.data[idx] = rough;
        rImg.data[idx + 1] = rough;
        rImg.data[idx + 2] = rough;
        rImg.data[idx + 3] = 255;
      }
    }

    nCtx.putImageData(nImg, 0, 0);
    aCtx.putImageData(aImg, 0, 0);
    rCtx.putImageData(rImg, 0, 0);

    const map = new THREE.CanvasTexture(albedoCanvas);
    const normalMap = new THREE.CanvasTexture(normalCanvas);
    const roughnessMap = new THREE.CanvasTexture(roughCanvas);

    [map, normalMap, roughnessMap].forEach((tex) => {
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(9, 4);
    });
    map.colorSpace = THREE.SRGBColorSpace;

    this.rockTextures = [map, normalMap, roughnessMap];
    return { map, normalMap, roughnessMap };
  }

  /**
   * Builds a smooth-shaded, normal-mapped dark basalt ridge with organic
   * stratified shelves that catch fiery amber and electric-blue rim light.
   */
  private buildBasaltRidge(): THREE.Group {
    const group = new THREE.Group();
    const { map, normalMap, roughnessMap } = this.createBasaltMaps();

    this.bannerRockMat = new THREE.MeshStandardMaterial({
      map,
      normalMap,
      normalScale: new THREE.Vector2(2.4, 2.4),
      roughnessMap,
      roughness: 0.56,
      metalness: 0.42,
      vertexColors: true,
    });

    const width = 22;
    const depth = 9;
    const segX = 200;
    const segZ = 84;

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

      // Organic rock shelf profile (broader rocky outcrops, not spiky grid cones)
      const shelf1 = Math.sin(x * 0.68 + z * 0.45) * 0.24;
      const shelf2 = (1.0 - Math.abs(Math.sin(x * 1.45 - z * 0.95))) * 0.22;
      const shelf3 = Math.cos(x * 3.1 + z * 2.6) * 0.06;

      // Keep central plinth right at hooves (-1.08), sloping down toward foreground & edges
      const centerPlinth = Math.exp(-((x - 0.1) ** 2) / 5.5 - (z ** 2) / 1.4);
      const ridgeBand = Math.exp(-(z * z) / 5.0) * Math.exp(-(x * x) / 38.0);
      const frontSlope = z > 0.25 ? (z - 0.25) * 0.28 : 0;

      const amp = THREE.MathUtils.lerp(0.95, 0.2, centerPlinth);
      const y =
        -1.36 +
        ridgeBand * 0.26 +
        centerPlinth * 0.06 +
        (shelf1 + shelf2 + shelf3) * amp -
        frontSlope;

      pos.setY(i, y);

      const hNorm = THREE.MathUtils.clamp((y + 1.55) / 0.75, 0, 1);
      tempColor.copy(colObsidian).lerp(colBasalt, hNorm * 0.85);
      if (x < 0.7) {
        tempColor.lerp(colWarmRidge, Math.pow(hNorm, 1.3) * 0.75);
      } else {
        tempColor.lerp(colBlueRidge, Math.pow(hNorm, 1.3) * 0.78);
      }
      colors[i * 3] = tempColor.r;
      colors[i * 3 + 1] = tempColor.g;
      colors[i * 3 + 2] = tempColor.b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const ridgeMesh = new THREE.Mesh(geo, this.bannerRockMat);
    group.add(ridgeMesh);

    return group;
  }

  private buildMonumentAndBasaltRidge(): void {
    this.materials = new MaterialLibrary();
    const builder = new SohraiSculptureBuilder(this.materials);

    // Centered horizontally, scaled so full hooves-to-antlers silhouette fits cleanly
    this.monumentGroup = new THREE.Group();
    this.monumentGroup.position.set(0.18, 0.0, 0.08);
    this.monumentGroup.scale.setScalar(this.config.isMobile ? 0.68 : 0.8);
    this.scene.add(this.monumentGroup);

    this.leftDeer = builder.buildSohraiDeer({
      scale: 1.04,
      mirror: false,
      invertPanelColors: false,
    });
    this.leftDeer.root.position.set(-1.05, 0.05, 0.05);
    this.leftDeer.baseY = 0.05;
    this.monumentGroup.add(this.leftDeer.root);

    this.rightDeer = builder.buildSohraiDeer({
      scale: 0.91,
      mirror: true,
      invertPanelColors: true,
    });
    this.rightDeer.root.position.set(1.18, -0.1, -0.05);
    this.rightDeer.baseY = -0.1;
    this.monumentGroup.add(this.rightDeer.root);

    this.centerFoliage = builder.buildBotanicalCluster('center');
    this.centerFoliage.position.set(0.08, -1.35, 0.02);
    this.monumentGroup.add(this.centerFoliage);

    const leftFoliage = builder.buildBotanicalCluster('belly');
    leftFoliage.position.set(-1.3, -1.35, -0.04);
    this.monumentGroup.add(leftFoliage);

    const rightFoliage = builder.buildBotanicalCluster('belly');
    rightFoliage.position.set(1.06, -1.35, -0.08);
    rightFoliage.scale.set(-0.85, 0.85, 0.85);
    this.monumentGroup.add(rightFoliage);

    this.terrain = this.buildBasaltRidge();
    this.scene.add(this.terrain);

    this.embers = new EmberParticleSystem(this.scene, this.config);
  }

  private initPostProcessing(width: number, height: number): void {
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));

    if (this.config.enableBloom) {
      this.bloomPass = new UnrealBloomPass(
        new THREE.Vector2(width, height),
        this.config.bloomStrength,
        this.config.bloomRadius,
        this.config.bloomThreshold
      );
      this.composer.addPass(this.bloomPass);
    }

    this.composer.addPass(new OutputPass());
  }

  private readonly handlePointerMove = (e: PointerEvent): void => {
    const rect = this.container.getBoundingClientRect();
    const w = rect.width || window.innerWidth;
    this.targetMouseX = THREE.MathUtils.clamp(((e.clientX - rect.left) / w) * 2 - 1, -1, 1);
  };

  private readonly handleVisibilityChange = (): void => {
    this.isDocumentVisible = !document.hidden;
    if (this.isDocumentVisible && this.isIntersecting) {
      this.clock.getDelta();
    }
  };

  private readonly handleMotionChange = (e: MediaQueryListEvent): void => {
    this.prefersReducedMotion = e.matches;
  };

  private bindEvents(): void {
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true });
    document.addEventListener('visibilitychange', this.handleVisibilityChange);
    this.motionQuery.addEventListener('change', this.handleMotionChange);

    this.resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          this.handleResize(width, height);
        }
      }
    });
    this.resizeObserver.observe(this.container);

    this.intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          this.isIntersecting = entry.isIntersecting;
          if (this.isIntersecting) {
            this.clock.getDelta();
          }
        }
      },
      { threshold: 0.05 }
    );
    this.intersectionObserver.observe(this.container);
  }

  private handleResize(w: number, h: number): void {
    if (this.isDisposed) return;

    const mobileNow = detectMobile(w);
    const dpr = Math.min(window.devicePixelRatio || 1, mobileNow ? 1.5 : 2);
    const aspect = w / Math.max(h, 1);

    this.camera.aspect = aspect;
    this.camera.fov = this.getFov(w, aspect);
    this.camera.updateProjectionMatrix();

    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.composer.setPixelRatio(dpr);
    this.composer.setSize(w, h);
    this.bloomPass?.setSize(w, h);
    this.embers.setPixelRatio(dpr);

    if (this.monumentGroup) {
      this.monumentGroup.scale.setScalar(mobileNow ? 0.68 : 0.8);
    }
  }

  private readonly animate = (): void => {
    if (this.isDisposed) return;
    this.rafId = requestAnimationFrame(this.animate);

    if (!this.isIntersecting || !this.isDocumentVisible) return;

    const delta = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.getElapsedTime();

    this.mouseX += (this.targetMouseX - this.mouseX) * 0.04;

    if (!this.prefersReducedMotion) {
      this.leftDeer.root.position.y = this.leftDeer.baseY + Math.sin(elapsed * 0.85) * 0.014;
      this.rightDeer.root.position.y =
        this.rightDeer.baseY + Math.sin(elapsed * 0.85 + 1.2) * 0.014;

      this.leftDeer.head.rotation.z = Math.sin(elapsed * 0.65) * 0.032;
      this.rightDeer.head.rotation.z = Math.sin(elapsed * 0.65 + 0.9) * 0.036;

      this.centerFoliage.rotation.z = Math.sin(elapsed * 0.7) * 0.015;

      this.warmLeftLight.intensity = 28.0 + Math.sin(elapsed * 3.1) * 2.0;
      this.centerWarmLight.intensity = 14.0 + Math.cos(elapsed * 2.7) * 1.4;
    }

    this.embers.update(elapsed, delta);

    const targetCamX = this.mouseX * 0.25;
    this.camera.position.x += (targetCamX - this.camera.position.x) * 0.05;
    this.camera.position.y = this.baseCamPos.y;
    this.camera.position.z = this.baseCamPos.z;
    this.camera.lookAt(this.lookTarget);

    this.composer.render();
  };

  dispose(): void {
    if (this.isDisposed) return;
    this.isDisposed = true;

    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    window.removeEventListener('pointermove', this.handlePointerMove);
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    this.motionQuery.removeEventListener('change', this.handleMotionChange);

    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    this.intersectionObserver?.disconnect();
    this.intersectionObserver = null;

    this.embers.dispose();

    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
      }
    });

    this.bannerRockMat.dispose();
    for (const tex of this.rockTextures) {
      tex.dispose();
    }
    this.materials.dispose();

    if (this.envRenderTarget) {
      this.envRenderTarget.dispose();
      this.envRenderTarget = null;
    }

    this.bloomPass?.dispose();
    this.composer.dispose();
    this.renderer.dispose();
  }
}
