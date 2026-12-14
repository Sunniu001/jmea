import * as THREE from 'three';

export interface WeatheredMetalMaps {
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  patinaMap: THREE.CanvasTexture;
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
}
