import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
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

export interface JMEACinematicHeroCallbacks {
  onReady?: () => void;
}

/**
 * Main Three.js cinematic controller for the Sohrai sculptural hero.
 * Decoupled from React's rendering lifecycle with deterministic disposal.
 */
export class JMEACinematicHero {
  private readonly container: HTMLElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly config: HeroSceneConfig;
  private readonly clock = new THREE.Clock();

  private isDisposed = false;
  private isIntersecting = true;
  private isDocumentVisible = !document.hidden;
  private isCloseUp = false;
  private prefersReducedMotion: boolean;

  private readonly mouse = { x: 0, y: 0 };
  private readonly targetMouse = { x: 0, y: 0 };

  private readonly camPresets = {
    monument: {
      pos: new THREE.Vector3(-0.65, 0.25, 6.35),
      target: new THREE.Vector3(-0.35, 0.18, 0),
    },
    inspect: {
      pos: new THREE.Vector3(-0.15, 0.65, 3.85),
      target: new THREE.Vector3(0.05, 0.45, 0),
    },
  };
  private readonly desiredCamPos = this.camPresets.monument.pos.clone();
  private readonly desiredTarget = this.camPresets.monument.target.clone();
  private readonly parallaxVec = new THREE.Vector3();
  private readonly goalPos = new THREE.Vector3();

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private envRenderTarget: THREE.WebGLRenderTarget | null = null;
  private camera!: THREE.PerspectiveCamera;
  private controls!: OrbitControls;
  private composer!: EffectComposer;
  private bloomPass: UnrealBloomPass | null = null;

  private materials!: MaterialLibrary;
  private monumentGroup!: THREE.Group;
  private leftDeer!: SohraiDeerRig;
  private rightDeer!: SohraiDeerRig;
  private centerFoliage!: THREE.Group;
  private leftFoliage!: THREE.Group;
  private rightFoliage!: THREE.Group;
  private terrain!: THREE.Group;
  private embers!: EmberParticleSystem;

  private warmLeftLight!: THREE.PointLight;
  private centerWarmLight!: THREE.PointLight;
  private blueKeyLight!: THREE.DirectionalLight;
  private cyanRimLight!: THREE.DirectionalLight;

  private rafId: number | null = null;
  private readyTimerId: number | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private intersectionObserver: IntersectionObserver | null = null;
  private motionQuery: MediaQueryList;

