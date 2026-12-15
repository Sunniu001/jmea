import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

import { createHeroSceneConfig, detectMobile, HeroSceneConfig } from './config';
import { MaterialLibrary } from './MaterialLibrary';
import { ProceduralTextureFactory } from './ProceduralTextureFactory';
import { SohraiDeerRig, SohraiSculptureBuilder } from './SohraiSculptureBuilder';
import { EmberParticleSystem } from './EmberParticleSystem';

/**
 * Super-wide Three.js banner scene for the pre-footer CTA.
 * Positions the Sohrai deer proudly atop a sharp, craggy basalt ridge with
 * fiery amber & electric-blue rock lighting, no OrbitControls, no scroll/zoom,
 * and only restrained horizontal cursor parallax.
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

  // Low, tight framing so the deer stand heroically atop the ridge from hooves to antlers
  private readonly baseCamPos = new THREE.Vector3(0, 0.02, 5.45);
  private readonly lookTarget = new THREE.Vector3(0.08, -0.04, 0);

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private envRenderTarget: THREE.WebGLRenderTarget | null = null;
  private camera!: THREE.PerspectiveCamera;
  private composer!: EffectComposer;
  private bloomPass: UnrealBloomPass | null = null;

  private materials!: MaterialLibrary;
  private rockBumpTex!: THREE.CanvasTexture;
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
    this.buildMonumentAndCragRidge();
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
    this.renderer.toneMappingExposure = 1.22;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
  }

  private initSceneAndCamera(width: number, height: number): void {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#06030d');
    this.scene.fog = new THREE.FogExp2('#070310', 0.048);

    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    this.scene.environment = this.envRenderTarget.texture;
    (this.scene as THREE.Scene & { environmentIntensity?: number }).environmentIntensity = 0.52;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const aspect = width / Math.max(height, 1);
    this.camera = new THREE.PerspectiveCamera(this.getFov(width, aspect), aspect, 0.1, 60);
    this.camera.position.copy(this.baseCamPos);
    this.camera.lookAt(this.lookTarget);
  }

  private getFov(width: number, aspect: number): number {
    if (detectMobile(width)) return 46;
    return aspect > 2.7 ? 33 : 36;
  }

  private initLighting(): void {
    const hemiLight = new THREE.HemisphereLight('#1e2b58', '#14080a', 0.45);
    this.scene.add(hemiLight);

    // Strong Electric-Blue Key/Rim from Right
    const blueKeyLight = new THREE.DirectionalLight('#258eff', 5.2);
    blueKeyLight.position.set(6.5, 4.2, 2.8);
    this.scene.add(blueKeyLight);

    // Secondary Cyan Rim Backlight
    const cyanRimLight = new THREE.DirectionalLight('#38bdf8', 3.8);
    cyanRimLight.position.set(2.8, 3.2, -5.0);
    this.scene.add(cyanRimLight);

    // Fiery Amber-Orange Bounce Light illuminating left/center rock facets & deer bellies
    this.warmLeftLight = new THREE.PointLight('#ff6a14', 18.0, 14, 1.35);
    this.warmLeftLight.position.set(-2.6, -0.35, 2.2);
    this.scene.add(this.warmLeftLight);

    // Warm Golden Core Light between the deer and rock plinth
    this.centerWarmLight = new THREE.PointLight('#ff9224', 12.0, 9, 1.45);
    this.centerWarmLight.position.set(0.2, -0.55, 1.65);
    this.scene.add(this.centerWarmLight);

    // Right-side low blue accent light to catch right-hand rock facets
    const rightBlueRockLight = new THREE.PointLight('#1d7dfa', 14.0, 12, 1.4);
    rightBlueRockLight.position.set(3.2, -0.4, 2.1);
    this.scene.add(rightBlueRockLight);

    // Deep Violet Back Glow
    const backPurpleLight = new THREE.PointLight('#5b21b6', 10.0, 18, 1.3);
    backPurpleLight.position.set(-1.2, 2.2, -4.5);
    this.scene.add(backPurpleLight);
  }

  /**
   * Builds a sharp, faceted basalt rock ridge where the deer hooves rest
   * cleanly on top of the central crest and the ridge slopes downward in front.
   */
  private buildCragRidge(): THREE.Group {
    const group = new THREE.Group();

    this.rockBumpTex = ProceduralTextureFactory.createRockTexture();
    this.rockBumpTex.repeat.set(7, 4);

    this.bannerRockMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.62,
      metalness: 0.34,
      bumpMap: this.rockBumpTex,
      bumpScale: 0.18,
      flatShading: true,
    });

    const width = 22;
    const depth = 10;
    const segX = 160;
    const segZ = 72;

    const geo = new THREE.PlaneGeometry(width, depth, segX, segZ);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);

    const colObsidian = new THREE.Color('#090512');
    const colBasalt = new THREE.Color('#1c182a');
    const colWarmCrest = new THREE.Color('#692814');
    const colBlueCrest = new THREE.Color('#164e87');
    const tempColor = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);

      // Sharp ridged noise (inverted abs creates crisp rocky peaks & crevices)
      const r1 = 1.0 - Math.abs(Math.sin(x * 0.95 + z * 0.55));
      const r2 = 1.0 - Math.abs(Math.sin(x * 2.25 - z * 1.85 + 0.7));
      const r3 = 1.0 - Math.abs(Math.cos(x * 4.8 + z * 4.1));
      const r4 = Math.sin(x * 11.2 - z * 9.6) * 0.08;

      const crag = Math.pow(r1, 1.5) * 0.42 + Math.pow(r2, 1.7) * 0.28 + r3 * 0.12 + r4;

      // Central deer-standing ridge stays near y = -1.24; slopes down toward foreground & sides
      const centerPlinth = Math.exp(-((x - 0.2) ** 2) / 5.5 - (z ** 2) / 1.4);
      const sideFalloff = Math.exp(-(x * x) / 36);
      const frontDrop = z > 0.35 ? (z - 0.35) * 0.36 : 0;
      const backDrop = z < -0.6 ? (-0.6 - z) * 0.24 : 0;

      // Keep left/right UI zones low so text & buttons sit cleanly in dark void
      const uiZoneLow = Math.exp(-((x + 4.4) ** 2) / 4.0) * 0.35 + Math.exp(-((x - 4.8) ** 2) / 4.0) * 0.35;

      const cragAmp = THREE.MathUtils.lerp(0.85, 0.18, centerPlinth);
      const y =
        -1.56 +
        sideFalloff * 0.32 +
        centerPlinth * 0.22 +
        crag * cragAmp -
        frontDrop -
        backDrop -
        uiZoneLow;

      pos.setY(i, y);

      const heightNorm = THREE.MathUtils.clamp((y + 1.65) / 0.85, 0, 1);
      tempColor.copy(colObsidian).lerp(colBasalt, heightNorm);

      if (x < 0.8) {
        tempColor.lerp(colWarmCrest, heightNorm * 0.58);
      } else {
        tempColor.lerp(colBlueCrest, heightNorm * 0.62);
      }

      colors[i * 3] = tempColor.r;
      colors[i * 3 + 1] = tempColor.g;
      colors[i * 3 + 2] = tempColor.b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const ridgeMesh = new THREE.Mesh(geo, this.bannerRockMat);
    group.add(ridgeMesh);

    // Add angular faceted basalt boulders flanking the central deer plinth
    const boulderConfigs = [
      { x: -1.9, y: -1.32, z: 0.45, r: 0.55, sx: 1.4, sy: 0.7, sz: 0.9, ry: 0.4, warm: true },
      { x: -0.7, y: -1.38, z: 0.72, r: 0.42, sx: 1.6, sy: 0.55, sz: 0.8, ry: -0.5, warm: true },
      { x: 0.7, y: -1.42, z: 0.68, r: 0.45, sx: 1.5, sy: 0.52, sz: 0.85, ry: 0.3, warm: false },
      { x: 2.1, y: -1.32, z: 0.42, r: 0.58, sx: 1.4, sy: 0.68, sz: 0.9, ry: -0.7, warm: false },
    ];

    boulderConfigs.forEach((cfg) => {
      const bGeo = new THREE.DodecahedronGeometry(cfg.r, 1);
      const bPos = bGeo.attributes.position;
      const bCol = new Float32Array(bPos.count * 3);

      for (let i = 0; i < bPos.count; i++) {
        const vx = bPos.getX(i);
        const vy = bPos.getY(i);
        const vz = bPos.getZ(i);
        const jag = 0.78 + 0.34 * Math.sin(vx * 7.0 + vy * 5.0) * Math.cos(vz * 6.0);
        bPos.setXYZ(i, vx * jag, vy * jag, vz * jag);

        const c = colBasalt.clone();
        if (vy > 0) c.lerp(cfg.warm ? colWarmCrest : colBlueCrest, 0.55);
        bCol[i * 3] = c.r;
        bCol[i * 3 + 1] = c.g;
        bCol[i * 3 + 2] = c.b;
      }

      bGeo.setAttribute('color', new THREE.BufferAttribute(bCol, 3));
      bGeo.computeVertexNormals();

      const mesh = new THREE.Mesh(bGeo, this.bannerRockMat);
      mesh.position.set(cfg.x, cfg.y, cfg.z);
      mesh.scale.set(cfg.sx, cfg.sy, cfg.sz);
      mesh.rotation.set(0.12, cfg.ry, -0.06);
      group.add(mesh);
    });

    return group;
  }

  private buildMonumentAndCragRidge(): void {
    this.materials = new MaterialLibrary();
    const builder = new SohraiSculptureBuilder(this.materials);

    // Positioned slightly right of exact center so left copy has generous breathing room
    this.monumentGroup = new THREE.Group();
    this.monumentGroup.position.set(0.22, 0.14, 0.1);
    this.monumentGroup.scale.setScalar(this.config.isMobile ? 0.76 : 0.96);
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

    this.terrain = this.buildCragRidge();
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
      this.monumentGroup.scale.setScalar(mobileNow ? 0.76 : 0.96);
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

      this.warmLeftLight.intensity = 18.0 + Math.sin(elapsed * 3.1) * 1.6;
      this.centerWarmLight.intensity = 12.0 + Math.cos(elapsed * 2.7) * 1.2;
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
    this.rockBumpTex.dispose();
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
