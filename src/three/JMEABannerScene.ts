import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

import { createHeroSceneConfig, detectMobile, HeroSceneConfig } from './config';
import { MaterialLibrary } from './MaterialLibrary';
import { SohraiDeerRig, SohraiSculptureBuilder } from './SohraiSculptureBuilder';
import { AlienTerrainBuilder } from './AlienTerrainBuilder';
import { EmberParticleSystem } from './EmberParticleSystem';

/**
 * Super-wide Three.js banner scene for the pre-footer CTA.
 * Uses the same Sohrai sculpture, terrain, lighting, and ember systems as the hero,
 * with no OrbitControls, no scroll/zoom, and only restrained horizontal cursor parallax.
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

  private readonly baseCamPos = new THREE.Vector3(0, 0.26, 7.6);
  private readonly lookTarget = new THREE.Vector3(0, 0.14, 0);

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private envRenderTarget: THREE.WebGLRenderTarget | null = null;
  private camera!: THREE.PerspectiveCamera;
  private composer!: EffectComposer;
  private bloomPass: UnrealBloomPass | null = null;

  private materials!: MaterialLibrary;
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
    const height = container.clientHeight || 380;
    this.config = createHeroSceneConfig(width);

    this.motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.prefersReducedMotion = this.motionQuery.matches;

    this.initRenderer(width, height);
    this.initSceneAndCamera(width, height);
    this.initLighting();
    this.buildMonument();
    this.initPostProcessing(width, height);
    this.bindEvents();

    // Render one initial frame immediately so banner is crisp on first paint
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
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
  }

  private initSceneAndCamera(width: number, height: number): void {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#07040e');
    this.scene.fog = new THREE.FogExp2('#080412', 0.055);

    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    this.scene.environment = this.envRenderTarget.texture;
    (this.scene as THREE.Scene & { environmentIntensity?: number }).environmentIntensity = 0.42;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const aspect = width / Math.max(height, 1);
    this.camera = new THREE.PerspectiveCamera(this.getFov(width, aspect), aspect, 0.1, 60);
    this.camera.position.copy(this.baseCamPos);
    this.camera.lookAt(this.lookTarget);
  }

  private getFov(width: number, aspect: number): number {
    if (detectMobile(width)) return 46;
    return aspect > 2.6 ? 31 : 35;
  }

  private initLighting(): void {
    const hemiLight = new THREE.HemisphereLight('#2a3566', '#1b0d14', 0.55);
    this.scene.add(hemiLight);

    const blueKeyLight = new THREE.DirectionalLight('#2998ff', 4.6);
    blueKeyLight.position.set(6.5, 4.8, 3.2);
    this.scene.add(blueKeyLight);

    const cyanRimLight = new THREE.DirectionalLight('#38bdf8', 3.4);
    cyanRimLight.position.set(2.5, 3.5, -5.5);
    this.scene.add(cyanRimLight);

    this.warmLeftLight = new THREE.PointLight('#ff6b1a', 14.0, 14, 1.4);
    this.warmLeftLight.position.set(-4.2, 0.8, 2.4);
    this.scene.add(this.warmLeftLight);

    this.centerWarmLight = new THREE.PointLight('#ff9429', 9.5, 9, 1.5);
    this.centerWarmLight.position.set(0.15, -0.35, 1.35);
    this.scene.add(this.centerWarmLight);

    const backPurpleLight = new THREE.PointLight('#5b21b6', 11.0, 18, 1.3);
    backPurpleLight.position.set(-1.5, 2.2, -4.5);
    this.scene.add(backPurpleLight);
  }

  private buildMonument(): void {
    this.materials = new MaterialLibrary();
    const builder = new SohraiSculptureBuilder(this.materials);

    // Centered monument so left text and right CTA buttons frame the sculpture cleanly
    this.monumentGroup = new THREE.Group();
    this.monumentGroup.position.set(0, -0.04, 0);
    this.monumentGroup.scale.setScalar(this.config.isMobile ? 0.72 : 0.88);
    this.scene.add(this.monumentGroup);

    this.leftDeer = builder.buildSohraiDeer({
      scale: 1.04,
      mirror: false,
      invertPanelColors: false,
    });
    this.leftDeer.root.position.set(-1.12, 0.05, 0.05);
    this.leftDeer.baseY = 0.05;
    this.monumentGroup.add(this.leftDeer.root);

    this.rightDeer = builder.buildSohraiDeer({
      scale: 0.91,
      mirror: true,
      invertPanelColors: true,
    });
    this.rightDeer.root.position.set(1.24, -0.12, -0.05);
    this.rightDeer.baseY = -0.12;
    this.monumentGroup.add(this.rightDeer.root);

    this.centerFoliage = builder.buildBotanicalCluster('center');
    this.centerFoliage.position.set(0.08, -1.35, 0.02);
    this.monumentGroup.add(this.centerFoliage);

    const leftFoliage = builder.buildBotanicalCluster('belly');
    leftFoliage.position.set(-1.38, -1.35, -0.04);
    this.monumentGroup.add(leftFoliage);

    const rightFoliage = builder.buildBotanicalCluster('belly');
    rightFoliage.position.set(1.12, -1.35, -0.08);
    rightFoliage.scale.set(-0.85, 0.85, 0.85);
    this.monumentGroup.add(rightFoliage);

    this.terrain = AlienTerrainBuilder.build(this.materials.alienRock);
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
      this.monumentGroup.scale.setScalar(mobileNow ? 0.72 : 0.88);
    }
  }

  private readonly animate = (): void => {
    if (this.isDisposed) return;
    this.rafId = requestAnimationFrame(this.animate);

    if (!this.isIntersecting || !this.isDocumentVisible) return;

    const delta = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.getElapsedTime();

    // Restrained horizontal cursor parallax only
    this.mouseX += (this.targetMouseX - this.mouseX) * 0.04;

    if (!this.prefersReducedMotion) {
      this.leftDeer.root.position.y = this.leftDeer.baseY + Math.sin(elapsed * 0.85) * 0.014;
      this.rightDeer.root.position.y =
        this.rightDeer.baseY + Math.sin(elapsed * 0.85 + 1.2) * 0.014;

      this.leftDeer.head.rotation.z = Math.sin(elapsed * 0.65) * 0.032;
      this.rightDeer.head.rotation.z = Math.sin(elapsed * 0.65 + 0.9) * 0.036;

      this.centerFoliage.rotation.z = Math.sin(elapsed * 0.7) * 0.015;

      this.warmLeftLight.intensity = 14.0 + Math.sin(elapsed * 3.1) * 1.4;
      this.centerWarmLight.intensity = 9.5 + Math.cos(elapsed * 2.7) * 1.1;
    }

    this.embers.update(elapsed, delta);

    // Maintain banner composition with horizontal-only parallax
    const targetCamX = this.mouseX * 0.28;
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
