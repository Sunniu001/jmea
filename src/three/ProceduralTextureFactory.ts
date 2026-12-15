import * as THREE from 'three';

export interface WeatheredMetalMaps {
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  patinaMap: THREE.CanvasTexture;
}

export interface BasaltRockMaps {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

/**
 * Generates weathered metal roughness, bump, patina oxidation maps,
 * and rocky basalt displacement textures in-memory.
 */
export class ProceduralTextureFactory {
  static createWeatheredMetalMaps(): WeatheredMetalMaps {
    const size = 512;

    // Roughness & Scratches Canvas
    const roughCanvas = document.createElement('canvas');
    roughCanvas.width = size;
    roughCanvas.height = size;
    const rCtx = roughCanvas.getContext('2d');

    if (rCtx) {
      // Base mid-roughness
      rCtx.fillStyle = '#6e6e6e';
      rCtx.fillRect(0, 0, size, size);

      // Mottled patina blotches
      for (let i = 0; i < 420; i++) {
        const x = Math.random() * size;
        const y = Math.random() * size;
        const rad = 8 + Math.random() * 44;
        const grad = rCtx.createRadialGradient(x, y, 0, x, y, rad);
        const tone = Math.floor(70 + Math.random() * 120);
        grad.addColorStop(0, `rgba(${tone},${tone},${tone},0.22)`);
        grad.addColorStop(1, 'rgba(110,110,110,0)');
        rCtx.fillStyle = grad;
        rCtx.beginPath();
        rCtx.arc(x, y, rad, 0, Math.PI * 2);
        rCtx.fill();
      }

      // Fine artisan metallic brush scratches & wear
      for (let i = 0; i < 950; i++) {
        const x = Math.random() * size;
        const y = Math.random() * size;
        const len = 6 + Math.random() * 38;
        const angle = Math.random() * Math.PI * 2;
        rCtx.strokeStyle =
          Math.random() > 0.5 ? 'rgba(225,225,225,0.16)' : 'rgba(35,35,35,0.22)';
        rCtx.lineWidth = 0.6 + Math.random() * 1.4;
        rCtx.beginPath();
        rCtx.moveTo(x, y);
        rCtx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
        rCtx.stroke();
      }
    }

    // Patina Albedo Variation Canvas (subtle oxidation speckles)
    const patinaCanvas = document.createElement('canvas');
    patinaCanvas.width = size;
    patinaCanvas.height = size;
    const pCtx = patinaCanvas.getContext('2d');

    if (pCtx) {
      pCtx.fillStyle = '#ffffff';
      pCtx.fillRect(0, 0, size, size);

      for (let i = 0; i < 500; i++) {
        const x = Math.random() * size;
        const y = Math.random() * size;
        const r = 3 + Math.random() * 24;
        pCtx.fillStyle =
          Math.random() > 0.35
            ? 'rgba(42, 26, 18, 0.14)' // dark oxidized soot/iron
            : 'rgba(65, 115, 110, 0.08)'; // subtle verdigris hint
        pCtx.beginPath();
        pCtx.arc(x, y, r, 0, Math.PI * 2);
        pCtx.fill();
      }
    }

    const roughnessMap = new THREE.CanvasTexture(roughCanvas);
    roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
    roughnessMap.repeat.set(2, 2);

    const patinaMap = new THREE.CanvasTexture(patinaCanvas);
    patinaMap.wrapS = patinaMap.wrapT = THREE.RepeatWrapping;
    patinaMap.repeat.set(2, 2);

    return { roughnessMap, bumpMap: roughnessMap, patinaMap };
  }

  static createRockTexture(): THREE.CanvasTexture {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      ctx.fillStyle = '#555555';
      ctx.fillRect(0, 0, size, size);

      // Craggy mineral noise
      for (let i = 0; i < 3200; i++) {
        const x = Math.random() * size;
        const y = Math.random() * size;
        const w = 2 + Math.random() * 14;
        const h = 2 + Math.random() * 14;
        const v = Math.floor(30 + Math.random() * 180);
        ctx.fillStyle = `rgba(${v},${v},${v},0.25)`;
        ctx.fillRect(x, y, w, h);
      }

      // Sharp fracture lines
      for (let i = 0; i < 240; i++) {
        let x = Math.random() * size;
        let y = Math.random() * size;
        ctx.strokeStyle = 'rgba(15, 10, 25, 0.45)';
        ctx.lineWidth = 1 + Math.random() * 1.5;
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (let s = 0; s < 5; s++) {
          x += (Math.random() - 0.5) * 40;
          y += (Math.random() - 0.5) * 40;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 4);
    return tex;
  }

  /**
   * Generates a 512x512 tangent-space rock normal map (via Sobel filter),
   * roughness map, and dark obsidian-basalt albedo map.
   */
  static createBasaltMaps(repeatX = 9, repeatY = 5): BasaltRockMaps {
    const size = 512;
    const heightField = new Float32Array(size * size);

    for (let y = 0; y < size; y++) {
      const ny = (y / size) * Math.PI * 2;
      for (let x = 0; x < size; x++) {
        const nx = (x / size) * Math.PI * 2;
        const h1 = 1.0 - Math.abs(Math.sin(nx * 2.0 + Math.cos(ny * 2.0)));
        const h2 = 1.0 - Math.abs(Math.sin(nx * 5.0 - ny * 4.0));
        const h3 = Math.sin(nx * 11.0 + ny * 9.0) * 0.5 + 0.5;
        const micro = Math.sin(nx * 29.0) * Math.cos(ny * 31.0) * 0.5 + 0.5;
        heightField[y * size + x] = h1 * 0.45 + h2 * 0.28 + h3 * 0.17 + micro * 0.1;
      }
    }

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
        cCtx.strokeStyle =
          i % 3 === 0 ? 'rgba(20,20,20,0.65)' : 'rgba(220,220,220,0.3)';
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
      tex.repeat.set(repeatX, repeatY);
    });
    map.colorSpace = THREE.SRGBColorSpace;

    return { map, normalMap, roughnessMap };
  }
}
