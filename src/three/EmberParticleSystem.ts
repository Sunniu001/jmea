import * as THREE from 'three';
import { HeroSceneConfig } from './config';

interface SparkParticle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  scale: number;
  phase: number;
}

/**
 * Instanced/Point shader system for warm floating embers
 * and elongated high-velocity sparks drifting through the void.
 */
export class EmberParticleSystem {
  readonly group: THREE.Group;
  pulseBoost = 0;

  private emberGeo!: THREE.BufferGeometry;
  private emberMaterial!: THREE.ShaderMaterial;
  private emberPoints!: THREE.Points;

  private sparkGeo!: THREE.CapsuleGeometry;
  private sparkMat!: THREE.MeshBasicMaterial;
  private sparkInstanced!: THREE.InstancedMesh;
  private sparkData: SparkParticle[] = [];

  private readonly dummy = new THREE.Object3D();

  constructor(scene: THREE.Scene, config: HeroSceneConfig) {
    this.group = new THREE.Group();

    this.initFloatingEmbers(config);
    this.initElongatedSparks(config);
    scene.add(this.group);
  }

  private initFloatingEmbers(config: HeroSceneConfig): void {
    const count = config.emberCount;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14.0;
      positions[i * 3 + 1] = -1.2 + Math.random() * 6.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8.0;

      scales[i] = 0.4 + Math.random() * 1.15;
      phases[i] = Math.random() * Math.PI * 2;
      speeds[i] = 0.18 + Math.random() * 0.42;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));

    this.emberGeo = geo;
    this.emberMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: config.dpr },
        uBoost: { value: 0 },
      },
      vertexShader: `
        attribute float aScale;
        attribute float aPhase;
        attribute float aSpeed;
        uniform float uTime;
        uniform float uPixelRatio;
        uniform float uBoost;
        varying float vAlpha;

        void main() {
          vec3 pos = position;
          float t = uTime * aSpeed + aPhase;

          // Gentle upward drift and organic swirl
          pos.y = mod(pos.y + uTime * (0.22 + aSpeed * 0.45) + 1.5, 6.8) - 1.4;
          pos.x += sin(t * 1.3) * 0.35;
          pos.z += cos(t * 1.1) * 0.25;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = (26.0 * aScale * (1.0 + uBoost * 0.45) * uPixelRatio) / -mvPosition.z;
          gl_Position = projectionMatrix * mvPosition;

          // Twinkle and fade near top/bottom bounds
          float heightFade = smoothstep(-1.4, -0.3, pos.y) * (1.0 - smoothstep(3.8, 5.4, pos.y));
          float twinkle = 0.65 + 0.35 * sin(uTime * 3.2 + aPhase * 4.0);
          vAlpha = heightFade * twinkle * (0.85 + uBoost * 0.35);
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float d = length(uv) * 2.0;
          if (d > 1.0) discard;

          // Hot white-gold center transitioning to rich ember orange
          float core = exp(-d * d * 7.5);
          float halo = exp(-d * d * 2.2);
          vec3 color = mix(vec3(1.0, 0.32, 0.04), vec3(1.0, 0.88, 0.55), core);

          gl_FragColor = vec4(color * 1.6, halo * vAlpha);
        }
      `,
    });

    this.emberPoints = new THREE.Points(geo, this.emberMaterial);
    this.group.add(this.emberPoints);
  }

  private initElongatedSparks(config: HeroSceneConfig): void {
    const count = config.sparkCount;
    this.sparkGeo = new THREE.CapsuleGeometry(0.011, 0.095, 4, 8);
    this.sparkGeo.rotateZ(Math.PI / 3.2);

    this.sparkMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#ff8a3d'),
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
    });

    this.sparkInstanced = new THREE.InstancedMesh(this.sparkGeo, this.sparkMat, count);
    this.sparkData = [];

    for (let i = 0; i < count; i++) {
      const data: SparkParticle = {
        x: (Math.random() - 0.5) * 12,
        y: -0.5 + Math.random() * 5.0,
        z: (Math.random() - 0.5) * 6,
        vx: 0.35 + Math.random() * 0.55,
        vy: 0.25 + Math.random() * 0.45,
        scale: 0.6 + Math.random() * 0.9,
        phase: Math.random() * 10,
      };
      this.sparkData.push(data);
      this.dummy.position.set(data.x, data.y, data.z);
      this.dummy.scale.setScalar(data.scale);
      this.dummy.updateMatrix();
      this.sparkInstanced.setMatrixAt(i, this.dummy.matrix);
    }

    this.group.add(this.sparkInstanced);
  }

  setPixelRatio(dpr: number): void {
    this.emberMaterial.uniforms.uPixelRatio.value = dpr;
  }

  triggerIgnitePulse(): void {
    this.pulseBoost = 1.0;
  }

  update(elapsed: number, delta: number): void {
    this.pulseBoost = Math.max(0, this.pulseBoost - delta * 0.85);
    this.emberMaterial.uniforms.uTime.value = elapsed;
    this.emberMaterial.uniforms.uBoost.value = this.pulseBoost;

    const speedMult = 1.0 + this.pulseBoost * 1.8;

    for (let i = 0; i < this.sparkData.length; i++) {
      const s = this.sparkData[i];
      s.x += s.vx * delta * speedMult;
      s.y += s.vy * delta * speedMult;

      if (s.x > 6.5 || s.y > 4.8) {
        s.x = -6.5 + Math.random() * 3.0;
        s.y = -0.8 + Math.random() * 2.0;
      }

      this.dummy.position.set(
        s.x,
        s.y + Math.sin(elapsed * 2.0 + s.phase) * 0.08,
        s.z
      );
      const pulseScale = s.scale * (0.75 + 0.35 * Math.sin(elapsed * 5.0 + s.phase));
      this.dummy.scale.setScalar(pulseScale);
      this.dummy.updateMatrix();
      this.sparkInstanced.setMatrixAt(i, this.dummy.matrix);
    }
    this.sparkInstanced.instanceMatrix.needsUpdate = true;
  }

  dispose(): void {
    this.emberGeo.dispose();
    this.emberMaterial.dispose();
    this.sparkGeo.dispose();
    this.sparkMat.dispose();
    this.sparkInstanced.dispose();
  }
}