  constructor(
    container: HTMLElement,
    canvas: HTMLCanvasElement,
    callbacks?: JMEACinematicHeroCallbacks
  ) {
    this.container = container;
    this.canvas = canvas;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    this.config = createHeroSceneConfig(width);

    this.motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.prefersReducedMotion = this.motionQuery.matches;

    this.initRenderer(width, height);
    this.initSceneAndEnvironment(width, height);
    this.initLighting();
    this.buildMonument();
    this.initPostProcessing(width, height);
    this.bindEvents();

    // Notify React UI once shaders & geometry are compiled
    this.readyTimerId = window.setTimeout(() => {
      if (!this.isDisposed) {
        callbacks?.onReady?.();
      }
    }, 450);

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

  private initSceneAndEnvironment(width: number, height: number): void {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#07040e');
    this.scene.fog = new THREE.FogExp2('#080412', 0.058);

    // Generate synthetic studio reflection map so metallic bevels catch rich highlights
    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    this.scene.environment = this.envRenderTarget.texture;
    (this.scene as THREE.Scene & { environmentIntensity?: number }).environmentIntensity = 0.42;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Camera (Slightly low monumental angle)
    this.camera = new THREE.PerspectiveCamera(
      this.config.isMobile ? 48 : 38,
      width / Math.max(height, 1),
      0.1,
      60
    );
    this.camera.position.copy(this.camPresets.monument.pos);

    // OrbitControls with gentle constraints so UI & framing stay intact
    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.target.copy(this.camPresets.monument.target);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.045;
    this.controls.enablePan = false;
    this.controls.enableZoom = false; // Prevent scroll hijacking on hero section
    this.controls.enabled = !this.config.isMobile; // Allow native vertical touch-scrolling on mobile
    this.canvas.style.touchAction = 'pan-y';
    this.controls.minPolarAngle = Math.PI * 0.36;
    this.controls.maxPolarAngle = Math.PI * 0.56;
    this.controls.minAzimuthAngle = -Math.PI * 0.18;
    this.controls.maxAzimuthAngle = Math.PI * 0.18;
  }

  private initLighting(): void {
    // 1. Subtle deep indigo ambient fill (kept low so rock crevices stay obsidian)
    const hemiLight = new THREE.HemisphereLight('#1a244d', '#090408', 0.24);
    this.scene.add(hemiLight);

    // 2. Strong Electric-Blue Directional Key/Rim Light from the Right-Top
    this.blueKeyLight = new THREE.DirectionalLight('#258eff', 5.2);
    this.blueKeyLight.position.set(6.5, 4.8, 3.2);
    this.scene.add(this.blueKeyLight);

    // 3. Secondary Cyan Rim Backlight to sculpt the gunmetal silhouettes
    this.cyanRimLight = new THREE.DirectionalLight('#38bdf8', 3.6);
    this.cyanRimLight.position.set(2.5, 3.5, -5.5);
    this.scene.add(this.cyanRimLight);

    // 4. Warm Ember-Orange Key/Bounce Light from the Left & Under-Belly
    this.warmLeftLight = new THREE.PointLight('#ff6310', 20.0, 14, 1.4);
    this.warmLeftLight.position.set(-3.2, 0.35, 2.4);
    this.scene.add(this.warmLeftLight);

    // 5. Warm Golden Core Point Light between the two deer
    this.centerWarmLight = new THREE.PointLight('#ff9429', 11.5, 9, 1.5);
    this.centerWarmLight.position.set(0.15, -0.35, 1.35);
    this.scene.add(this.centerWarmLight);

    // 6. Right-side low electric-blue raking light across basalt ridges
    const rightBlueRockLight = new THREE.PointLight('#1478ff', 18.0, 12, 1.45);
    rightBlueRockLight.position.set(3.2, -0.35, 2.2);
    this.scene.add(rightBlueRockLight);

    // 7. Subtle Purple Atmospheric Back Glow
    const backPurpleLight = new THREE.PointLight('#5b21b6', 10.0, 18, 1.3);
    backPurpleLight.position.set(-1.5, 2.2, -4.5);
    this.scene.add(backPurpleLight);
  }

  private buildMonument(): void {
    this.materials = new MaterialLibrary();
    const builder = new SohraiSculptureBuilder(this.materials);

    // Shift monument slightly right on desktop so left side reserves clean negative space for hero headline
    this.monumentGroup = new THREE.Group();
    this.monumentGroup.position.x = this.config.isMobile ? 0.0 : 0.72;
    this.monumentGroup.position.y = this.config.isMobile ? -0.12 : 0.0;
    this.monumentGroup.scale.setScalar(this.config.isMobile ? 0.76 : 0.96);
    this.scene.add(this.monumentGroup);

    // Left Monumental Deer (Larger male/stag silhouette facing right)
    this.leftDeer = builder.buildSohraiDeer({
      scale: 1.04,
      mirror: false,
      invertPanelColors: false,
    });
    this.leftDeer.root.position.set(-1.12, 0.05, 0.05);
    this.leftDeer.baseY = 0.05;
    this.monumentGroup.add(this.leftDeer.root);

    // Right Monumental Deer (Slightly more delicate doe silhouette facing left)
    this.rightDeer = builder.buildSohraiDeer({
      scale: 0.91,
      mirror: true,
      invertPanelColors: true,
    });
    this.rightDeer.root.position.set(1.24, -0.12, -0.05);
    this.rightDeer.baseY = -0.12;
    this.monumentGroup.add(this.rightDeer.root);

    // Central Rising Botanical Stem Motif between the two deer
    this.centerFoliage = builder.buildBotanicalCluster('center');
    this.centerFoliage.position.set(0.08, -1.35, 0.02);
    this.monumentGroup.add(this.centerFoliage);

    // Left Under-Belly Botanical Leaf Spray
    this.leftFoliage = builder.buildBotanicalCluster('belly');
    this.leftFoliage.position.set(-1.38, -1.35, -0.04);
    this.monumentGroup.add(this.leftFoliage);

    // Right Under-Belly Botanical Leaf Spray
    this.rightFoliage = builder.buildBotanicalCluster('belly');
    this.rightFoliage.position.set(1.12, -1.35, -0.08);
    this.rightFoliage.scale.set(-0.85, 0.85, 0.85);
    this.monumentGroup.add(this.rightFoliage);

    // Alien Rugged Terrain
    this.terrain = AlienTerrainBuilder.build(this.materials.alienRock);
    this.scene.add(this.terrain);

    // Floating Embers & Sparks
    this.embers = new EmberParticleSystem(this.scene, this.config);
  }

  private initPostProcessing(width: number, height: number): void {
    this.composer = new EffectComposer(this.renderer);
    const renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(renderPass);

    if (this.config.enableBloom) {
      this.bloomPass = new UnrealBloomPass(
        new THREE.Vector2(width, height),
        this.config.bloomStrength,
        this.config.bloomRadius,
        this.config.bloomThreshold
      );
      this.composer.addPass(this.bloomPass);
    }

    const outputPass = new OutputPass();
    this.composer.addPass(outputPass);
  }

  private readonly handlePointerMove = (e: PointerEvent): void => {
    const rect = this.container.getBoundingClientRect();
    const w = rect.width || window.innerWidth;
    const h = rect.height || window.innerHeight;
    this.targetMouse.x = ((e.clientX - rect.left) / w) * 2 - 1;
    this.targetMouse.y = -((e.clientY - rect.top) / h) * 2 + 1;
  };

  private readonly handleVisibilityChange = (): void => {
    this.isDocumentVisible = !document.hidden;
    if (this.isDocumentVisible && this.isIntersecting) {
      // Avoid large delta spike when returning to tab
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

    this.camera.aspect = w / h;
    this.camera.fov = mobileNow ? 48 : 38;
    this.camera.updateProjectionMatrix();

    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.composer.setPixelRatio(dpr);
    this.composer.setSize(w, h);
    if (this.bloomPass) {
      this.bloomPass.setSize(w, h);
    }
    this.embers.setPixelRatio(dpr);

    if (this.monumentGroup) {
      this.monumentGroup.position.x = mobileNow ? 0.0 : 0.72;
      this.monumentGroup.position.y = mobileNow ? -0.12 : 0.0;
      this.monumentGroup.scale.setScalar(mobileNow ? 0.76 : 0.96);
    }

    this.controls.enabled = !mobileNow;
    this.canvas.style.touchAction = 'pan-y';
  }

  toggleView(): boolean {
    this.isCloseUp = !this.isCloseUp;
    const preset = this.isCloseUp ? this.camPresets.inspect : this.camPresets.monument;
    this.desiredCamPos.copy(preset.pos);
    this.desiredTarget.copy(preset.target);
    return this.isCloseUp;
  }

  igniteEmbers(): void {
    this.embers.triggerIgnitePulse();
  }

  private readonly animate = (): void => {
    if (this.isDisposed) return;

    this.rafId = requestAnimationFrame(this.animate);

    if (!this.isIntersecting || !this.isDocumentVisible) return;

    const delta = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.getElapsedTime();

    // Smooth mouse interpolation
    this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.04;
    this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.04;

    // Subtle, dignified sculptural animation (respecting reduced-motion)
    if (!this.prefersReducedMotion) {
      this.leftDeer.root.position.y = this.leftDeer.baseY + Math.sin(elapsed * 0.85) * 0.014;
      this.rightDeer.root.position.y =
        this.rightDeer.baseY + Math.sin(elapsed * 0.85 + 1.2) * 0.014;

      this.leftDeer.head.rotation.z = Math.sin(elapsed * 0.65) * 0.032;
      this.rightDeer.head.rotation.z = Math.sin(elapsed * 0.65 + 0.9) * 0.036;

      this.centerFoliage.rotation.z = Math.sin(elapsed * 0.7) * 0.015;

      const pulse = this.embers.pulseBoost * 8.0;
      this.warmLeftLight.intensity = 20.0 + Math.sin(elapsed * 3.1) * 1.6 + pulse;
      this.centerWarmLight.intensity = 11.5 + Math.cos(elapsed * 2.7) * 1.1 + pulse * 0.7;
    }

    // Update floating embers & sparks
    this.embers.update(elapsed, delta);

    // Smooth camera transition + subtle parallax offset
    const parallaxX = this.mouse.x * 0.42;
    const parallaxY = this.mouse.y * 0.22;
    const driftX = this.prefersReducedMotion ? 0 : Math.sin(elapsed * 0.25) * 0.14;

    this.parallaxVec.set(parallaxX + driftX, parallaxY, 0);
    this.goalPos.copy(this.desiredCamPos).add(this.parallaxVec);
    this.camera.position.lerp(this.goalPos, 0.035);
    this.controls.target.lerp(this.desiredTarget, 0.045);
    this.controls.update();

    // Render via ACES Filmic + UnrealBloom Composer
    this.composer.render();
  };

  dispose(): void {
    if (this.isDisposed) return;
    this.isDisposed = true;

    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.readyTimerId !== null) {
      clearTimeout(this.readyTimerId);
      this.readyTimerId = null;
    }

    window.removeEventListener('pointermove', this.handlePointerMove);
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    this.motionQuery.removeEventListener('change', this.handleMotionChange);

    this.resizeObserver?.disconnect();
    this.resizeObserver = null;

    this.intersectionObserver?.disconnect();
    this.intersectionObserver = null;

    this.controls.dispose();
    this.embers.dispose();

    // Dispose all geometries in the scene graph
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
